import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "superadmin@nova.az", password: "demo12345", remember: true });
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.email.trim()) nextErrors.email = "Email ünvanını daxil edin.";
    if (form.password.length < 6) nextErrors.password = "Şifrə ən azı 6 simvol olmalıdır.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    localStorage.setItem("nova-admin-auth", "true");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-[1280px] items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="hidden rounded-[28px] border border-slate-200 bg-white p-10 shadow-soft lg:block"
        >
          <div className="flex h-full flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                Nova Panel
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-semibold tracking-[-0.04em] text-slate-950">
                  İdarəetmə proseslərini vahid paneldən idarə edin
                </h1>
                <p className="max-w-lg text-base leading-7 text-slate-500">
                  İstifadəçilər, hesabatlar, əməliyyat göstəriciləri və əsas sistem ayarları üçün rahat və tanış iş mühiti.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <Feature title="Təhlükəsiz giriş" text="Rol əsaslı nəzarət və giriş izləmə qeydləri." />
              <Feature title="Gündəlik nəzarət" text="Dashboard, hesabatlar və istifadəçi idarəetməsi bir mərkəzdə." />
              <Feature title="Praktik iş axını" text="Standart admin strukturuna uyğun sadə və sürətli istifadə." />
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mx-auto w-full max-w-lg rounded-[28px] border border-slate-200 bg-white p-7 shadow-soft sm:p-8"
        >
          <div className="mb-8 space-y-2">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-primary p-3 text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Super admin girişi</p>
                <p className="text-sm text-slate-500">Panelə daxil olaraq idarəetməyə başlayın</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Field label="Email ünvanı" error={errors.email}>
              <Input type="email" value={form.email} onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))} placeholder="superadmin@nova.az" />
            </Field>

            <Field label="Şifrə" error={errors.password}>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm((v) => ({ ...v, password: e.target.value }))}
                  placeholder="Şifrənizi daxil edin"
                  className="pr-12"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800"
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex items-center gap-3 text-sm text-slate-600">
                <Checkbox checked={form.remember} onCheckedChange={(checked) => setForm((v) => ({ ...v, remember: checked }))} />
                Məni xatırla
              </label>
              <button type="button" className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">
                Şifrəni unutmusunuz?
              </button>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full justify-between">
              Daxil ol
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Demo giriş: <span className="font-medium text-slate-900">superadmin@nova.az</span> / <span className="font-medium text-slate-900">demo12345</span>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

function Feature({ title, text }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {error ? <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-xs text-rose-600">{error}</motion.p> : null}
    </div>
  );
}
