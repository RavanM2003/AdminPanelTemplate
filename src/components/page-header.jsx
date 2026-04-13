import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function PageHeader({ eyebrow, title, description, action, meta }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className="surface-glass overflow-hidden p-6 lg:p-8"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">{eyebrow}</span>
            {meta ? <Badge variant="info">{meta}</Badge> : null}
          </div>
          <div className="space-y-2">
            <h1 className="text-balance text-3xl font-semibold tracking-[-0.04em] text-slate-950 lg:text-5xl">
              {title}
            </h1>
            <p className="max-w-xl text-sm leading-6 text-slate-500 lg:text-base">{description}</p>
          </div>
        </div>
        {action ? <div className="flex items-center gap-3">{action}</div> : <Button variant="secondary">Fəaliyyətlər</Button>}
      </div>
    </motion.div>
  );
}
