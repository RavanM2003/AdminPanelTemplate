import { useMemo, useState } from "react";
import { Download, Filter } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DateRangePicker } from "@/components/ui/date-time-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToastViewport } from "@/components/ui/toast";
import { useToastManager } from "@/hooks/use-toast-manager";
import { reportBreakdown, reportMetrics, reportTrendSeries } from "@/data/mock";

const colors = ["#0f172a", "#2563eb", "#60a5fa", "#cbd5e1", "#f59e0b"];

export function ReportsPage() {
  const { toasts, showToast, dismissToast } = useToastManager();
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [dateRange, setDateRange] = useState({ start: "2026-04-01", end: "2026-04-30" });
  const [statusFilter, setStatusFilter] = useState("all");
  const [roomFilter, setRoomFilter] = useState("all-rooms");

  const multiplier = useMemo(() => {
    let value = 1;
    if (dateRange.start && dateRange.end) {
      const start = new Date(dateRange.start);
      const end = new Date(dateRange.end);
      const days = Math.max(1, Math.round((end - start) / 86400000) + 1);
      value *= Math.min(1.18, Math.max(0.52, days / 30));
    }
    if (statusFilter === "completed") value *= 0.92;
    if (statusFilter === "cancelled") value *= 0.58;
    if (roomFilter === "atlas") value *= 0.84;
    if (roomFilter === "hybrid") value *= 0.73;
    return value;
  }, [dateRange, statusFilter, roomFilter]);

  const derivedMetrics = reportMetrics.map((item, index) => {
    if (index === 0 || index === 1) {
      return { ...item, value: String(Math.round(Number(item.value) * multiplier)) };
    }
    return item;
  });

  const derivedTrendSeries = reportTrendSeries.map((item) => ({
    ...item,
    görüş: Math.round(item.görüş * multiplier),
    davamiyyət: Math.round(item.davamiyyət * (statusFilter === "cancelled" ? 0.88 : 1)),
    ləğv: Math.max(1, Math.round(item.ləğv * (statusFilter === "cancelled" ? 1.4 : 1))),
  }));

  const exportReport = () => {
    const payload = { dateRange, statusFilter, roomFilter, metrics: derivedMetrics, trends: derivedTrendSeries };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "gorus-hesabati.json";
    link.click();
    URL.revokeObjectURL(url);
    showToast("success", "Hesabat ixrac edildi", "Filtrlənmiş hesabat JSON formatında yükləndi.");
  };

  return (
    <PageShell>
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      <PageHeader
        eyebrow="Görüş hesabatları"
        meta="Son 30 gün"
        title="Görüş performansı, davamiyyət və otaq istifadəsi"
        description="Tarix aralığı, status, komanda və məkan üzrə görüş hesabatlarını filtr edin, aylıq müqayisələri izləyin və ixrac edin."
        action={
          <>
            <Button variant="secondary" onClick={() => setFiltersOpen((current) => !current)}><Filter className="h-4 w-4" /> Filtrləri aç</Button>
            <Button variant="primary" onClick={exportReport}><Download className="h-4 w-4" /> Hesabatı ixrac et</Button>
          </>
        }
      />

      {filtersOpen ? (
        <section>
          <Card>
            <CardContent className="grid gap-4 p-5 md:grid-cols-4">
              <DateRangePicker value={dateRange} onChange={setDateRange} placeholder="Tarix aralığı seçin" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Bütün statuslar</SelectItem>
                  <SelectItem value="planned">Planlaşdırılıb</SelectItem>
                  <SelectItem value="completed">Tamamlanıb</SelectItem>
                  <SelectItem value="cancelled">Ləğv olunub</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roomFilter} onValueChange={setRoomFilter}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-rooms">Bütün məkanlar</SelectItem>
                  <SelectItem value="atlas">Atlas otağı</SelectItem>
                  <SelectItem value="summit">Summit zalı</SelectItem>
                  <SelectItem value="hybrid">Hybrid Hub</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="secondary" onClick={() => showToast("success", "Müqayisə yeniləndi", "Qrafik və göstəricilər seçilmiş filtrlərə uyğun yeniləndi.")}>Müqayisəni yenilə</Button>
            </CardContent>
          </Card>
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {derivedMetrics.map((item) => (
          <Card key={item.title}>
            <CardContent className="space-y-3 p-5">
              <p className="text-sm text-slate-500">{item.title}</p>
              <p className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">{item.value}</p>
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.note}</p>
                <Badge variant={item.trend.startsWith("-") ? "warning" : "success"}>{item.trend}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Həftəlik görüş dinamikası" description="Görüş sayı, davamiyyət və ləğv göstəricilərinin həftəlik trayektoriyası.">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={derivedTrendSeries}>
                <defs>
                  <linearGradient id="meetingFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e9edf3" />
                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="görüş" stroke="#2563eb" fill="url(#meetingFill)" strokeWidth={3} />
                <Area type="monotone" dataKey="davamiyyət" stroke="#0f172a" fillOpacity={0} strokeWidth={2} />
                <Area type="monotone" dataKey="ləğv" stroke="#dc2626" fillOpacity={0} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Məkan bölgüsü" description="Ən çox istifadə olunan otaqlar və məkanlar.">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={reportBreakdown} dataKey="value" nameKey="name" innerRadius={72} outerRadius={112}>
                  {reportBreakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          { title: "İcra qeydi", text: "Tamamlanan görüşlərin artımı əsasən həftə ortası keçirilən status görüşlərindən gəlir." },
          { title: "Risk qeydi", text: "Təsdiq gözləyən görüşlər ən çox müştəri təqdimatlarında toplanır və reminder axını gücləndirilməlidir." },
          { title: "Tövsiyə", text: "11:00 - 15:00 aralığında otaq sıxlığını azaltmaq üçün bəzi daxili görüşləri hibrid rejimə keçirmək uyğundur." },
        ].map((item) => (
          <Card key={item.title}>
            <CardContent className="space-y-3 p-5">
              <p className="section-title">{item.title}</p>
              <p className="text-sm leading-7 text-slate-500">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </PageShell>
  );
}
