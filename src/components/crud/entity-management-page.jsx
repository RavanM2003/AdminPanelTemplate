import { useEffect, useMemo, useState } from "react";
import { ChevronDown, MoreHorizontal, Plus, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DatePicker, TimePicker } from "@/components/ui/date-time-picker";
import { ToastViewport } from "@/components/ui/toast";
import { ConfirmDialog } from "@/components/users/confirm-dialog";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDateLabel } from "@/lib/date";

const PAGE_SIZE = 5;

export function EntityManagementPage({ config }) {
  const [items, setItems] = useState(config.data);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState(config.defaultSort ?? config.columns[0]?.key ?? "id");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);
  const [activeItem, setActiveItem] = useState(config.data[0] ?? null);
  const [editingItem, setEditingItem] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [secondaryFilter, setSecondaryFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [additionalFilters, setAdditionalFilters] = useState(() =>
    Object.fromEntries((config.additionalFilters ?? []).map((filter) => [filter.key, "all"])),
  );
  const [bulkStatusAction, setBulkStatusAction] = useState("none");
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toasts.length) return undefined;
    const timer = window.setTimeout(() => setToasts((current) => current.slice(1)), 3200);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const showToast = (type, title, description) => {
    setToasts((current) => [...current, { id: Date.now() + Math.random(), type, title, description }]);
  };

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        const text = config.searchKeys.some((key) => String(item[key] ?? "").toLowerCase().includes(query.toLowerCase()));
        const statusMatch = status === "all" ? true : item[config.statusKey] === status;
        const secondaryMatch = secondaryFilter === "all" ? true : item[config.secondaryFilter.key] === secondaryFilter;
        const dateMatch = config.dateFilter ? (dateFilter ? item[config.dateFilter.key] === dateFilter : true) : true;
        const extraMatches = (config.additionalFilters ?? []).every((filter) =>
          additionalFilters[filter.key] === "all" ? true : item[filter.key] === additionalFilters[filter.key],
        );
        return text && statusMatch && secondaryMatch && dateMatch && extraMatches;
      })
      .sort((a, b) => {
        const valueA = a[sort];
        const valueB = b[sort];

        if (typeof valueA === "number" && typeof valueB === "number") return valueB - valueA;
        return String(valueA ?? "").localeCompare(String(valueB ?? ""), "az");
      });
  }, [items, query, status, secondaryFilter, sort, config, additionalFilters, dateFilter]);

  const paginatedItems = filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const allSelectedOnPage = paginatedItems.length > 0 && paginatedItems.every((item) => selected.includes(item.id));
  const secondaryOptions = Array.from(new Set(items.map((item) => item[config.secondaryFilter.key]).filter(Boolean)));
  const extraFilterOptions = (config.additionalFilters ?? []).map((filter) => ({
    ...filter,
    options: Array.from(new Set(items.map((item) => item[filter.key]).filter(Boolean))),
  }));

  const saveItem = (formData) => {
    const normalizedData = normalizeFormData(formData, config, editingItem);

    if (editingItem) {
      setItems((current) => current.map((item) => (item.id === editingItem.id ? { ...item, ...normalizedData } : item)));
      setActiveItem((current) => (current?.id === editingItem.id ? { ...current, ...normalizedData } : current));
      showToast("success", "Məlumat uğurla yeniləndi", `${config.entityLabel} məlumatlarında dəyişiklik tətbiq olundu.`);
      return;
    }

    const newItem = {
      ...normalizedData,
      id: Date.now(),
      [config.timestampKey]: normalizedData[config.timestampKey] ?? "Bu gün",
    };

    setItems((current) => [newItem, ...current]);
    setActiveItem(newItem);
    showToast("success", "Yeni məlumat əlavə olundu", `${config.entityLabel} siyahıya əlavə edildi.`);
  };

  const deleteItem = () => {
    setItems((current) => current.filter((item) => item.id !== deleteTarget.id));
    setSelected((current) => current.filter((id) => id !== deleteTarget.id));
    if (activeItem?.id === deleteTarget.id) setActiveItem(null);
    setDeleteTarget(null);
    showToast("success", "Məlumat silindi", `Seçilmiş ${config.entityLabel.toLowerCase()} qeydi siyahıdan çıxarıldı.`);
  };

  const handleBulkDelete = () => {
    setItems((current) => current.filter((item) => !selected.includes(item.id)));
    if (selected.includes(activeItem?.id)) setActiveItem(null);
    setSelected([]);
    showToast("success", "Toplu əməliyyat tamamlandı", "Seçilmiş qeydlər silindi.");
  };

  const handleBulkStatusUpdate = () => {
    if (bulkStatusAction === "none") {
      showToast("error", "Bu əməliyyatı təsdiqləyin", "Toplu status dəyişikliyi üçün əvvəlcə status seçin.");
      return;
    }

    setItems((current) =>
      current.map((item) => (selected.includes(item.id) ? { ...item, [config.statusKey]: bulkStatusAction } : item)),
    );
    setSelected([]);
    setBulkStatusAction("none");
    showToast("success", "Status yeniləndi", "Seçilmiş qeydlər üçün yeni status tətbiq olundu.");
  };

  const stats = config.stats(items);

  return (
    <PageShell>
      <ToastViewport toasts={toasts} onDismiss={(id) => setToasts((current) => current.filter((toast) => toast.id !== id))} />

      <PageHeader
        eyebrow={config.eyebrow}
        meta={`${items.length} qeyd`}
        title={config.title}
        description={config.description}
        action={
          <Button variant="primary" onClick={() => { setEditingItem(null); setFormOpen(true); }}>
            <Plus className="h-4 w-4" />
            {config.addButtonLabel}
          </Button>
        }
      />

      <section className="grid gap-4 md:grid-cols-3">
        {stats.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-5">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950">{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="overflow-hidden">
          <CardContent className="space-y-5 p-4 sm:p-6">
            <div className="flex flex-col gap-3 rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                  className="pl-11"
                  placeholder={config.searchPlaceholder ?? "Axtarış"}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:w-[560px]">
                <Select value={status} onValueChange={(value) => { setStatus(value); setPage(1); }}>
                  <SelectTrigger><SelectValue placeholder="Statusa görə filtr" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Bütün statuslar</SelectItem>
                    {config.statusOptions.map((option) => (
                      <SelectItem key={option} value={option}>{option}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={sort} onValueChange={setSort}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {config.sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="secondary" onClick={() => setFiltersOpen((value) => !value)}>
                  <SlidersHorizontal className="h-4 w-4" />
                  Filtrlə
                </Button>
              </div>
            </div>

            {filtersOpen ? (
              <div className="grid gap-3 rounded-[24px] border border-slate-200 bg-white p-4 md:grid-cols-2 xl:grid-cols-4">
                <Select value={secondaryFilter} onValueChange={(value) => { setSecondaryFilter(value); setPage(1); }}>
                  <SelectTrigger><SelectValue placeholder={config.secondaryFilter.label} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{config.secondaryFilter.allLabel ?? "Hamısı"}</SelectItem>
                    {secondaryOptions.map((option) => (
                      <SelectItem key={option} value={option}>{option}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {extraFilterOptions.map((filter) => (
                  <Select
                    key={filter.key}
                    value={additionalFilters[filter.key] ?? "all"}
                    onValueChange={(value) => {
                      setAdditionalFilters((current) => ({ ...current, [filter.key]: value }));
                      setPage(1);
                    }}
                  >
                    <SelectTrigger><SelectValue placeholder={filter.label} /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{filter.allLabel ?? "Hamısı"}</SelectItem>
                      {filter.options.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ))}
                {config.dateFilter ? (
                  <DatePicker
                    value={dateFilter}
                    onChange={(value) => { setDateFilter(value); setPage(1); }}
                    placeholder={config.dateFilter.placeholder ?? config.dateFilter.label}
                  />
                ) : null}
                <Select value={bulkStatusAction} onValueChange={setBulkStatusAction}>
                  <SelectTrigger><SelectValue placeholder="Toplu status seçin" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Status seçin</SelectItem>
                    {config.statusOptions.map((option) => (
                      <SelectItem key={option} value={option}>{option}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery("");
                    setStatus("all");
                    setSort(config.defaultSort ?? config.columns[0]?.key ?? "id");
                    setSecondaryFilter("all");
                    setDateFilter("");
                    setAdditionalFilters(Object.fromEntries((config.additionalFilters ?? []).map((filter) => [filter.key, "all"])));
                    setBulkStatusAction("none");
                    setPage(1);
                  }}
                >
                  Filterləri sıfırla
                </Button>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <Checkbox
                  checked={allSelectedOnPage}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelected((current) => Array.from(new Set([...current, ...paginatedItems.map((item) => item.id)])));
                    } else {
                      setSelected((current) => current.filter((id) => !paginatedItems.some((item) => item.id === id)));
                    }
                  }}
                />
                Seçilənlər: <span className="font-semibold text-slate-900">{selected.length}</span>
              </div>
              {selected.length ? (
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="secondary" onClick={handleBulkStatusUpdate}>Statusu dəyiş</Button>
                  <Button variant="danger" onClick={handleBulkDelete}>
                    <Trash2 className="h-4 w-4" />
                    Seçilənləri sil
                  </Button>
                </div>
              ) : null}
            </div>

            <div className="overflow-hidden rounded-[24px] border border-slate-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="sticky top-0 bg-slate-50/95 backdrop-blur">
                    <tr className="text-slate-500">
                      <th className="px-4 py-3"><Checkbox checked={allSelectedOnPage} /></th>
                      {config.columns.map((column) => (
                        <th key={column.key} className="px-4 py-3 font-medium">{column.label}</th>
                      ))}
                      <th className="px-4 py-3 text-right font-medium">Əməliyyatlar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {loading ? (
                      Array.from({ length: 5 }).map((_, index) => (
                        <tr key={index}>
                          <td className="px-4 py-4"><div className="h-5 w-5 animate-pulse rounded-md bg-slate-100" /></td>
                          {config.columns.map((column) => (
                            <td key={column.key} className="px-4 py-4"><div className="h-6 w-28 animate-pulse rounded-full bg-slate-100" /></td>
                          ))}
                          <td className="px-4 py-4"><div className="ml-auto h-10 w-10 animate-pulse rounded-2xl bg-slate-100" /></td>
                        </tr>
                      ))
                    ) : paginatedItems.length ? (
                      paginatedItems.map((item) => (
                        <tr key={item.id} className="cursor-pointer transition-colors hover:bg-slate-50" onClick={() => setActiveItem(item)}>
                          <td className="px-4 py-4" onClick={(event) => event.stopPropagation()}>
                            <Checkbox
                              checked={selected.includes(item.id)}
                              onCheckedChange={(checked) =>
                                setSelected((current) => (checked ? [...current, item.id] : current.filter((id) => id !== item.id)))
                              }
                            />
                          </td>
                          {config.columns.map((column) => (
                            <td key={column.key} className="px-4 py-4">
                              <TableCell item={item} column={column} />
                            </td>
                          ))}
                          <td className="px-4 py-4 text-right" onClick={(event) => event.stopPropagation()}>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setActiveItem(item)}>Ətraflı bax</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => { setEditingItem(item); setFormOpen(true); }}>Redaktə et</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setDeleteTarget(item)}>Sil</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={config.columns.length + 2} className="px-4 py-16 text-center">
                          <p className="text-base font-medium text-slate-900">
                            {items.length ? (config.emptyFilteredTitle ?? "Heç bir nəticə tapılmadı") : `${config.entityLabel} üçün məlumat əlavə edilməyib`}
                          </p>
                          <p className="mt-2 text-sm text-slate-500">
                            {items.length ? (config.emptyFilteredDescription ?? "Axtarış və filtr seçimlərini dəyişərək nəticələri yeniləyin.") : `${config.addButtonLabel} ilə siyahını formalaşdırın.`}
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">Səhifə {page} / {totalPages}</p>
              <div className="flex items-center gap-2">
                <Button variant="secondary" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Əvvəlki</Button>
                <Button variant="secondary" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>
                  Növbəti
                  <ChevronDown className="h-4 w-4 -rotate-90" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <EntityDetailCard item={activeItem} config={config} onEdit={() => { setEditingItem(activeItem); setFormOpen(true); }} />
      </section>

      <EntityFormDialog
        config={config}
        open={formOpen}
        onOpenChange={setFormOpen}
        initialItem={editingItem}
        onSubmit={saveItem}
        onInvalidSubmit={() => showToast("error", "Bəzi sahələr düzgün doldurulmayıb", "Məcburi sahələri yenidən yoxlayın.")}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(value) => !value && setDeleteTarget(null)}
        onConfirm={deleteItem}
        title="Bu əməliyyatı təsdiqləyin"
        description={deleteTarget ? `${config.entityLabel} məlumatı silinəcək və geri qaytarılmayacaq.` : ""}
      />
    </PageShell>
  );
}

function TableCell({ item, column }) {
  if (column.type === "avatar") {
    return (
      <div className="flex items-center gap-3">
        <Avatar name={item[column.key]} />
        <div>
          <p className="font-medium text-slate-900">{item[column.key]}</p>
          {column.subKey ? <p className="mt-1 text-xs text-slate-500">{item[column.subKey]}</p> : null}
        </div>
      </div>
    );
  }

  if (column.type === "badge") {
    const value = item[column.key];
    return <Badge variant={column.badgeMap?.[value] ?? "neutral"}>{value}</Badge>;
  }

  if (column.type === "stacked") {
    return (
      <div>
        <p className="font-medium text-slate-900">{item[column.key]}</p>
        {column.subKey ? <p className="mt-1 text-xs text-slate-500">{item[column.subKey]}</p> : null}
      </div>
    );
  }

  if (column.type === "toggle") {
    return <Switch checked={Boolean(item[column.key])} />;
  }

  return <span className="text-slate-700">{item[column.key]}</span>;
}

function EntityDetailCard({ item, config, onEdit }) {
  if (!item) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="section-title">Ətraflı məlumat</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">Cədvəldən bir qeyd seçin ki, ətraflı məlumat burada görünsün.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="section-title">{item[config.detailTitleKey] ?? `${config.entityLabel} məlumatı`}</p>
            <p className="mt-1 text-sm text-slate-500">{config.detailDescription}</p>
          </div>
          <Badge variant={config.badgeMap?.[item[config.statusKey]] ?? "neutral"}>{item[config.statusKey]}</Badge>
        </div>

        <div className="space-y-3">
          {config.detailFields.map((field) => (
            <div key={field.key} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{field.label}</p>
              <p className="mt-1 text-sm font-medium text-slate-900">{item[field.key]}</p>
            </div>
          ))}
        </div>

        <Button variant="primary" className="w-full" onClick={onEdit}>Redaktə et</Button>
      </CardContent>
    </Card>
  );
}

function EntityFormDialog({ config, open, onOpenChange, initialItem, onSubmit, onInvalidSubmit }) {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const nextState = {};
    config.formFields.forEach((field) => {
      nextState[field.key] = initialItem?.[field.key] ?? field.defaultValue ?? (field.type === "switch" ? false : "");
    });
    setForm(nextState);
    setErrors({});
  }, [initialItem, open, config.formFields]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    config.formFields.forEach((field) => {
      if (field.required && !String(form[field.key] ?? "").trim()) {
        nextErrors[field.key] = `${field.label} sahəsini doldurun.`;
      }
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      onInvalidSubmit?.();
      return;
    }

    onSubmit(form);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialItem ? config.editTitle : config.createTitle}</DialogTitle>
          <DialogDescription>{config.formDescription}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {config.formSections?.length ? (
            <div className="space-y-4">
              {config.formSections.map((section) => (
                <div key={section.title} className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-slate-900">{section.title}</p>
                    {section.description ? <p className="mt-1 text-sm text-slate-500">{section.description}</p> : null}
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {section.fields.map((fieldKey) => {
                      const field = config.formFields.find((item) => item.key === fieldKey);
                      if (!field) return null;

                      return (
                        <div key={field.key} className={field.fullWidth ? "md:col-span-2" : ""}>
                          <Field
                            field={field}
                            value={form[field.key]}
                            error={errors[field.key]}
                            onChange={(value) => setForm((current) => ({ ...current, [field.key]: value }))}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {config.formFields.map((field) => (
                <div key={field.key} className={field.fullWidth ? "md:col-span-2" : ""}>
                  <Field
                    field={field}
                    value={form[field.key]}
                    error={errors[field.key]}
                    onChange={(value) => setForm((current) => ({ ...current, [field.key]: value }))}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Ləğv et</Button>
            <Button type="submit" variant="primary">Yadda saxla</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({ field, value, error, onChange }) {
  return (
    <div className="space-y-2">
      <Label>{field.label}</Label>
      {field.type === "select" ? (
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger><SelectValue placeholder={field.placeholder ?? field.label} /></SelectTrigger>
          <SelectContent>
            {field.options.map((option) => (
              <SelectItem key={option} value={option}>{option}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : field.type === "date" ? (
        <DatePicker value={value} onChange={onChange} placeholder={field.placeholder ?? field.label} />
      ) : field.type === "time" ? (
        <TimePicker value={value} onChange={onChange} placeholder={field.placeholder ?? field.label} />
      ) : field.type === "textarea" ? (
        <Textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />
      ) : field.type === "switch" ? (
        <div className="flex h-12 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4">
          <span className="text-sm text-slate-600">{field.helper}</span>
          <Switch checked={Boolean(value)} onCheckedChange={onChange} />
        </div>
      ) : (
        <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />
      )}
      {!error && field.helper && field.type !== "switch" ? <p className="text-xs leading-5 text-slate-500">{field.helper}</p> : null}
      {error ? <p className="text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function normalizeFormData(formData, config, initialItem) {
  const normalized = { ...formData };

  if (normalized.date) {
    normalized.displayDate = formatDateLabel(normalized.date);
  }

  if (config.timestampKey && !normalized[config.timestampKey] && initialItem?.[config.timestampKey]) {
    normalized[config.timestampKey] = initialItem[config.timestampKey];
  }

  return normalized;
}
