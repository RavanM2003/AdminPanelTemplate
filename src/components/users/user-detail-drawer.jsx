import { Clock3, Mail, MapPin, Shield, Sparkles, UsersRound } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function UserDetailDrawer({ user, onEdit }) {
  if (!user) {
    return (
      <div className="surface-card p-6">
        <p className="section-title">İstifadəçi baxışı</p>
        <p className="mt-2 text-sm leading-6 text-slate-500">Cədvəldən bir istifadəçi seçin ki, hesab məlumatları və son fəaliyyətlər burada görünsün.</p>
      </div>
    );
  }

  return (
    <div className="surface-card overflow-hidden">
      <div className="bg-slate-950 px-6 py-7 text-white">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar name={user.name} className="h-14 w-14 rounded-[20px]" />
            <div>
              <p className="text-xl font-semibold tracking-[-0.03em]">{user.name}</p>
              <p className="mt-1 text-sm text-white/70">{user.role}</p>
            </div>
          </div>
          <Badge variant="info" className="border-white/10 bg-white/10 text-white">{user.status === "Passiv" ? "Deaktiv" : user.status === "Dəvət göndərildi" ? "Gözləmədə" : user.status}</Badge>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Hesab xülasəsi</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">İstifadəçi məlumatları, komanda aidiyyəti və son daxili fəaliyyət qeydləri.</p>
        </div>
        <Info icon={Mail} label="Email ünvanı" value={user.email} />
        <Info icon={UsersRound} label="Komanda" value={user.team} />
        <Info icon={MapPin} label="Şəhər" value={user.location} />
        <Info icon={Shield} label="Giriş balı" value={`${user.score}/100`} />
        <Info icon={Sparkles} label="Qeydiyyat tarixi" value={user.joined} />
        <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-4">
          <p className="text-sm font-semibold text-slate-900">Son fəaliyyətlər</p>
          <div className="mt-3 space-y-3">
            {[
              { title: "Giriş icazələri yenilənib", time: "Bu gün, 09:24" },
              { title: "Komanda görünüşü təsdiqlənib", time: "Dünən, 17:40" },
              { title: "Son hesabat baxışı qeydə alınıb", time: "2 gün əvvəl" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="mt-0.5 rounded-xl bg-white p-2 shadow-sm">
                  <Clock3 className="h-3.5 w-3.5 text-slate-700" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Button variant="primary" className="w-full" onClick={onEdit}>Dəyişiklik et</Button>
      </div>
    </div>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
      <div className="rounded-2xl bg-white p-2 shadow-sm">
        <Icon className="h-4 w-4 text-slate-700" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
        <p className="mt-1 text-sm font-medium text-slate-900">{value}</p>
      </div>
    </div>
  );
}
