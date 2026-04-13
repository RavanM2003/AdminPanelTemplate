import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const emptyState = {
  name: "",
  email: "",
  role: "Analitik",
  team: "Əməliyyatlar",
  location: "Bakı",
  status: "Aktiv",
  note: "",
};

export function UserFormDialog({ open, onOpenChange, initialUser, onSubmit, onInvalidSubmit }) {
  const [form, setForm] = useState(emptyState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initialUser ? { ...emptyState, ...initialUser } : emptyState);
    setErrors({});
  }, [initialUser, open]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Ad və soyad sahəsini doldurun.";
    if (!form.email.trim()) nextErrors.email = "Email ünvanını daxil edin.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Email ünvanı düzgün formatda deyil.";
    if (!form.team.trim()) nextErrors.team = "Aid olduğu komandanı qeyd edin.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      onInvalidSubmit?.();
      return;
    }

    onSubmit(form);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialUser ? "İstifadəçi məlumatlarını yenilə" : "Yeni istifadəçi əlavə et"}</DialogTitle>
          <DialogDescription>Hesab məlumatlarını, səlahiyyət səviyyəsini və statusu bir pəncərədən idarə edin.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">
          <section className="space-y-4 rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Əsas məlumatlar</p>
              <p className="mt-1 text-sm text-slate-500">İstifadəçinin əsas hesab və əlaqə məlumatlarını daxil edin.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Ad və soyad" error={errors.name} helper="Panel və hesabatlarda görünəcək tam ad.">
                <Input value={form.name} onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))} placeholder="Məsələn, Nigar Əsədova" />
              </Field>
              <Field label="Email ünvanı" error={errors.email} helper="Dəvətlər və sistem bildirişləri bu ünvana göndərilir.">
                <Input value={form.email} onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))} placeholder="ad.soyad@nova.az" />
              </Field>
            </div>
          </section>

          <section className="space-y-4 rounded-[24px] border border-slate-200 bg-white p-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Rol və əməliyyat statusu</p>
              <p className="mt-1 text-sm text-slate-500">Komanda aidiyyəti, səlahiyyət və cari istifadə vəziyyətini müəyyən edin.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Rol">
                <Select value={form.role} onValueChange={(value) => setForm((v) => ({ ...v, role: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Super admin">Super admin</SelectItem>
                    <SelectItem value="Analitik">Analitik</SelectItem>
                    <SelectItem value="Menecer">Menecer</SelectItem>
                    <SelectItem value="Müşahidəçi">Müşahidəçi</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Status">
                <Select value={form.status} onValueChange={(value) => setForm((v) => ({ ...v, status: value }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Aktiv">Aktiv</SelectItem>
                    <SelectItem value="Passiv">Deaktiv</SelectItem>
                    <SelectItem value="Dəvət göndərildi">Gözləmədə</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Komanda" error={errors.team}>
                <Input value={form.team} onChange={(e) => setForm((v) => ({ ...v, team: e.target.value }))} placeholder="Məsələn, Əməliyyatlar" />
              </Field>
              <Field label="Şəhər">
                <Input value={form.location} onChange={(e) => setForm((v) => ({ ...v, location: e.target.value }))} placeholder="Bakı" />
              </Field>
              <div className="md:col-span-2">
                <Field label="Daxili qeyd" helper="Bu qeyd yalnız idarəetmə komandası üçün görünür.">
                  <Textarea value={form.note} onChange={(e) => setForm((v) => ({ ...v, note: e.target.value }))} placeholder="Qısa əməliyyat qeydi əlavə edin..." />
                </Field>
              </div>
            </div>
          </section>

          <div className="flex items-center justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Ləğv et</Button>
            <Button type="submit" variant="primary">{initialUser ? "Dəyişiklikləri yadda saxla" : "Yeni istifadəçi əlavə et"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, error, helper, children }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
      {!error && helper ? <p className="text-xs leading-5 text-slate-500">{helper}</p> : null}
      {error ? (
        <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-rose-600">
          {error}
        </motion.p>
      ) : null}
    </div>
  );
}
