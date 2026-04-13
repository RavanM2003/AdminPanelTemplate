import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { addMonths, calendarWeekdays, formatDateLabel, formatMonthYear, getMonthMatrix, isSameDay, isWithinRange, parseIsoDate, toIsoDate } from "@/lib/date";

function useOutsideClose(ref, open, onClose) {
  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (!ref.current?.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, ref]);
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Tarix seçin",
  disabledDates,
  className,
  align = "left",
  footer = true,
}) {
  const [open, setOpen] = useState(false);
  const selectedDate = parseIsoDate(value);
  const [draftDate, setDraftDate] = useState(selectedDate);
  const [viewDate, setViewDate] = useState(selectedDate ?? new Date());
  const wrapperRef = useRef(null);

  useOutsideClose(wrapperRef, open, () => setOpen(false));

  useEffect(() => {
    const next = parseIsoDate(value);
    setDraftDate(next);
    if (next) setViewDate(next);
  }, [value]);

  const days = useMemo(() => getMonthMatrix(viewDate), [viewDate]);
  const today = new Date();

  const applyValue = () => {
    onChange?.(draftDate ? toIsoDate(draftDate) : "");
    setOpen(false);
  };

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-12 w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 text-left text-sm text-slate-900 shadow-sm transition-all duration-300 hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-primary/10"
      >
        <span className={cn(!value && "text-slate-400")}>{value ? formatDateLabel(value) : placeholder}</span>
        <CalendarDays className="h-4 w-4 text-slate-400" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "absolute z-50 mt-3 w-[320px] rounded-[28px] border border-white/80 bg-white p-4 shadow-float",
              align === "right" ? "right-0" : "left-0",
            )}
          >
            <CalendarHeader viewDate={viewDate} onPrevious={() => setViewDate((current) => addMonths(current, -1))} onNext={() => setViewDate((current) => addMonths(current, 1))} />
            <CalendarGrid
              days={days}
              viewDate={viewDate}
              today={today}
              selectedDate={draftDate}
              onSelectDate={setDraftDate}
              disabledDates={disabledDates}
            />
            {footer ? (
              <div className="mt-4 flex items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDraftDate(null);
                    onChange?.("");
                    setOpen(false);
                  }}
                >
                  Təmizlə
                </Button>
                <Button type="button" variant="primary" size="sm" onClick={applyValue}>
                  Təsdiqlə
                </Button>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function DateRangePicker({ value, onChange, placeholder = "Tarix aralığı seçin", className, align = "left" }) {
  const [open, setOpen] = useState(false);
  const startDate = parseIsoDate(value?.start);
  const endDate = parseIsoDate(value?.end);
  const [draft, setDraft] = useState({ start: startDate, end: endDate });
  const [viewDate, setViewDate] = useState(startDate ?? new Date());
  const wrapperRef = useRef(null);

  useOutsideClose(wrapperRef, open, () => setOpen(false));

  useEffect(() => {
    setDraft({ start: parseIsoDate(value?.start), end: parseIsoDate(value?.end) });
    if (value?.start) setViewDate(parseIsoDate(value.start));
  }, [value]);

  const days = useMemo(() => getMonthMatrix(viewDate), [viewDate]);
  const today = new Date();

  const handleSelectDate = (date) => {
    if (!draft.start || (draft.start && draft.end)) {
      setDraft({ start: date, end: null });
      return;
    }

    if (date.getTime() < draft.start.getTime()) {
      setDraft({ start: date, end: draft.start });
      return;
    }

    setDraft({ start: draft.start, end: date });
  };

  const applyRange = () => {
    onChange?.({
      start: draft.start ? toIsoDate(draft.start) : "",
      end: draft.end ? toIsoDate(draft.end) : "",
    });
    setOpen(false);
  };

  const label = value?.start && value?.end ? `${formatDateLabel(value.start)} - ${formatDateLabel(value.end)}` : placeholder;

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-12 w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 text-left text-sm text-slate-900 shadow-sm transition-all duration-300 hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-primary/10"
      >
        <span className={cn(!(value?.start && value?.end) && "text-slate-400")}>{label}</span>
        <CalendarDays className="h-4 w-4 text-slate-400" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "absolute z-50 mt-3 w-[340px] rounded-[28px] border border-white/80 bg-white p-4 shadow-float",
              align === "right" ? "right-0" : "left-0",
            )}
          >
            <CalendarHeader viewDate={viewDate} onPrevious={() => setViewDate((current) => addMonths(current, -1))} onNext={() => setViewDate((current) => addMonths(current, 1))} />
            <CalendarGrid
              days={days}
              viewDate={viewDate}
              today={today}
              selectedDate={draft.start}
              rangeStart={draft.start}
              rangeEnd={draft.end}
              onSelectDate={handleSelectDate}
            />
            <div className="mt-4 flex items-center justify-between gap-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setDraft({ start: null, end: null });
                  onChange?.({ start: "", end: "" });
                  setOpen(false);
                }}
              >
                Təmizlə
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={applyRange}>
                Təsdiqlə
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function TimePicker({ value, onChange, placeholder = "Saat seçin", className, step = 15 }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  useOutsideClose(wrapperRef, open, () => setOpen(false));

  const options = useMemo(() => {
    const times = [];
    for (let hour = 8; hour <= 19; hour += 1) {
      for (let minute = 0; minute < 60; minute += step) {
        if (hour === 19 && minute > 0) continue;
        times.push(`${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
      }
    }
    return times;
  }, [step]);

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-12 w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 text-left text-sm text-slate-900 shadow-sm transition-all duration-300 hover:border-slate-300 focus:outline-none focus:ring-4 focus:ring-primary/10"
      >
        <span className={cn(!value && "text-slate-400")}>{value || placeholder}</span>
        <Clock3 className="h-4 w-4 text-slate-400" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute left-0 z-50 mt-3 w-full rounded-[28px] border border-white/80 bg-white p-3 shadow-float"
          >
            <div className="max-h-64 space-y-1 overflow-y-auto pr-1">
              {options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onChange?.(option);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-sm transition-colors hover:bg-slate-50",
                    value === option && "bg-slate-900 text-white hover:bg-slate-900",
                  )}
                >
                  <span>{option}</span>
                  {value === option ? <Check className="h-4 w-4" /> : null}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function CalendarHeader({ viewDate, onPrevious, onNext }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <Button type="button" variant="secondary" size="icon" className="h-9 w-9 rounded-xl" onClick={onPrevious}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Təqvim</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{formatMonthYear(viewDate)}</p>
      </div>
      <Button type="button" variant="secondary" size="icon" className="h-9 w-9 rounded-xl" onClick={onNext}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

function CalendarGrid({ days, viewDate, today, selectedDate, rangeStart, rangeEnd, onSelectDate, disabledDates }) {
  return (
    <>
      <div className="mb-2 grid grid-cols-7 gap-1.5">
        {calendarWeekdays.map((day) => (
          <div key={day} className="py-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day) => {
          const disabled = disabledDates?.(day) ?? false;
          const inCurrentMonth = day.getMonth() === viewDate.getMonth();
          const isToday = isSameDay(day, today);
          const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
          const isRangeEdge = (rangeStart && isSameDay(day, rangeStart)) || (rangeEnd && isSameDay(day, rangeEnd));
          const inRange = rangeStart && rangeEnd ? isWithinRange(day, rangeStart, rangeEnd) : false;

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onSelectDate?.(day)}
              className={cn(
                "relative h-10 rounded-2xl text-sm transition-all",
                !inCurrentMonth && "text-slate-300",
                inCurrentMonth && "text-slate-700 hover:bg-slate-100",
                isToday && "border border-sky-200 bg-sky-50 text-sky-700",
                (isSelected || isRangeEdge) && "bg-slate-900 text-white hover:bg-slate-900",
                inRange && !isRangeEdge && "bg-slate-100 text-slate-900",
                disabled && "cursor-not-allowed opacity-35",
              )}
            >
              <span>{day.getDate()}</span>
              {isToday && !(isSelected || isRangeEdge) ? <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sky-500" /> : null}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function DateFieldChip({ label, value, onClear }) {
  if (!value) return null;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
      <CalendarDays className="h-3.5 w-3.5" />
      <span>{label}</span>
      <button type="button" onClick={onClear} className="rounded-full p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
