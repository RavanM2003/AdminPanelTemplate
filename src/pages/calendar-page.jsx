import { useMemo, useState } from "react";
import { CalendarClock, CalendarPlus2, Clock3, Filter, MapPin, Users } from "lucide-react";
import { meetingsSeed } from "@/data/mock";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DateFieldChip, DatePicker, TimePicker } from "@/components/ui/date-time-picker";
import { ToastViewport } from "@/components/ui/toast";
import { useToastManager } from "@/hooks/use-toast-manager";
import { addMonths, calendarWeekdays, compareIsoDates, formatDateLabel, formatMonthYear, getMonthMatrix, parseIsoDate, toIsoDate } from "@/lib/date";

const viewOptions = [
  { value: "month", label: "Aylıq görünüş" },
  { value: "week", label: "Həftəlik görünüş" },
  { value: "day", label: "Günlük görünüş" },
];

const currentWeekDays = [
  { label: "B.e", date: "2026-04-13", display: "13 Apr" },
  { label: "Ç.a", date: "2026-04-14", display: "14 Apr" },
  { label: "Ç", date: "2026-04-15", display: "15 Apr" },
  { label: "C.a", date: "2026-04-16", display: "16 Apr" },
  { label: "C", date: "2026-04-17", display: "17 Apr" },
  { label: "Ş", date: "2026-04-18", display: "18 Apr" },
  { label: "B", date: "2026-04-19", display: "19 Apr" },
];
const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const statusTone = {
  "Planlaşdırılıb": "bg-blue-50 text-blue-700 border-blue-200",
  "Təsdiq gözləyir": "bg-amber-50 text-amber-700 border-amber-200",
  "Davam edir": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Təxirə salınıb": "bg-orange-50 text-orange-700 border-orange-200",
  "Ləğv olunub": "bg-rose-50 text-rose-700 border-rose-200",
};

export function CalendarPage() {
  const { toasts, showToast, dismissToast } = useToastManager();
  const [meetings, setMeetings] = useState(meetingsSeed);
  const [view, setView] = useState("month");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [participantFilter, setParticipantFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [viewDate, setViewDate] = useState(parseIsoDate("2026-04-13"));
  const [meetingForm, setMeetingForm] = useState(null);
  const [quickForm, setQuickForm] = useState({ title: "", date: "2026-04-20", startTime: "10:00", endTime: "10:45", location: "Atlas otağı" });

  const participantOptions = useMemo(
    () => Array.from(new Set(meetings.flatMap((item) => item.participants.split(",").map((part) => part.trim())))),
    [meetings],
  );
  const locationOptions = useMemo(() => Array.from(new Set(meetings.map((item) => item.location))), [meetings]);

  const filteredMeetings = useMemo(
    () =>
      meetings.filter((meeting) => {
        const statusMatch = statusFilter === "all" ? true : meeting.status === statusFilter;
        const participantMatch = participantFilter === "all" ? true : meeting.participants.includes(participantFilter);
        const locationMatch = locationFilter === "all" ? true : meeting.location === locationFilter;
        const dateMatch = dateFilter ? meeting.date === dateFilter : true;
        return statusMatch && participantMatch && locationMatch && dateMatch;
      }),
    [meetings, statusFilter, participantFilter, locationFilter, dateFilter],
  );

  const upcomingMeetings = filteredMeetings
    .filter((meeting) => meeting.date >= "2026-04-13")
    .sort((a, b) => compareIsoDates(`${a.date}${a.startTime}`, `${b.date}${b.startTime}`))
    .slice(0, 6);

  const activeDay = dateFilter || "2026-04-13";
  const dayMeetings = filteredMeetings.filter((meeting) => meeting.date === activeDay);

  const handleQuickAdd = () => {
    if (!quickForm.title.trim() || !quickForm.date || !quickForm.startTime || !quickForm.endTime) return;

    const newMeeting = {
      id: Date.now(),
      title: quickForm.title,
      description: "Təqvimdən sürətli yaradılmış görüş.",
      host: "Nigar Əsədova",
      participants: "Nigar Əsədova",
      participantCount: 1,
      date: quickForm.date,
      displayDate: formatDateLabel(quickForm.date),
      startTime: quickForm.startTime,
      endTime: quickForm.endTime,
      location: quickForm.location,
      meetingType: "Daxili koordinasiya",
      priority: "Orta",
      status: "Planlaşdırılıb",
      notes: "Sürətli əlavə etmə ilə yaradılıb.",
      approval: "Təsdiqlənib",
    };

    setMeetings((current) => [newMeeting, ...current]);
    setQuickAddOpen(false);
    setQuickForm({ title: "", date: "2026-04-20", startTime: "10:00", endTime: "10:45", location: "Atlas otağı" });
    showToast("success", "Görüş əlavə olundu", "Yeni görüş təqvimdə və upcoming siyahısında göründü.");
  };

  const openEditor = (meeting) => {
    setMeetingForm({
      id: meeting.id,
      title: meeting.title,
      date: meeting.date,
      startTime: meeting.startTime,
      endTime: meeting.endTime,
      location: meeting.location,
      status: meeting.status,
    });
    setEditorOpen(true);
  };

  const saveMeetingChanges = () => {
    setMeetings((current) =>
      current.map((item) =>
        item.id === meetingForm.id
          ? { ...item, ...meetingForm, displayDate: formatDateLabel(meetingForm.date) }
          : item,
      ),
    );
    setSelectedMeeting((current) => (current?.id === meetingForm.id ? { ...current, ...meetingForm, displayDate: formatDateLabel(meetingForm.date) } : current));
    setEditorOpen(false);
    showToast("success", "Görüş yeniləndi", "Dəyişikliklər təqvim görünüşlərinə tətbiq olundu.");
  };

  return (
    <PageShell>
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      <PageHeader
        eyebrow="Təqvim mərkəzi"
        meta="Görüş planı"
        title="Aylıq, həftəlik və günlük görüş təqvimi"
        description="Planlanan görüşləri custom təqvim üzərindən idarə edin, filtr edin, sürətli görüş əlavə edin və kliklənən kartlardan ön baxış açın."
        action={
          <>
            <Button variant="secondary" onClick={() => setFiltersOpen((current) => !current)}><Filter className="h-4 w-4" /> Filtrlər</Button>
            <Button variant="primary" onClick={() => setQuickAddOpen(true)}><CalendarPlus2 className="h-4 w-4" /> Görüş əlavə et</Button>
          </>
        }
      />

      <section className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardContent className="space-y-5 p-5 lg:p-6">
            <div className="flex flex-col gap-4 rounded-[26px] border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <MonthNavigator viewDate={viewDate} onPrevious={() => setViewDate((current) => addMonths(current, -1))} onNext={() => setViewDate((current) => addMonths(current, 1))} />

                {filtersOpen ? (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Bütün statuslar</SelectItem>
                        {["Planlaşdırılıb", "Təsdiq gözləyir", "Davam edir", "Təxirə salınıb", "Ləğv olunub"].map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={participantFilter} onValueChange={setParticipantFilter}>
                      <SelectTrigger><SelectValue placeholder="İştirakçı" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Bütün iştirakçılar</SelectItem>
                        {participantOptions.map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={locationFilter} onValueChange={setLocationFilter}>
                      <SelectTrigger><SelectValue placeholder="Məkan" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Bütün məkanlar</SelectItem>
                        {locationOptions.map((option) => (
                          <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <DatePicker value={dateFilter} onChange={setDateFilter} placeholder="Tarixə görə filtr" align="right" />
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {viewOptions.map((option) => (
                    <button
                      key={option.value}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        view === option.value ? "bg-slate-900 text-white" : "bg-white text-slate-600"
                      }`}
                      onClick={() => setView(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <DateFieldChip label={formatDateLabel(dateFilter)} value={dateFilter} onClear={() => setDateFilter("")} />
                  {(statusFilter !== "all" || participantFilter !== "all" || locationFilter !== "all" || dateFilter) ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setStatusFilter("all");
                        setParticipantFilter("all");
                        setLocationFilter("all");
                        setDateFilter("");
                        showToast("success", "Filtrlər sıfırlandı", "Təqvim bütün görüşləri yenidən göstərir.");
                      }}
                    >
                      Filtrləri sıfırla
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>

            {view === "month" ? (
              <MonthView
                meetings={filteredMeetings}
                viewDate={viewDate}
                onSelectMeeting={setSelectedMeeting}
                onSelectDate={(value) => {
                  setDateFilter(value);
                  setView("day");
                }}
              />
            ) : view === "week" ? (
              <WeekView meetings={filteredMeetings} onSelectMeeting={setSelectedMeeting} />
            ) : (
              <DayView meetings={dayMeetings} selectedDate={activeDay} onSelectMeeting={setSelectedMeeting} />
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card className="bg-slate-950 text-white">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Bugünkü göstərici</p>
                  <p className="mt-2 text-3xl font-semibold">{dayMeetings.length} görüş</p>
                </div>
                <Badge className="border-white/10 bg-white/10 text-white">Canlı axın</Badge>
              </div>
              <div className="grid gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">Aktiv otaqlar</p>
                  <p className="mt-2 text-xl font-semibold text-white">4 / 5</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">Təsdiq gözləyənlər</p>
                  <p className="mt-2 text-xl font-semibold text-white">{filteredMeetings.filter((item) => item.status === "Təsdiq gözləyir").length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <p className="section-title">Yaxınlaşan görüşlər</p>
                <Badge variant="info">{upcomingMeetings.length}</Badge>
              </div>
              <div className="space-y-3">
                {upcomingMeetings.map((meeting) => (
                  <button key={meeting.id} className="w-full rounded-[22px] border border-slate-200 bg-slate-50/70 p-4 text-left transition-colors hover:bg-white" onClick={() => setSelectedMeeting(meeting)}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-slate-900">{meeting.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{meeting.displayDate} · {meeting.startTime}</p>
                      </div>
                      <Badge variant={meeting.status === "Təsdiq gözləyir" ? "warning" : meeting.status === "Ləğv olunub" ? "danger" : "info"}>
                        {meeting.status}
                      </Badge>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{meeting.location}</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-6">
              <p className="section-title">Status indikatorları</p>
              <div className="grid gap-3">
                {Object.entries(statusTone).map(([status, className]) => (
                  <button
                    key={status}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3"
                    onClick={() => {
                      setStatusFilter(status);
                      showToast("success", "Status filtri tətbiq edildi", `${status} statusunda olan görüşlər göstərilir.`);
                    }}
                  >
                    <span className="text-sm font-medium text-slate-900">{status}</span>
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${className}`}>Görünür</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Dialog open={Boolean(selectedMeeting)} onOpenChange={(open) => !open && setSelectedMeeting(null)}>
        <DialogContent className="max-w-3xl">
          {selectedMeeting ? (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMeeting.title}</DialogTitle>
                <DialogDescription>{selectedMeeting.description}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 md:grid-cols-2">
                <PreviewBlock icon={CalendarClock} label="Tarix və saat" value={`${selectedMeeting.displayDate} · ${selectedMeeting.startTime} - ${selectedMeeting.endTime}`} />
                <PreviewBlock icon={MapPin} label="Məkan" value={selectedMeeting.location} />
                <PreviewBlock icon={Users} label="İştirakçılar" value={selectedMeeting.participants} />
                <PreviewBlock icon={Clock3} label="Status / prioritet" value={`${selectedMeeting.status} · ${selectedMeeting.priority}`} />
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Qeydlər</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{selectedMeeting.notes}</p>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => openEditor(selectedMeeting)}>Redaktə et</Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    openEditor(selectedMeeting);
                    showToast("success", "Reschedule rejimi açıldı", "Tarix və saat sahələrini yeniləyərək görüşü yeni vaxta keçirin.");
                  }}
                >
                  Reschedule et
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Görüşü yenilə</DialogTitle>
            <DialogDescription>Tarix, saat, məkan və status məlumatlarını dəyişərək təqvimi yeniləyin.</DialogDescription>
          </DialogHeader>
          {meetingForm ? (
            <div className="space-y-4">
              <Field label="Görüş başlığı">
                <Input value={meetingForm.title} onChange={(event) => setMeetingForm((current) => ({ ...current, title: event.target.value }))} />
              </Field>
              <Field label="Tarix">
                <DatePicker value={meetingForm.date} onChange={(value) => setMeetingForm((current) => ({ ...current, date: value }))} />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Başlanğıc saatı">
                  <TimePicker value={meetingForm.startTime} onChange={(value) => setMeetingForm((current) => ({ ...current, startTime: value }))} />
                </Field>
                <Field label="Bitmə saatı">
                  <TimePicker value={meetingForm.endTime} onChange={(value) => setMeetingForm((current) => ({ ...current, endTime: value }))} />
                </Field>
              </div>
              <Field label="Məkan">
                <Input value={meetingForm.location} onChange={(event) => setMeetingForm((current) => ({ ...current, location: event.target.value }))} />
              </Field>
              <Field label="Status">
                <Select value={meetingForm.status} onValueChange={(value) => setMeetingForm((current) => ({ ...current, status: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {Object.keys(statusTone).map((option) => (
                      <SelectItem key={option} value={option}>{option}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setEditorOpen(false)}>Ləğv et</Button>
                <Button variant="primary" onClick={saveMeetingChanges}>Yadda saxla</Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>

      <Dialog open={quickAddOpen} onOpenChange={setQuickAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sürətli görüş əlavə et</DialogTitle>
            <DialogDescription>Təqvimdən ayrılmadan yeni görüş üçün əsas məlumatları daxil edin.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Field label="Görüş başlığı">
              <Input value={quickForm.title} onChange={(event) => setQuickForm((current) => ({ ...current, title: event.target.value }))} placeholder="Məsələn, İcra yoxlaması" />
            </Field>
            <Field label="Tarix">
              <DatePicker value={quickForm.date} onChange={(value) => setQuickForm((current) => ({ ...current, date: value }))} placeholder="Tarix seçin" />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Başlanğıc saatı">
                <TimePicker value={quickForm.startTime} onChange={(value) => setQuickForm((current) => ({ ...current, startTime: value }))} />
              </Field>
              <Field label="Bitmə saatı">
                <TimePicker value={quickForm.endTime} onChange={(value) => setQuickForm((current) => ({ ...current, endTime: value }))} />
              </Field>
            </div>
            <Field label="Məkan">
              <Input value={quickForm.location} onChange={(event) => setQuickForm((current) => ({ ...current, location: event.target.value }))} />
            </Field>
            <Field label="Qısa qeyd">
              <Textarea placeholder="Görüş üzrə qısa qeyd..." />
            </Field>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setQuickAddOpen(false)}>Ləğv et</Button>
              <Button variant="primary" onClick={handleQuickAdd}>Təqvimə əlavə et</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}

function MonthNavigator({ viewDate, onPrevious, onNext }) {
  return (
    <div className="flex items-center gap-2">
      <Button size="icon" variant="secondary" onClick={onPrevious}>‹</Button>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Cari ay</p>
        <p className="text-xl font-semibold text-slate-950">{formatMonthYear(viewDate)}</p>
      </div>
      <Button size="icon" variant="secondary" onClick={onNext}>›</Button>
    </div>
  );
}

function MonthView({ meetings, viewDate, onSelectMeeting, onSelectDate }) {
  const monthDays = getMonthMatrix(viewDate);
  const monthKey = `${viewDate.getFullYear()}-${String(viewDate.getMonth() + 1).padStart(2, "0")}`;
  const eventsByDay = meetings.reduce((accumulator, meeting) => {
    if (!meeting.date.startsWith(monthKey)) return accumulator;
    const day = Number(meeting.date.split("-")[2]);
    accumulator[day] = [...(accumulator[day] ?? []), meeting];
    return accumulator;
  }, {});
  const today = toIsoDate(new Date());

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-2">
        {calendarWeekdays.map((day) => (
          <div key={day} className="rounded-2xl bg-slate-100 px-3 py-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {monthDays.map((day) => {
          const isoDay = toIsoDate(day);
          const dayMeetings = day.getMonth() === viewDate.getMonth() ? eventsByDay[day.getDate()] ?? [] : [];
          const isCurrentMonth = day.getMonth() === viewDate.getMonth();
          const isToday = isoDay === today;

          return (
            <button
              key={isoDay}
              className={`min-h-[148px] rounded-[24px] border p-3 text-left ${isToday ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white"}`}
              onClick={() => onSelectDate(isoDay)}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`text-sm font-semibold ${isCurrentMonth ? (isToday ? "text-white" : "text-slate-900") : "text-slate-300"}`}>{day.getDate()}</span>
                {dayMeetings.length ? <span className={`text-xs ${isToday ? "text-slate-300" : "text-slate-400"}`}>{dayMeetings.length} görüş</span> : null}
              </div>
              <div className="space-y-2">
                {dayMeetings.slice(0, 3).map((meeting) => (
                  <span
                    key={meeting.id}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelectMeeting(meeting);
                    }}
                    className={`block w-full rounded-2xl border px-3 py-2 text-left text-xs font-medium ${isToday ? "border-white/10 bg-white/10 text-white" : statusTone[meeting.status]}`}
                  >
                    {meeting.startTime} · {meeting.title}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WeekView({ meetings, onSelectMeeting }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[920px] space-y-3">
        <div className="grid grid-cols-[72px_repeat(7,minmax(0,1fr))] gap-3">
          <div />
          {currentWeekDays.map((day) => (
            <div key={day.date} className="rounded-2xl bg-slate-100 px-3 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">{day.label}</p>
              <p className="mt-1 font-semibold text-slate-900">{day.display}</p>
            </div>
          ))}
        </div>
        {timeSlots.map((slot) => (
          <div key={slot} className="grid grid-cols-[72px_repeat(7,minmax(0,1fr))] gap-3">
            <div className="pt-3 text-sm font-medium text-slate-500">{slot}</div>
            {currentWeekDays.map((day) => {
              const cellMeetings = meetings.filter((meeting) => meeting.date === day.date && meeting.startTime.startsWith(slot.slice(0, 2)));
              return (
                <div key={`${day.date}-${slot}`} className="min-h-[88px] rounded-[22px] border border-slate-200 bg-white p-2">
                  <div className="space-y-2">
                    {cellMeetings.map((meeting) => (
                      <button key={meeting.id} className={`w-full rounded-2xl border px-3 py-2 text-left text-xs font-medium ${statusTone[meeting.status]}`} onClick={() => onSelectMeeting(meeting)}>
                        <p>{meeting.title}</p>
                        <p className="mt-1 opacity-80">{meeting.location}</p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function DayView({ meetings, selectedDate, onSelectMeeting }) {
  return (
    <div className="grid gap-3">
      <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-700">
        Günlük plan: {formatDateLabel(selectedDate)}
      </div>
      {timeSlots.map((slot) => {
        const slotMeetings = meetings.filter((meeting) => meeting.startTime.startsWith(slot.slice(0, 2)));
        return (
          <div key={slot} className="grid gap-3 rounded-[24px] border border-slate-200 bg-white p-4 md:grid-cols-[96px_1fr]">
            <div className="text-sm font-semibold text-slate-900">{slot}</div>
            <div className="space-y-2">
              {slotMeetings.length ? slotMeetings.map((meeting) => (
                <button key={meeting.id} className={`w-full rounded-2xl border px-4 py-3 text-left ${statusTone[meeting.status]}`} onClick={() => onSelectMeeting(meeting)}>
                  <p className="font-semibold">{meeting.title}</p>
                  <p className="mt-1 text-sm opacity-80">{meeting.location} · {meeting.participantCount} iştirakçı</p>
                </button>
              )) : <div className="rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-400">Bu saat aralığında görüş yoxdur.</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PreviewBlock({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-slate-500" />
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
      </div>
      <p className="mt-3 text-sm font-medium leading-6 text-slate-900">{value}</p>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
