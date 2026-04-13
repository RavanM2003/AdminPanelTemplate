import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarPlus2, ChevronRight, Download, MessageSquareMore, Users } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ChartCard } from "@/components/dashboard/chart-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ToastViewport } from "@/components/ui/toast";
import { useToastManager } from "@/hooks/use-toast-manager";
import {
  approvalQueue,
  dashboardStats,
  meetingTypeBreakdown,
  notificationSummary,
  recentActivity,
  roomUsageSeries,
  todayMeetings,
  upcomingMeetings,
  weeklyMeetingsSeries,
  weeklySchedule,
} from "@/data/mock";

const pieColors = ["#1d4ed8", "#0f172a", "#60a5fa", "#cbd5e1", "#f59e0b"];

export function DashboardPage() {
  const navigate = useNavigate();
  const { toasts, showToast, dismissToast } = useToastManager();
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const exportSummary = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      todayMeetings: todayMeetings.length,
      upcomingMeetings: upcomingMeetings.length,
      approvals: approvalQueue.length,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "heftelik-xulase.json";
    link.click();
    URL.revokeObjectURL(url);
    showToast("success", "Xülasə ixrac edildi", "Həftəlik görüş xülasəsi JSON faylı kimi yükləndi.");
  };

  return (
    <PageShell>
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      <PageHeader
        eyebrow="Görüş idarəetmə sistemi"
        meta="13 Apr 2026"
        title="Bugünkü görüşlər, təsdiqlər və təqvim axını"
        description="Görüş və təqvim modullarını mərkəzə gətirən əməliyyat dashboard-u. Bu səhifə bugünkü planı, yaxınlaşan görüşləri, otaq istifadəsini və notification axınlarını bir yerdə göstərir."
        action={
          <>
            <Button variant="secondary" onClick={exportSummary}><Download className="h-4 w-4" /> Həftəlik xülasə</Button>
            <Button variant="primary" onClick={() => navigate("/meetings")}><CalendarPlus2 className="h-4 w-4" /> Yeni görüş yarat</Button>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((item, index) => (
          <StatCard key={item.label} item={item} index={index} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <ChartCard title="Həftəlik görüş axını" description="Planlaşdırılan, tamamlanan və ləğv olunan görüşlərin həftəlik görünüşü.">
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyMeetingsSeries}>
                <defs>
                  <linearGradient id="plannedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e8edf5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="planlaşdırılıb" stroke="#2563eb" strokeWidth={3} fill="url(#plannedFill)" />
                <Area type="monotone" dataKey="tamamlanıb" stroke="#0f766e" strokeWidth={2.4} fillOpacity={0} />
                <Area type="monotone" dataKey="ləğv" stroke="#dc2626" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <Card className="overflow-hidden bg-slate-950 text-white">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Operativ status</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">Bugünkü nəzarət mərkəzi</p>
              </div>
              <Badge className="border-white/10 bg-white/10 text-white">Canlı</Badge>
            </div>
            <div className="space-y-3">
              {[
                "11:30 müştəri təqdimatı hələ təsdiq gözləyir.",
                "Atlas otağı 09:00 - 13:00 aralığında pik istifadədədir.",
                "Reminder axınlarında kritik gecikmə qeydə alınmayıb.",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <ChartCard title="Otaq və məkan istifadəsi" description="Bu həftə görüş otaqlarının doluluq səviyyəsi.">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roomUsageSeries}>
                <CartesianGrid vertical={false} stroke="#eef2f7" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="usage" radius={[10, 10, 0, 0]} fill="#0f172a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Görüş növlərinin bölgüsü" description="Son 30 gün üzrə planlanan görüşlər.">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={meetingTypeBreakdown} dataKey="value" nameKey="name" innerRadius={58} outerRadius={100} paddingAngle={4}>
                  {meetingTypeBreakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Bugünkü görüşlər</p>
              <Badge variant="info">{todayMeetings.length} görüş</Badge>
            </div>
            <div className="space-y-3">
              {todayMeetings.map((meeting) => (
                <button key={meeting.id} className="w-full rounded-[24px] border border-slate-200 bg-slate-50/80 p-4 text-left" onClick={() => setSelectedMeeting(meeting)}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-slate-900">{meeting.title}</p>
                      <p className="mt-1 text-sm text-slate-500">{meeting.startTime} - {meeting.endTime} · {meeting.location}</p>
                    </div>
                    <Badge variant={meeting.status === "Təsdiq gözləyir" ? "warning" : "info"}>{meeting.status}</Badge>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{meeting.host} · {meeting.participantCount} iştirakçı</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Yaxınlaşan görüşlər</p>
              <Badge variant="neutral">Növbəti 5 görüş</Badge>
            </div>
            <div className="space-y-3">
              {upcomingMeetings.map((meeting) => (
                <button key={meeting.id} className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left" onClick={() => setSelectedMeeting(meeting)}>
                  <p className="font-medium text-slate-900">{meeting.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{meeting.displayDate} · {meeting.startTime}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm text-slate-600">{meeting.location}</span>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Quick action</p>
              <Badge variant="success">Hazır</Badge>
            </div>
            <div className="grid gap-3">
              <QuickAction title="Yeni görüş əlavə et" icon={CalendarPlus2} text="Sürətli form ilə yeni görüş yaradın." onClick={() => navigate("/meetings")} />
              <QuickAction title="İştirakçı əlavə et" icon={Users} text="Yeni moderator və ya iştirakçı qeyd edin." onClick={() => navigate("/participants")} />
              <QuickAction
                title="Reminder göndər"
                icon={MessageSquareMore}
                text="Gecikən təsdiqlər üçün bildiriş axını başladın."
                onClick={() => {
                  navigate("/notifications");
                  showToast("success", "Bildiriş modulu açıldı", "Reminder və notification axınlarını idarə etmək üçün Bildirişlər səhifəsinə keçid edildi.");
                }}
              />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr_0.9fr]">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Gözləyən təsdiqlər</p>
              <Badge variant="warning">{approvalQueue.length}</Badge>
            </div>
            {approvalQueue.map((item) => (
              <button key={item.title} className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left" onClick={() => navigate("/meetings")}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.owner}</p>
                  </div>
                  <Badge variant={item.status === "Riskdə" ? "danger" : "warning"}>{item.status}</Badge>
                </div>
                <p className="mt-3 text-sm text-slate-600">Son müddət: {item.due}</p>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <p className="section-title">Həftəlik plan</p>
              <Badge variant="info">Cari həftə</Badge>
            </div>
            <div className="space-y-4">
              {weeklySchedule.map((item, index) => (
                <button key={item.time} className="grid w-full grid-cols-[56px_1fr] gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left" onClick={() => navigate("/calendar")}>
                  <div className="text-sm font-semibold text-slate-900">{item.time}</div>
                  <div>
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
                    <Progress value={64 + index * 8} className="mt-3" />
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          <Card>
            <CardContent className="space-y-4 p-6">
              <p className="section-title">Son aktivlik</p>
              {recentActivity.map((item) => (
                <div key={item.title} className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                  <p className="text-sm font-medium text-slate-900">{item.title}</p>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 p-6">
              <p className="section-title">Notification xülasəsi</p>
              {notificationSummary.map((item) => (
                <button key={item.title} className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left" onClick={() => navigate("/notifications")}>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.note}</p>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <Dialog open={Boolean(selectedMeeting)} onOpenChange={(open) => !open && setSelectedMeeting(null)}>
        <DialogContent className="max-w-2xl">
          {selectedMeeting ? (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMeeting.title}</DialogTitle>
                <DialogDescription>{selectedMeeting.description}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 md:grid-cols-2">
                <DetailBlock label="Tarix və saat" value={`${selectedMeeting.displayDate} · ${selectedMeeting.startTime} - ${selectedMeeting.endTime}`} />
                <DetailBlock label="Məkan" value={selectedMeeting.location} />
                <DetailBlock label="Host" value={selectedMeeting.host} />
                <DetailBlock label="İştirakçılar" value={selectedMeeting.participants} />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => navigate("/calendar")}>Təqvimdə aç</Button>
                <Button variant="primary" onClick={() => navigate("/meetings")}>Görüşləri idarə et</Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}

function QuickAction({ title, text, icon: Icon, onClick }) {
  return (
    <button onClick={onClick} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4 text-left transition-all hover:-translate-y-0.5 hover:bg-white">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-slate-900 p-3 text-white">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="font-medium text-slate-900">{title}</p>
          <p className="mt-1 text-sm text-slate-500">{text}</p>
        </div>
      </div>
    </button>
  );
}

function DetailBlock({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}
