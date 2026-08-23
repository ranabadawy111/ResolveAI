import type { ReactNode } from "react";
export default function FormField({
  label,
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-[11px] uppercase tracking-[.14em] text-slate-500 font-mono">
        {label}
      </span>
      {children}
    </label>
  );
}
export const inputClass =
  "w-full rounded-xl border border-white/[.08] bg-white/[.03] px-3.5 py-2.5 text-sm text-slate-100 outline-none placeholder:text-slate-700 focus:border-indigo-400/40 focus:ring-2 focus:ring-indigo-400/10";
