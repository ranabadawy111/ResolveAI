import { Sparkles, ArrowRight, WandSparkles } from "lucide-react";
import Panel from "../ui/Panel";
import { Link } from "react-router-dom";

export default function AIInsight() {
  return (
    <Panel className="relative overflow-hidden p-5">
      <div className="absolute -right-16 -top-20 w-48 h-48 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="flex items-center gap-2 mb-5">
        <span className="w-8 h-8 rounded-lg bg-violet-400/10 flex items-center justify-center text-violet-300">
          <Sparkles size={16} />
        </span>
        <div>
          <h3 className="font-display font-semibold text-sm">AI pulse</h3>
          <p className="text-[10px] text-slate-600">Updated just now</p>
        </div>
      </div>
      <div className="p-4 rounded-xl bg-white/[.025] border border-white/[.05]">
        <div className="flex gap-2">
          <WandSparkles size={14} className="text-violet-300 mt-0.5 shrink-0" />
          <p className="text-xs leading-relaxed text-slate-400">
            Billing-related tickets are{" "}
            <span className="text-slate-200">18% higher</span> this week. AI
            recommends adding a proactive billing-status message to your help
            center.
          </p>
        </div>
      </div>
      <Link
        to="/ai-copilot"
        className="mt-4 inline-flex items-center gap-2 text-xs text-violet-300 hover:text-violet-200"
      >
        Open Copilot <ArrowRight size={13} />
      </Link>
    </Panel>
  );
}
