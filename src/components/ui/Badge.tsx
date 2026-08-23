import type { ReactNode } from "react";

const styles: Record<string, string> = {
  Open: "bg-amber-400/10 text-amber-300 border-amber-400/15",
  "In progress": "bg-indigo-400/10 text-indigo-300 border-indigo-400/15",
  Resolved: "bg-emerald-400/10 text-emerald-300 border-emerald-400/15",
  Urgent: "bg-rose-400/10 text-rose-300 border-rose-400/15",
  High: "bg-orange-400/10 text-orange-300 border-orange-400/15",
  Medium: "bg-sky-400/10 text-sky-300 border-sky-400/15",
  Low: "bg-slate-400/10 text-slate-300 border-slate-400/15",
  Healthy: "bg-emerald-400/10 text-emerald-300 border-emerald-400/15",
  "At risk": "bg-amber-400/10 text-amber-300 border-amber-400/15",
  "Needs attention": "bg-rose-400/10 text-rose-300 border-rose-400/15",
};

export default function Badge({ children }: { children: ReactNode }) {
  const key = String(children);
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${styles[key] ?? "bg-white/5 text-slate-300 border-white/10"}`}
    >
      {children}
    </span>
  );
}
