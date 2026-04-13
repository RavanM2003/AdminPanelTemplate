import { CalendarRange, Download } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChartCard } from "@/components/dashboard/chart-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { activityFeed, dashboardStats, funnelSeries, ordersSeed, productsSeed, revenueSeries, schedule, tasks, transactions, usersSeed } from "@/data/mock";
import { formatCurrency } from "@/lib/utils";

const pieColors = ["#2f5eff", "#0f172a", "#8eb2ff", "#dbe7ff"];

export function DashboardPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="İdarə paneli"
        meta="Son 30 gün"
        title="Sistem statistikası və ümumi göstəricilər"
        description="Gündəlik nəzarət, performans göstəriciləri və son əməliyyatların qısa xülasəsi."
        action={
          <>
            <Button variant="secondary"><CalendarRange className="h-4 w-4" /> Tarix aralığı</Button>
            <Button variant="primary"><Download className="h-4 w-4" /> Hesabatı ixrac et</Button>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item, index) => (
          <StatCard key={item.label} item={item} index={index} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <ChartCard title="Gəlir və xərc göstəricisi" description="Aylıq dinamika və maliyyə dəyişimi.">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries}>
                <defs>
                  <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2f5eff" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#2f5eff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e8edf5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="gəlir" stroke="#2f5eff" strokeWidth={3} fill="url(#incomeFill)" />
                <Area type="monotone" dataKey="xərc" stroke="#0f172a" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="section-title">Qısa baxış</p>
                <p className="mt-1 text-sm text-slate-500">Bu gün üçün əsas xülasə.</p>
              </div>
              <Badge variant="success">Stabil</Badge>
            </div>
            <div className="space-y-3">
              {[
                { title: "Aktiv istifadəçi axını normal səviyyədədir", note: "Son 24 saat" },
                { title: "Açıq sorğular azalma trendindədir", note: "Əməliyyat nəzarəti" },
                { title: "Maliyyə göstəriciləri planla uyğun gedir", note: "Aylıq baxış" },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-900">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.note}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <ChartCard title="Mərhələlər üzrə konversiya" description="Yeni lead-lərdən razılaşmaya qədər vəziyyət.">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelSeries} layout="vertical" margin={{ left: 8 }}>
                <CartesianGrid horizontal={false} stroke="#eef2f7" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 10, 10, 0]} fill="#0f172a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Komanda bölgüsü" description="Komandalar üzrə paylanma göstəricisi.">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={funnelSeries} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={4}>
                  {funnelSeries.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr_0.9fr]">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Son əməliyyatlar</p>
              <Badge variant="neutral">4 qeyd</Badge>
            </div>
            <div className="space-y-3">
              {transactions.map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4 hover:bg-slate-50">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-900">{item.name}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.id} · {item.method}</p>
                    </div>
                    <Badge variant={item.status === "Tamamlandı" ? "success" : item.status === "Gecikir" ? "danger" : "warning"}>{item.status}</Badge>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-900">{formatCurrency(item.amount)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Tapşırıqlar</p>
              <Badge variant="info">Bu həftə</Badge>
            </div>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-medium text-slate-900">{task.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{task.team}</p>
                    </div>
                    <span className="text-sm text-slate-600">{task.progress}%</span>
                  </div>
                  <Progress value={task.progress} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardContent className="space-y-4 p-6">
              <p className="section-title">Son aktivlik</p>
              {activityFeed.map((item) => (
                <div key={item.title} className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                  <p className="text-sm font-medium text-slate-900">{item.title}</p>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-6">
              <p className="section-title">Bugünkü plan</p>
              {schedule.map((item) => (
                <div key={item.time} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{item.time}</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">{item.title}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <SummaryList
          title="Yeni istifadəçilər"
          items={usersSeed.slice(0, 3).map((item) => ({ title: item.name, meta: `${item.role} · ${item.team}` }))}
        />
        <SummaryList
          title="Son sifarişlər"
          items={ordersSeed.slice(0, 3).map((item) => ({ title: item.orderNo, meta: `${item.customer} · ${item.status}` }))}
        />
        <SummaryList
          title="Yenilənən məhsullar"
          items={productsSeed.slice(0, 3).map((item) => ({ title: item.name, meta: `${item.category} · ${item.status}` }))}
        />
      </section>
    </PageShell>
  );
}

function SummaryList({ title, items }) {
  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <p className="section-title">{title}</p>
        {items.map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-900">{item.title}</p>
            <p className="mt-1 text-sm text-slate-500">{item.meta}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
