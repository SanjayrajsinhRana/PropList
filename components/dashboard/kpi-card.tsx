import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type KpiCardProps = {
  title: string;
  value: string;
  delta: string;
  tone: "default" | "success" | "warning" | "danger";
};

const TONE_CLASS: Record<KpiCardProps["tone"], string> = {
  default: "text-primary",
  success: "text-emerald-600",
  warning: "text-amber-600",
  danger: "text-rose-600",
};

export function KpiCard({ title, value, delta, tone }: KpiCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className={`text-3xl font-semibold ${TONE_CLASS[tone]}`}>{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{delta}</p>
      </CardContent>
    </Card>
  );
}
