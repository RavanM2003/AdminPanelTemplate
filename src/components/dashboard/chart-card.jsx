import { Card, CardContent } from "@/components/ui/card";

export function ChartCard({ title, description, action, children, className = "" }) {
  return (
    <Card className={className}>
      <CardContent className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="section-title">{title}</p>
            <p className="text-sm text-slate-500">{description}</p>
          </div>
          {action}
        </div>
        {children}
      </CardContent>
    </Card>
  );
}
