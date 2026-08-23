import { Link, useSearchParams } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Ticket,
  ArrowRight,
} from "lucide-react";

import CopilotPanel from "../components/ai/CopilotPanel";

export default function AICopilot() {
  const [params] = useSearchParams();

  const ticketId = params.get("ticket");
  const customer = params.get("customer");
  const subject = params.get("subject");

  const hasTicket = Boolean(ticketId);

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
      {/* Page header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-violet-300 font-mono">
          <Sparkles size={13} />
          Intelligence layer
        </div>

        <h1 className="font-display text-3xl font-semibold mt-3">
          AI Copilot
        </h1>

        <p className="text-sm text-slate-500 mt-2 max-w-2xl">
          Turn every support ticket into a faster, clearer resolution with
          contextual AI assistance.
        </p>
      </div>

      {/* Feature badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[.06] bg-white/[.025] text-xs text-slate-500">
          <ShieldCheck size={14} className="text-emerald-400" />
          Private by design
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[.06] bg-white/[.025] text-xs text-slate-500">
          <Zap size={14} className="text-amber-300" />
          Context-aware
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[.06] bg-white/[.025] text-xs text-slate-500">
          <Sparkles size={14} className="text-violet-300" />
          Ticket-specific AI
        </div>
      </div>

      {/* Copilot */}
      <div className="rounded-2xl border border-white/[.06] bg-[#090b12] overflow-hidden min-h-[720px]">
        {hasTicket ? (
          <CopilotPanel
            ticketId={ticketId}
            customer={customer}
            subject={subject}
          />
        ) : (
          <EmptyCopilotState />
        )}
      </div>
    </div>
  );
}

function EmptyCopilotState() {
  return (
    <div className="min-h-[720px] flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        {/* Icon */}
        <div className="mx-auto w-16 h-16 rounded-2xl bg-violet-400/10 border border-violet-400/10 flex items-center justify-center text-violet-300">
          <Ticket size={28} />
        </div>

        {/* Title */}
        <h2 className="font-display text-xl font-semibold mt-6">
          No ticket selected
        </h2>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-6 mt-3">
          AI Copilot works with a specific support ticket. Open a ticket first
          to give Copilot the context it needs to summarize, analyze, and draft
          a response.
        </p>

        {/* Action */}
        <Link
          to="/tickets"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 rounded-xl bg-indigo-500 text-white text-xs font-medium hover:bg-indigo-400 transition-colors"
        >
          Browse tickets
          <ArrowRight size={14} />
        </Link>

        {/* Hint */}
        <div className="mt-5 px-4 py-3 rounded-xl border border-white/[.05] bg-white/[.02]">
          <p className="text-[10px] text-slate-600 leading-relaxed">
            Tip: You can also open Copilot directly from any ticket using
            <span className="text-slate-500"> "Open in AI Copilot"</span>.
          </p>
        </div>
      </div>
    </div>
  );
}