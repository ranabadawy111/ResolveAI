import type { Customer } from "../../api/types";
import Badge from "../ui/Badge";

export default function CustomerTable({
  customers,
}: {
  customers: Customer[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-white/[.06] text-[10px] uppercase tracking-[.15em] text-slate-600">
            <th className="px-5 py-3 font-medium">Customer</th>
            <th className="px-5 py-3 font-medium">Plan</th>
            <th className="px-5 py-3 font-medium">Tickets</th>
            <th className="px-5 py-3 font-medium">Health</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr
              key={c.id}
              className="border-b border-white/[.04] last:border-0 hover:bg-white/[.02]"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[.04] flex items-center justify-center text-[10px] font-semibold text-slate-400">
                    {c.initials}
                  </div>
                  <div>
                    <p className="text-sm text-slate-200">{c.name}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{c.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-4 text-sm text-slate-400">{c.plan}</td>
              <td className="px-5 py-4 text-sm text-slate-400">{c.tickets}</td>
              <td className="px-5 py-4">
                <Badge>{c.health}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
