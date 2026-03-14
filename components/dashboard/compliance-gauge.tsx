import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ComplianceGauge() {
  const value = 86;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compliance readiness</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-48 w-48 mx-auto">
          <div className="absolute inset-0 rounded-full border-[14px] border-muted" />
          <div
            className="absolute inset-0 rounded-full border-[14px] border-primary border-r-transparent border-b-transparent"
            style={{ transform: `rotate(${(value / 100) * 360}deg)` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-3xl font-semibold">{value}%</div>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">6 obligations due in the next 30 days</p>
      </CardContent>
    </Card>
  );
}
