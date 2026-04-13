import { cn } from "@/lib/utils";

export function Progress({ value, className }) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-slate-100", className)}>
      <div className="h-full rounded-full bg-slate-900 transition-all duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}
