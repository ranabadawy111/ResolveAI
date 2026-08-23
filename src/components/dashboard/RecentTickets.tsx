import { Link } from "react-router-dom";
import { ArrowUpRight, Inbox } from "lucide-react";
import type { Ticket } from "../../api/types";
import Badge from "../ui/Badge";
import Panel from "../ui/Panel";

export default function RecentTickets({ tickets }: { tickets: Ticket[] }) {
  return (
    <Panel className="overflow-hidden">
      <div className="px-5 py-4 border-b border-white/[.06] flex items-center justify-between">
        <div>
          <h3 className="font-display font-semibold">Recent tickets</h3>
          <p className="text-xs text-slate-600 mt-1">
            Latest customer conversations
          </p>
        </div>
        <Link
          to="/tickets"
          className="text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1"
        >
          View all <ArrowUpRight size={13} />
        </Link>
      </div>
      <div>
        {tickets.map((t) => (
          <Link
            key={t.id}
            to={`/tickets/${t.id}`}
            className="flex items-center gap-4 px-5 py-4 border-b last:border-0 border-white/[.05] hover:bg-white/[.025] transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-white/[.04] flex items-center justify-center text-[10px] font-semibold text-slate-400">
              {t.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm truncate text-slate-200">{t.subject}</p>
              <p className="text-xs text-slate-600 mt-1">
                #{t.id} · {t.customer}
              </p>
            </div>
            <div className="hidden sm:block">
              <Badge>{t.status}</Badge>
            </div>
            <span className="text-[10px] text-slate-600">{t.updated}</span>
          </Link>
        ))}
      </div>
      {tickets.length === 0 && (
        <div className="py-12 text-center text-slate-600">
          <Inbox className="mx-auto mb-2" size={20} />
          No tickets
        </div>
      )}
    </Panel>
  );
}
