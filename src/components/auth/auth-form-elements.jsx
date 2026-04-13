import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";

export function AuthField({ label, error, children, helper }) {
  return (
    <div>
      <Label>{label}</Label>
      {children}
      {error ? (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-2 text-xs text-rose-600">
          {error}
        </motion.p>
      ) : helper ? (
        <p className="mt-2 text-xs text-slate-500">{helper}</p>
      ) : null}
    </div>
  );
}

export function PasswordStrength({ password }) {
  const score = [
    password.length >= 8,
    /[A-ZƏÖÜĞÇŞ]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const states = {
    0: { label: "Çox zəif", width: "w-1/4", color: "bg-rose-400" },
    1: { label: "Zəif", width: "w-1/4", color: "bg-rose-400" },
    2: { label: "Orta", width: "w-2/4", color: "bg-amber-400" },
    3: { label: "Yaxşı", width: "w-3/4", color: "bg-sky-500" },
    4: { label: "Güclü", width: "w-full", color: "bg-emerald-500" },
  };

  const current = states[score];

  return (
    <div className="mt-3">
      <div className="h-2 rounded-full bg-slate-100">
        <div className={`h-2 rounded-full transition-all duration-300 ${current.width} ${current.color}`} />
      </div>
      <p className="mt-2 text-xs text-slate-500">Şifrə gücü: <span className="font-medium text-slate-700">{current.label}</span></p>
    </div>
  );
}
