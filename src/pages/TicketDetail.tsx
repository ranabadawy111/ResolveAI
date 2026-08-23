import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Sparkles, Clock3, UserRound, Tag } from "lucide-react";
import { useGetTicketQuery } from "../api/api";
import Badge from "../components/ui/Badge";
import Panel from "../components/ui/Panel";

export default function TicketDetail() {
  const { id = "" } = useParams();
  const { data: ticket, isLoading } = useGetTicketQuery(id);
  if (isLoading)
    return (
      <div className="max-w-5xl mx-auto px-5 py-10 text-slate-600">
        Loading ticket…
      </div>
    );
  if (!ticket)
    return (
      <div className="max-w-5xl mx-auto px-5 py-10">
        <Link to="/tickets" className="text-indigo-300 text-sm">
          Back to tickets
        </Link>
        <p className="mt-6">Ticket not found.</p>
      </div>
    );
  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-8 py-8">
      <Link
        to="/tickets"
        className="inline-flex items-center gap-2 text-xs text-slate-600 hover:text-slate-300 mb-6"
      >
        <ArrowLeft size={14} /> Back to tickets
      </Link>
      <div className="grid lg:grid-cols-[1fr_320px] gap-5">
        <Panel className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] text-slate-600">
                TICKET #{ticket.id}
              </p>
              <h1 className="font-display text-2xl font-semibold mt-2">
                {ticket.subject}
              </h1>
            </div>
            <Badge>{ticket.priority}</Badge>
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            <Badge>{ticket.status}</Badge>
            <span className="px-2.5 py-1 rounded-full border border-white/[.06] text-[11px] text-slate-500">
              {ticket.channel}
            </span>
            <span className="px-2.5 py-1 rounded-full border border-white/[.06] text-[11px] text-slate-500">
              {ticket.category}
            </span>
          </div>
          <div className="mt-8 p-5 rounded-2xl bg-white/[.025] border border-white/[.05]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-white/[.05] flex items-center justify-center text-xs font-semibold">
                {ticket.initials}
              </div>
              <div>
                <p className="text-sm">{ticket.customer}</p>
                <p className="text-[10px] text-slate-600">
                  Customer conversation · {ticket.updated}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-7">
              Hi support team, I upgraded my plan but the payment did not
              complete. Could you check whether the invoice is still pending and
              let me know how I can retry it?
            </p>
          </div>
          <div className="mt-5 p-4 rounded-xl border border-violet-400/10 bg-violet-400/[.035]">
            <div className="flex gap-2">
              <Sparkles size={15} className="text-violet-300 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-violet-200">
                  AI recommendation
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Check the latest invoice state and send a secure retry link.
                  Confidence: 94%.
                </p>
              </div>
            </div>
          </div>
        </Panel>
        <div className="space-y-5">
          <Panel className="p-5">
            <p className="text-[10px] uppercase tracking-[.18em] text-slate-600 font-mono">
              Customer
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-400/10 text-indigo-200 flex items-center justify-center text-xs font-semibold">
                {ticket.initials}
              </div>
              <div>
                <p className="text-sm">{ticket.customer}</p>
                <p className="text-[10px] text-slate-600">Scale plan</p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-xs text-slate-500">
              <p className="flex gap-2">
                <UserRound size={14} /> Customer since Jan 2025
              </p>
              <p className="flex gap-2">
                <Clock3 size={14} /> Last active 4m ago
              </p>
              <p className="flex gap-2">
                <Tag size={14} /> {ticket.category}
              </p>
            </div>
          </Panel>
          <Link
            to={`/ai-copilot?ticket=${ticket.id}&customer=${encodeURIComponent(ticket.customer)}&subject=${encodeURIComponent(ticket.subject)}`}
            className="block rounded-2xl p-5 bg-gradient-to-br from-indigo-500/15 to-violet-500/10 border border-indigo-400/10 hover:border-indigo-300/20"
          >
            <Sparkles size={18} className="text-violet-300" />
            <p className="font-display font-semibold mt-3">
              Open in AI Copilot
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Draft, summarize and resolve faster.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
