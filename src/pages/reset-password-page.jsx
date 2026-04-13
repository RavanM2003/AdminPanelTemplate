import { useMemo, useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthField, PasswordStrength } from "@/components/auth/auth-form-elements";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const { getResetState, resetPassword } = useAuth();
  const resetState = getResetState();
  const isValidReset = useMemo(() => Boolean(token && resetState?.token === token), [token, resetState]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.password.length < 8) nextErrors.password = "Şifrə ən azı 8 simvol olmalıdır.";
    if (form.confirmPassword !== form.password) nextErrors.confirmPassword = "Şifrələr uyğun gəlmir.";
    setErrors(nextErrors);
    setSubmitError("");
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      await resetPassword({ token, password: form.password });
      setSuccess("Şifrə uğurla yeniləndi. Giriş səhifəsinə yönləndirilirsiniz.");
      window.setTimeout(() => navigate("/login", { replace: true, state: { email: resetState?.email } }), 1000);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isValidReset) {
    return (
      <AuthShell
        eyebrow="Şifrə yeniləmə"
        title="Şifrə sessiyası etibarsızdır"
        description="Şifrə yeniləmə linki etibarsız və ya vaxtı keçmiş ola bilər. Yeni sorğu yaratmaq üçün əvvəlki mərhələyə qayıdın."
        footer={<span><Link to="/forgot-password" className="font-medium text-slate-900 hover:text-primary">Yeni sorğu yaradın</Link></span>}
      >
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Aktiv şifrə yeniləmə sessiyası tapılmadı.
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Yeni şifrə"
      title="Şifrənizi yenidən təyin edin"
      description="Yeni şifrə yaradın və hesab təhlükəsizliyini yeniləyin."
      footer={<span><Link to="/login" className="font-medium text-slate-900 hover:text-primary">Giriş səhifəsinə qayıt</Link></span>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField label="Yeni şifrə" error={errors.password}>
          <div className="relative">
            <Input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm((v) => ({ ...v, password: e.target.value }))} placeholder="Yeni şifrə yaradın" className="pr-12" />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <PasswordStrength password={form.password} />
        </AuthField>
        <AuthField label="Şifrəni təkrarlayın" error={errors.confirmPassword}>
          <div className="relative">
            <Input type={showConfirmPassword ? "text" : "password"} value={form.confirmPassword} onChange={(e) => setForm((v) => ({ ...v, confirmPassword: e.target.value }))} placeholder="Yeni şifrəni təkrarlayın" className="pr-12" />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800" onClick={() => setShowConfirmPassword((value) => !value)}>
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </AuthField>

        {submitError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{submitError}</div> : null}
        {success ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div> : null}

        <Button type="submit" variant="primary" size="lg" className="w-full justify-between" disabled={loading}>
          {loading ? "Şifrə yenilənir..." : "Şifrəni yenilə"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthShell>
  );
}
