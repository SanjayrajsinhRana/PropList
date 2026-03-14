import type { Metadata } from "next";
import { ComplianceGauge } from "@/components/dashboard/compliance-gauge";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { StatusChart } from "@/components/dashboard/status-chart";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "SmartQMS KPI and operations overview.",
};

export default function DashboardPage() {
  return (
    <div className="grid gap-4">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard title="Open NCs" value="18" delta="+2 this week" tone="warning" />
        <KpiCard title="Overdue CAPAs" value="7" delta="-1 this week" tone="danger" />
        <KpiCard title="Upcoming Audits" value="4" delta="2 this month" tone="default" />
        <KpiCard title="Incident Rate" value="1.2" delta="per 200k hours" tone="default" />
        <KpiCard title="Training Compliance" value="92%" delta="+3% MoM" tone="success" />
      </section>
      <section className="grid gap-4 lg:grid-cols-3">
        <StatusChart />
        <ComplianceGauge />
      </section>
      <RecentActivity />
    </div>
  );
}
