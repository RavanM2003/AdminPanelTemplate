import { useState } from "react";
import { BellRing, Clock3, Lock, ShieldCheck, UserCircle2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ToastViewport } from "@/components/ui/toast";
import { useToastManager } from "@/hooks/use-toast-manager";
import { settingsSections } from "@/data/mock";

export function SettingsPage() {
  const { toasts, showToast, dismissToast } = useToastManager();
  const [profile, setProfile] = useState(settingsSections.profile);
  const [scheduling, setScheduling] = useState(settingsSections.scheduling);
  const [profileToggles, setProfileToggles] = useState({
    dailySummary: true,
    approvalAlerts: false,
    locationPush: true,
  });
  const [planningRules, setPlanningRules] = useState({
    backToBack: false,
    clientApproval: true,
    weekendWarning: true,
    autoReschedule: true,
  });
  const [notificationChannels, setNotificationChannels] = useState({
    email: true,
    panel: true,
    sms: false,
  });
  const [notificationRules, setNotificationRules] = useState({
    oneHourReminder: true,
    instantLocationUpdate: true,
    cancelledFollowUp: true,
  });
  const [securityRules, setSecurityRules] = useState({
    twoFactor: true,
    newDevice: true,
    sessionLimit: true,
    fullLogs: true,
    locationApproval: true,
    extraConfirm: false,
  });

  return (
    <PageShell>
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      <PageHeader
        eyebrow="Sistem ayarları"
        meta="Scheduling qaydaları"
        title="Profil, bildiriş və görüş qaydaları"
        description="Profil məlumatlarını, notification seçimlərini, iş saatlarını, standart görüş müddətini və təhlükəsizlik siyasətlərini bu bölmədən idarə edin."
        action={<Button variant="primary" onClick={() => showToast("success", "Ayarlar yadda saxlanıldı", "Bütün dəyişikliklər cari frontend sessiyasında tətbiq olundu.")}>Dəyişiklikləri yadda saxla</Button>}
      />

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="scheduling">Planlama</TabsTrigger>
          <TabsTrigger value="notifications">Bildirişlər</TabsTrigger>
          <TabsTrigger value="security">Təhlükəsizlik</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardContent className="space-y-5 p-6">
              <SectionTitle icon={UserCircle2} title="Profil ayarları" />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Ad və soyad"><Input value={profile.fullName} onChange={(e) => setProfile((current) => ({ ...current, fullName: e.target.value }))} /></Field>
                <Field label="Vəzifə"><Input value={profile.title} onChange={(e) => setProfile((current) => ({ ...current, title: e.target.value }))} /></Field>
                <Field label="E-poçt"><Input value={profile.email} onChange={(e) => setProfile((current) => ({ ...current, email: e.target.value }))} /></Field>
                <Field label="Telefon"><Input value={profile.phone} onChange={(e) => setProfile((current) => ({ ...current, phone: e.target.value }))} /></Field>
                <div className="md:col-span-2">
                  <Field label="Haqqında"><Textarea value={profile.bio} onChange={(e) => setProfile((current) => ({ ...current, bio: e.target.value }))} /></Field>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-6">
              <SectionTitle icon={Clock3} title="Profilə bağlı əməliyyat seçimləri" />
              <div className="space-y-3">
                <ToggleRow label="Mənim görüşlərim üçün gündəlik xülasə" checked={profileToggles.dailySummary} onCheckedChange={(checked) => setProfileToggles((current) => ({ ...current, dailySummary: checked }))} />
                <ToggleRow label="Təsdiq gözləyən görüşlər üçün operativ xəbərdarlıq" checked={profileToggles.approvalAlerts} onCheckedChange={(checked) => setProfileToggles((current) => ({ ...current, approvalAlerts: checked }))} />
                <ToggleRow label="Məkan dəyişdikdə dərhal push bildirişi" checked={profileToggles.locationPush} onCheckedChange={(checked) => setProfileToggles((current) => ({ ...current, locationPush: checked }))} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduling" className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Card>
            <CardContent className="space-y-5 p-6">
              <SectionTitle icon={Clock3} title="İş saatları və zaman zonası" />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Timezone"><Input value={scheduling.timezone} onChange={(e) => setScheduling((current) => ({ ...current, timezone: e.target.value }))} /></Field>
                <Field label="Standart görüş müddəti"><Input value={scheduling.defaultDuration} onChange={(e) => setScheduling((current) => ({ ...current, defaultDuration: e.target.value }))} /></Field>
                <Field label="İşə başlama saatı"><Input value={scheduling.workStart} onChange={(e) => setScheduling((current) => ({ ...current, workStart: e.target.value }))} /></Field>
                <Field label="İşin bitmə saatı"><Input value={scheduling.workEnd} onChange={(e) => setScheduling((current) => ({ ...current, workEnd: e.target.value }))} /></Field>
                <Field label="Buffer vaxtı"><Input value={scheduling.buffer} onChange={(e) => setScheduling((current) => ({ ...current, buffer: e.target.value }))} /></Field>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-6">
              <SectionTitle icon={Clock3} title="Planlama qaydaları" />
              <div className="space-y-3">
                <ToggleRow label="Back-to-back görüşlərə icazə ver" checked={planningRules.backToBack} onCheckedChange={(checked) => setPlanningRules((current) => ({ ...current, backToBack: checked }))} />
                <ToggleRow label="Müştəri görüşləri üçün təsdiq tələb et" checked={planningRules.clientApproval} onCheckedChange={(checked) => setPlanningRules((current) => ({ ...current, clientApproval: checked }))} />
                <ToggleRow label="Həftəsonu planlama üçün xəbərdarlıq göstər" checked={planningRules.weekendWarning} onCheckedChange={(checked) => setPlanningRules((current) => ({ ...current, weekendWarning: checked }))} />
                <ToggleRow label="Ləğv olunan görüşlər üçün avtomatik reschedule təklifi" checked={planningRules.autoReschedule} onCheckedChange={(checked) => setPlanningRules((current) => ({ ...current, autoReschedule: checked }))} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="grid gap-4 lg:grid-cols-2">
          <SettingCard
            icon={BellRing}
            title="Bildiriş kanalları"
            items={[
              { label: "Email xatırlatmaları", checked: notificationChannels.email, key: "email" },
              { label: "Panel daxilində xəbərdarlıq", checked: notificationChannels.panel, key: "panel" },
              { label: "Təcili hallarda SMS", checked: notificationChannels.sms, key: "sms" },
            ]}
            onToggle={(key, checked) => setNotificationChannels((current) => ({ ...current, [key]: checked }))}
          />
          <Card>
            <CardContent className="space-y-4 p-6">
              <SectionTitle icon={BellRing} title="Notification qaydaları" />
              <div className="space-y-3">
                <ToggleRow label="Görüşdən 1 saat əvvəl xatırlatma" checked={notificationRules.oneHourReminder} onCheckedChange={(checked) => setNotificationRules((current) => ({ ...current, oneHourReminder: checked }))} />
                <ToggleRow label="Məkan dəyişəndə dərhal bildiriş" checked={notificationRules.instantLocationUpdate} onCheckedChange={(checked) => setNotificationRules((current) => ({ ...current, instantLocationUpdate: checked }))} />
                <ToggleRow label="Ləğv olunmuş görüş üçün follow-up mesajı" checked={notificationRules.cancelledFollowUp} onCheckedChange={(checked) => setNotificationRules((current) => ({ ...current, cancelledFollowUp: checked }))} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="grid gap-4 lg:grid-cols-2">
          <SettingCard
            icon={Lock}
            title="Giriş siyasəti"
            items={[
              { label: "İki addımlı doğrulama", checked: securityRules.twoFactor, key: "twoFactor" },
              { label: "Yeni cihaz bildirişi", checked: securityRules.newDevice, key: "newDevice" },
              { label: "Sessiya vaxt limiti", checked: securityRules.sessionLimit, key: "sessionLimit" },
            ]}
            onToggle={(key, checked) => setSecurityRules((current) => ({ ...current, [key]: checked }))}
          />
          <SettingCard
            icon={ShieldCheck}
            title="Audit və səlahiyyətlər"
            items={[
              { label: "Bütün görüş dəyişiklikləri loglansın", checked: securityRules.fullLogs, key: "fullLogs" },
              { label: "Məkan dəyişiklikləri üçün təsdiq axını", checked: securityRules.locationApproval, key: "locationApproval" },
              { label: "Həssas modullarda əlavə təsdiq", checked: securityRules.extraConfirm, key: "extraConfirm" },
            ]}
            onToggle={(key, checked) => setSecurityRules((current) => ({ ...current, [key]: checked }))}
          />
        </TabsContent>
      </Tabs>
    </PageShell>
  );
}

function SectionTitle({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-2xl bg-slate-100 p-3">
        <Icon className="h-5 w-5 text-slate-900" />
      </div>
      <div>
        <p className="section-title">{title}</p>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({ label, checked, onCheckedChange }) {
  return (
    <div className="flex items-center justify-between rounded-[20px] border border-slate-200 bg-slate-50/80 px-4 py-3">
      <p className="text-sm font-medium text-slate-900">{label}</p>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

function SettingCard({ icon, title, items, onToggle }) {
  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <SectionTitle icon={icon} title={title} />
        <div className="space-y-3">
          {items.map((item) => (
            <ToggleRow key={item.label} label={item.label} checked={item.checked} onCheckedChange={(checked) => onToggle(item.key, checked)} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
