import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-wald-950 text-slate-200 antialiased">{children}</div>
  );
}