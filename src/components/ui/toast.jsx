import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const styles = {
  success: {
    icon: CheckCircle2,
    iconClass: "bg-emerald-50 text-emerald-600",
  },
  error: {
    icon: AlertCircle,
    iconClass: "bg-rose-50 text-rose-600",
  },
};

export function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[calc(100%-32px)] max-w-sm flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => {
          const current = styles[toast.type] ?? styles.success;
          const Icon = current.icon;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="pointer-events-auto rounded-[24px] border border-white/90 bg-white/95 p-4 shadow-float backdrop-blur"
            >
              <div className="flex items-start gap-3">
                <div className={cn("rounded-2xl p-2", current.iconClass)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{toast.description}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDismiss(toast.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
