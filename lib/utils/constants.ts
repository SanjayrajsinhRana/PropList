import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CalendarClock,
  ClipboardList,
  FileCheck,
  FileText,
  Gauge,
  HardHat,
  LifeBuoy,
  NotebookTabs,
  Settings,
  ShieldAlert,
  UserCog,
  Wrench,
} from "lucide-react";

export const APP_NAME = "SmartQMS";

export const DASHBOARD_NAV = [
  { href: "/", label: "Home", group: "General", icon: Gauge },
  { href: "/documents", label: "Documents", group: "Quality", icon: FileText },
  { href: "/nonconformances", label: "Non-Conformances", group: "Quality", icon: AlertTriangle },
  { href: "/capa", label: "CAPA", group: "Quality", icon: FileCheck },
  { href: "/audits", label: "Audits", group: "Quality", icon: ClipboardList },
  { href: "/incidents", label: "Incidents", group: "EHS", icon: ShieldAlert },
  { href: "/risks", label: "Risks", group: "EHS", icon: LifeBuoy },
  { href: "/inspections", label: "Inspections", group: "EHS", icon: HardHat },
  { href: "/compliance", label: "Compliance", group: "Compliance", icon: CalendarClock },
  { href: "/reports", label: "Reports", group: "Analytics", icon: BarChart3 },
  { href: "/suppliers", label: "Suppliers", group: "Extended", icon: NotebookTabs },
  { href: "/training", label: "Training", group: "Extended", icon: BookOpen },
  { href: "/complaints", label: "Complaints", group: "Extended", icon: AlertTriangle },
  { href: "/equipment", label: "Equipment", group: "Extended", icon: Wrench },
  { href: "/changes", label: "Change Requests", group: "Extended", icon: FileCheck },
  { href: "/settings", label: "Settings", group: "Admin", icon: Settings },
  { href: "/admin", label: "Super Admin", group: "Admin", icon: UserCog },
] as const;
