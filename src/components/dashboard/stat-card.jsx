import { motion } from "framer-motion";
import { ArrowUpRight, Dot } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatNumber } from "@/lib/utils";

function renderValue(item) {
  if (item.suffix) return `${item.value}${item.suffix}`;
  if (item.label.includes("gəlir")) return formatCurrency(item.value);
  return formatNumber(item.value);
}

export function StatCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
    >
      <Card className="group h-full overflow-hidden">
        <CardContent className="relative space-y-6 p-5">
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">{item.label}</p>
            <div className="rounded-full bg-slate-100 p-2 text-slate-700 transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">{renderValue(item)}</h3>
            <div className="flex items-center gap-1 text-sm text-slate-500">
              <Dot className="h-5 w-5" />
              Son 30 gün üzrə <span className="font-semibold text-slate-900">{item.change}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
