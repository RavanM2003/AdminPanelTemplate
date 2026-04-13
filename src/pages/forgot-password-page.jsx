import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthField } from "@/components/auth/auth-form-elements";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { requestPasswordReset } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Email ünvanını daxil edin.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Düzgün email formatı daxil edin.");
      return;
    }

    setLoading(true);
    try {
      const resetState = await requestPasswordReset(email);
      setSuccess("Şifrə yeniləmə linki göndərildi. Demo axınında növbəti mərhələyə yönləndirilirsiniz.");
      window.setTimeout(() => navigate(`/reset-password?token=${resetState.token}`), 900);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Şifrə bərpası"
      title="Şifrənizi yeniləyin"
      description="Hesabınıza bağlı email ünvanını daxil edin. Şifrə yeniləmə axınını başlatmaq üçün sizə yönləndirmə yaradılacaq."
      footer={<span><Link to="/login" className="font-medium text-slate-900 hover:text-primary">Giriş səhifəsinə qayıt</Link></span>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField label="Email ünvanı" error={error} helper="Şifrə yeniləmə sorğusu yalnız qeydiyyatdan keçmiş hesablar üçün işləyir.">
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email ünvanınızı daxil edin" />
        </AuthField>

        {success ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div> : null}

        <Button type="submit" variant="primary" size="lg" className="w-full justify-between" disabled={loading}>
          {loading ? "Sorğu göndərilir..." : "Davam et"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthShell>
  );
}
