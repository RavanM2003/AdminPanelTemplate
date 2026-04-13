import { motion } from "framer-motion";
import { CalendarClock, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

export function AuthShell({ eyebrow, title, description, children, footer }) {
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
                MeetFlow Panel
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-semibold tracking-[-0.04em] text-slate-950">
                  Görüş idarəetməsi üçün təhlükəsiz giriş və hesab axını
                </h1>
                <p className="max-w-lg text-base leading-7 text-slate-500">
                  Təqvim, görüş planlama, iştirakçı koordinasiyası və audit logları üçün vahid autentifikasiya təcrübəsi.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <Feature title="Planlama mərkəzi" text="Görüşlər, təqvim və bildiriş modulları hesabla bağlı giriş nəzarəti ilə qorunur." icon={CalendarClock} />
              <Feature title="Rol əsaslı təhlükəsizlik" text="Super Admin, koordinator və digər rollar üçün genişlənə bilən auth strukturu." icon={ShieldCheck} />
              <Feature title="Backend-ə hazır quruluş" text="Mock servis və context strukturu sonradan real API inteqrasiyası üçün hazırdır." icon={ShieldCheck} />
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mx-auto w-full max-w-lg"
        >
          <Card className="overflow-hidden">
            <CardContent className="p-7 sm:p-8">
              <div className="mb-8 space-y-3">
                <p className="eyebrow">{eyebrow}</p>
                <div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
                </div>
              </div>
              {children}
              {footer ? <div className="mt-6 text-sm text-slate-500">{footer}</div> : null}
            </CardContent>
          </Card>
          <p className="mt-4 text-center text-sm text-slate-500">
            Demo hesab: <span className="font-medium text-slate-900">superadmin@meetflow.az</span> / <span className="font-medium text-slate-900">demo12345</span>
          </p>
          <p className="mt-3 text-center text-xs text-slate-400">
            <Link to="/login" className="hover:text-slate-700">Giriş</Link> · <Link to="/register" className="hover:text-slate-700">Qeydiyyat</Link> · <Link to="/forgot-password" className="hover:text-slate-700">Şifrə yeniləmə</Link>
          </p>
        </motion.section>
      </div>
    </div>
  );
}

function Feature({ title, text, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white p-3 shadow-sm">
          <Icon className="h-5 w-5 text-slate-900" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{title}</p>
          <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
        </div>
      </div>
    </div>
  );
}
