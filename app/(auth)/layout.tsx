import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication",
  description: "Secure access for SmartQMS users.",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-slate-950 p-12 text-slate-100 lg:flex lg:flex-col lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">SmartQMS</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight">
            Quality and EHS control, unified for every site.
          </h1>
        </div>
        <p className="max-w-md text-sm text-slate-300">
          Centralize documents, incidents, CAPAs, audits, and compliance operations with secure role-based access.
        </p>
      </div>
      <div className="flex items-center justify-center px-4 py-12">{children}</div>
    </div>
  );
}
