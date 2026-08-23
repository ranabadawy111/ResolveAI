import { Sparkles, ShieldCheck, Zap } from "lucide-react";
import CopilotPanel from "../components/ai/CopilotPanel";

export default function AICopilot() {
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
      <div className="relative overflow-hidden rounded-3xl border border-violet-400/10 bg-gradient-to-br from-indigo-500/[.10] via-transparent to-violet-500/[.08] p-6 sm:p-8 mb-5">
        <div className="absolute -right-20 -top-24 w-72 h-72 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-violet-300 text-xs font-mono uppercase tracking-[.16em]">
              <Sparkles size={14} /> Intelligence layer
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-3">
              AI Copilot
            </h1>
            <p className="text-sm text-slate-400 mt-2 max-w-xl">
              Turn every support ticket into a faster, clearer resolution with
              contextual AI assistance.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-2 rounded-xl border border-white/[.07] text-[10px] text-slate-500 flex items-center gap-2">
              <ShieldCheck size={13} className="text-emerald-300" /> Private by
              design
            </span>
            <span className="px-3 py-2 rounded-xl border border-white/[.07] text-[10px] text-slate-500 flex items-center gap-2">
              <Zap size={13} className="text-amber-300" /> 94% confidence
            </span>
          </div>
        </div>
      </div>
      <CopilotPanel />
    </div>
  );
}
