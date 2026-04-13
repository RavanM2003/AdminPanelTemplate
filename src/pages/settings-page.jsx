import { BellRing, Lock, Palette, ShieldCheck, UserCircle2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { settingsSections } from "@/data/mock";

export function SettingsPage() {
  const profile = settingsSections.profile;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Sistem ayarları"
        meta="Modul konfiqurasiya"
        title="Profil, təhlükəsizlik və sistem tənzimləmələri"
        description="Əsas hesab məlumatlarını, bildiriş seçimlərini və sistem davranışlarını bu bölmədən yönləndirin."
        action={<Button variant="primary">Dəyişiklikləri yadda saxla</Button>}
      />

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="security">Təhlükəsizlik</TabsTrigger>
          <TabsTrigger value="notifications">Bildirişlər</TabsTrigger>
          <TabsTrigger value="appearance">Görünüş</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardContent className="space-y-5 p-6">
              <SectionTitle icon={UserCircle2} title="Profil ayarları" />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Ad və soyad"><Input defaultValue={profile.fullName} /></Field>
                <Field label="Vəzifə"><Input defaultValue={profile.title} /></Field>
                <Field label="E-poçt"><Input defaultValue={profile.email} /></Field>
                <Field label="Telefon"><Input defaultValue={profile.phone} /></Field>
                <div className="md:col-span-2">
                  <Field label="Haqqında"><Textarea defaultValue={profile.bio} /></Field>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-6">
              <SectionTitle icon={Palette} title="Sistem seçimləri" />
              <div className="space-y-3">
                {[
                  "Kompakt menyu görünüşü",
                  "Cədvəllərdə sıx sətir aralığı",
                  "Əsas səhifədə qısa xülasə kartları",
                ].map((item, index) => (
                  <div key={item} className="flex items-center justify-between rounded-[20px] border border-slate-200 bg-slate-50/80 px-4 py-3">
                    <p className="text-sm font-medium text-slate-900">{item}</p>
                    <Switch defaultChecked={index !== 1} />
                  </div>
                ))}
              </div>
              <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">İnterfeys görünüşü</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">Açıq tema standart görünüş kimi aktivdir və gələcək fərdiləşdirmələr üçün hazır saxlanılır.</p>
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <span className="text-sm font-medium text-slate-900">Açıq tema</span>
                  <Switch defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="grid gap-4 lg:grid-cols-2">
          <SettingCard
            icon={Lock}
            title="Giriş siyasəti"
            items={[
              { label: "İki addımlı doğrulama", enabled: true },
              { label: "Yeni cihaz bildirişi", enabled: true },
              { label: "IP məhdudiyyəti", enabled: false },
            ]}
          />
          <SettingCard
            icon={ShieldCheck}
            title="Rol və icazələr"
            items={[
              { label: "Həssas bölmələr üçün təsdiq", enabled: true },
              { label: "Audit izi saxlanılsın", enabled: true },
              { label: "Dinamik rol şablonları", enabled: false },
            ]}
          />
        </TabsContent>

        <TabsContent value="notifications" className="grid gap-4 lg:grid-cols-2">
          <SettingCard
            icon={BellRing}
            title="Bildiriş kanalları"
            items={[
              { label: "E-poçt xəbərdarlıqları", enabled: true },
              { label: "Sistem daxilində push", enabled: true },
              { label: "Gündəlik xülasə", enabled: false },
            ]}
          />
          <Card>
            <CardContent className="space-y-4 p-6">
              <SectionTitle icon={BellRing} title="Bildiriş qaydaları" />
              <div className="space-y-3">
                {["Kritik risk siqnalları", "Yeni istifadəçi dəvətləri", "Həftəlik rəhbər xülasəsi"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-[20px] border border-slate-200 bg-slate-50/80 px-4 py-3">
                    <p className="text-sm font-medium text-slate-900">{item}</p>
                    <Switch defaultChecked />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <SettingCard
            icon={Palette}
            title="İnterfeys tərcihləri"
            items={[
              { label: "Yumşaq keçid animasiyaları", enabled: true },
              { label: "Sidebar yığcam görünüşü", enabled: true },
              { label: "Qabaqcıl sıx iş rejimi", enabled: false },
            ]}
          />
          <Card>
            <CardContent className="space-y-4 p-6">
              <SectionTitle icon={Palette} title="Sistem üstünlükləri" />
              <div className="grid gap-3 md:grid-cols-2">
                {["Rəng tərcihləri", "Komponent ölçüləri", "Sidebar davranışı", "Cədvəl görünüşü"].map((item) => (
                  <div key={item} className="rounded-[20px] border border-slate-200 bg-white p-4">
                    <p className="font-medium text-slate-900">{item}</p>
                    <p className="mt-2 text-sm text-slate-500">Bu bölmə sistem davranışlarını və gələcək fərdiləşdirmə seçimlərini toplamaq üçün nəzərdə tutulub.</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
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

function SettingCard({ icon, title, items }) {
  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <SectionTitle icon={icon} title={title} />
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-[20px] border border-slate-200 bg-slate-50/80 px-4 py-3">
              <p className="text-sm font-medium text-slate-900">{item.label}</p>
              <Switch defaultChecked={item.enabled} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
