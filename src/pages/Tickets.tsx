import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { useGetTicketsQuery } from "../api/api";
import NewTicketModal from "../components/tickets/NewTicketModal";
import Panel from "../components/ui/Panel";
import TicketTable from "../components/tickets/TicketTable";

export default function Tickets() {
  const { data = [], isLoading } = useGetTicketsQuery();
  const [q, setQ] = useState("");
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(
    () =>
      data.filter(
        (t) =>
          `${t.subject} ${t.customer} ${t.id}`
            .toLowerCase()
            .includes(q.toLowerCase()) &&
          (filter === "All" || t.status === filter),
      ),
    [data, q, filter],
  );
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
      <div className="flex items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs text-indigo-300 font-mono uppercase tracking-[.16em] mb-2">
            Inbox
          </p>
          <h1 className="font-display text-3xl font-semibold">Tickets</h1>
          <p className="text-sm text-slate-500 mt-2">
            Manage every customer conversation from one place.
          </p>
        </div>
        <button
          onClick={() => setNewTicketOpen(true)}
          className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 px-4 py-2.5 rounded-xl text-xs font-medium"
        >
          <Plus size={15} /> New ticket
        </button>
      </div>
      <Panel>
        <div className="p-4 border-b border-white/[.06] flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 border border-white/[.06] bg-white/[.02] rounded-xl px-3 py-2 flex-1">
            <Search size={15} className="text-slate-600" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by subject, customer or ID..."
              className="bg-transparent outline-none text-sm flex-1 placeholder:text-slate-700"
            />
          </div>
          <div className="flex gap-2">
            <SlidersHorizontal size={15} className="text-slate-600 mt-2.5" />
            {["All", "Open", "In progress", "Resolved"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-lg text-[11px] ${filter === f ? "bg-white/[.08] text-white" : "text-slate-600 hover:text-slate-300"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        {isLoading ? (
          <div className="p-10 text-center text-slate-600">
            Loading tickets…
          </div>
        ) : (
          <TicketTable tickets={filtered} />
        )}
      </Panel>
      <NewTicketModal
        open={newTicketOpen}
        onClose={() => setNewTicketOpen(false)}
      />
    </div>
  );
}
