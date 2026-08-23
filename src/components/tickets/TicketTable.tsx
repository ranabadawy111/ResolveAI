import { Link } from "react-router-dom";
import type { Ticket } from "../../api/types";
import Badge from "../ui/Badge";

export default function TicketTable({ tickets }: { tickets: Ticket[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-white/[.06] text-[10px] uppercase tracking-[.15em] text-slate-600">
            <th className="px-5 py-3 font-medium">Ticket</th>
            <th className="px-5 py-3 font-medium">Customer</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 font-medium">Priority</th>
            <th className="px-5 py-3 font-medium">Updated</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr
              key={t.id}
              className="border-b border-white/[.04] last:border-0 hover:bg-white/[.02]"
            >
              <td className="px-5 py-4">
                <Link to={`/tickets/${t.id}`} className="block min-w-[240px]">
                  <span className="text-[10px] font-mono text-slate-600">
                    #{t.id}
                  </span>
                  <p className="text-sm text-slate-200 mt-0.5">{t.subject}</p>
                </Link>
              </td>
              <td className="px-5 py-4 text-sm text-slate-400 whitespace-nowrap">
                {t.customer}
              </td>
              <td className="px-5 py-4">
                <Badge>{t.status}</Badge>
              </td>
              <td className="px-5 py-4">
                <Badge>{t.priority}</Badge>
              </td>
              <td className="px-5 py-4 text-xs text-slate-600 whitespace-nowrap">
                {t.updated}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
