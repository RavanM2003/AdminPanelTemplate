import { Download, Filter } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { ChartCard } from "@/components/dashboard/chart-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { reportBreakdown, reportMetrics, trendSeries } from "@/data/mock";

const colors = ["#0f172a", "#2f5eff", "#8eb2ff", "#d3e2ff", "#f3f4f6"];

export function ReportsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Hesabat mərkəzi"
        meta="İcra baxışı"
        title="Analitika və performans hesabatları"
        description="Tarix aralığı, segment və göstəricilər üzrə hesabatları izləyin və ixrac edin."
        action={
          <>
            <Button variant="secondary"><Filter className="h-4 w-4" /> Filtrlə</Button>
            <Button variant="primary"><Download className="h-4 w-4" /> PDF ixracı</Button>
          </>
        }
      />

      <section>
        <Card>
          <CardContent className="grid gap-4 p-5 md:grid-cols-4">
            <Select defaultValue="30">
              <SelectTrigger><SelectValue placeholder="Tarix aralığı seçin" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Son 7 gün</SelectItem>
                <SelectItem value="30">Son 30 gün</SelectItem>
                <SelectItem value="90">Son 90 gün</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Bütün vahidlər</SelectItem>
                <SelectItem value="ops">Əməliyyatlar</SelectItem>
                <SelectItem value="sales">Satış</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="executive">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="executive">İcra xülasəsi</SelectItem>
                <SelectItem value="detailed">Detallı</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary">Hesabatı yenilə</Button>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reportMetrics.map((item) => (
          <Card key={item.title}>
            <CardContent className="space-y-3 p-5">
              <p className="text-sm text-slate-500">{item.title}</p>
              <p className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">{item.value}</p>
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.note}</p>
                <Badge variant={item.trend.startsWith("-") ? "danger" : "success"}>{item.trend}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Trend trayektoriyası" description="Satış, əməliyyat və servis göstəricilərinin həftəlik dinamikası.">
          <div className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendSeries}>
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2f5eff" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#2f5eff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e9edf3" />
                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="satış" stroke="#2f5eff" fill="url(#salesFill)" strokeWidth={3} />
                <Area type="monotone" dataKey="əməliyyat" stroke="#0f172a" fillOpacity={0} strokeWidth={2} />
                <Area type="monotone" dataKey="servis" stroke="#94a3b8" fillOpacity={0} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Kateqoriya paylanması" description="Platforma istifadə ssenarilərinin çəkisi.">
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
          { title: "İcra qeydi", text: "Ən yüksək artım yüksək dəyərli korporativ seqmentdə müşahidə olunur." },
          { title: "Risk qeydi", text: "Aşağı performans siqnalları əsasən regional servis xətlərində cəmlənib." },
          { title: "Növbəti addım", text: "Satış və əməliyyat komandaları üçün birgə baxış iclası planlaşdırıla bilər." },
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
