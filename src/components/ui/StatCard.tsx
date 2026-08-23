import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "indigo",
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: "indigo" | "emerald" | "violet" | "amber";
}) {
  const tones = {
    indigo: "bg-indigo-400/10 text-indigo-300",
    emerald: "bg-emerald-400/10 text-emerald-300",
    violet: "bg-violet-400/10 text-violet-300",
    amber: "bg-amber-400/10 text-amber-300",
  };
  return (
    <div className="glass rounded-2xl p-5 hover:border-white/12 transition-colors">
      <div className="flex items-start justify-between">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${tones[tone]}`}
        >
          <Icon size={18} />
        </div>
        <ArrowUpRight size={16} className="text-slate-600" />
      </div>
      <p className="text-slate-500 text-xs mt-5">{label}</p>
      <p className="font-display text-2xl font-semibold mt-1">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{detail}</p>
    </div>
  );
}
