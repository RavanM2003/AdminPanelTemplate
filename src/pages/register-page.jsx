import { useState } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthField, PasswordStrength } from "@/components/auth/auth-form-elements";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirmPassword: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Ad və soyad sahəsini doldurun.";
    if (!form.email.trim()) nextErrors.email = "Email ünvanını daxil edin.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Düzgün email formatı daxil edin.";
    if (!form.phone.trim()) nextErrors.phone = "Telefon nömrəsini daxil edin.";
    if (form.password.length < 8) nextErrors.password = "Şifrə ən azı 8 simvol olmalıdır.";
    if (form.confirmPassword !== form.password) nextErrors.confirmPassword = "Şifrələr uyğun gəlmir.";

    setErrors(nextErrors);
    setSubmitError("");
    setSuccess("");
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      await register(form);
      setSuccess("Hesab uğurla yaradıldı. İndi giriş edə bilərsiniz.");
      window.setTimeout(() => navigate("/login", { state: { email: form.email } }), 800);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Qeydiyyat"
      title="Yeni hesab yaradın"
      description="Komandaya qoşulmaq və görüş idarəetmə modullarına giriş əldə etmək üçün hesabınızı yaradın."
      footer={<span>Artıq hesabınız var? <Link to="/login" className="font-medium text-slate-900 hover:text-primary">Daxil olun</Link></span>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField label="Ad və soyad" error={errors.fullName}>
          <Input value={form.fullName} onChange={(e) => setForm((v) => ({ ...v, fullName: e.target.value }))} placeholder="Ad və soyadınızı daxil edin" />
        </AuthField>
        <div className="grid gap-5 md:grid-cols-2">
          <AuthField label="Email ünvanı" error={errors.email}>
            <Input type="email" value={form.email} onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))} placeholder="Email ünvanı" />
          </AuthField>
          <AuthField label="Telefon nömrəsi" error={errors.phone}>
            <Input value={form.phone} onChange={(e) => setForm((v) => ({ ...v, phone: e.target.value }))} placeholder="+994 50 000 00 00" />
          </AuthField>
        </div>
        <AuthField label="Şifrə" error={errors.password}>
          <div className="relative">
            <Input type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm((v) => ({ ...v, password: e.target.value }))} placeholder="Şifrə yaradın" className="pr-12" />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <PasswordStrength password={form.password} />
        </AuthField>
        <AuthField label="Şifrəni təkrarlayın" error={errors.confirmPassword}>
          <div className="relative">
            <Input type={showConfirmPassword ? "text" : "password"} value={form.confirmPassword} onChange={(e) => setForm((v) => ({ ...v, confirmPassword: e.target.value }))} placeholder="Şifrəni təkrar daxil edin" className="pr-12" />
            <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800" onClick={() => setShowConfirmPassword((value) => !value)}>
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </AuthField>

        {submitError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{submitError}</div> : null}
        {success ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div> : null}

        <Button type="submit" variant="primary" size="lg" className="w-full justify-between" disabled={loading}>
          {loading ? "Hesab yaradılır..." : "Qeydiyyatdan keç"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthShell>
  );
}
