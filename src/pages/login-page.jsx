import { useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthField } from "@/components/auth/auth-form-elements";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "superadmin@meetflow.az", password: "demo12345", remember: true });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setForm((current) => ({ ...current, email: location.state.email }));
    }
  }, [location.state]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.email.trim()) nextErrors.email = "Email ünvanını daxil edin.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Düzgün email formatı daxil edin.";
    if (!form.password) nextErrors.password = "Şifrəni daxil edin.";

    setErrors(nextErrors);
    setSubmitError("");
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      await login(form);
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Daxil olun"
      title="Hesabınıza giriş edin"
      description="Görüş idarəetməsi panelinə daxil olaraq təqvim, görüşlər və əməliyyat modullarına keçid edin."
      footer={<span>Hesabınız yoxdur? <Link to="/register" className="font-medium text-slate-900 hover:text-primary">Qeydiyyatdan keçin</Link></span>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField label="Email ünvanı" error={errors.email}>
          <Input type="email" value={form.email} onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))} placeholder="Email ünvanınızı daxil edin" />
        </AuthField>

        <AuthField label="Şifrə" error={errors.password}>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm((v) => ({ ...v, password: e.target.value }))}
              placeholder="Şifrənizi daxil edin"
              className="pr-12"
            />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </AuthField>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-3 text-sm text-slate-600">
            <Checkbox checked={form.remember} onCheckedChange={(checked) => setForm((v) => ({ ...v, remember: checked }))} />
            Məni xatırla
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">
            Şifrənizi unutmusunuz?
          </Link>
        </div>

        {submitError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{submitError}</div> : null}

        <Button type="submit" variant="primary" size="lg" className="w-full justify-between" disabled={loading}>
          {loading ? "Giriş yoxlanılır..." : "Giriş et"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthShell>
  );
}
