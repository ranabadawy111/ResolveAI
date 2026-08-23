import { Ticket, CheckCircle2, Timer, Sparkles } from "lucide-react";
import { useGetStatsQuery, useGetTicketsQuery } from "../api/api";
import StatCard from "../components/ui/StatCard";
import RecentTickets from "../components/dashboard/RecentTickets";
import TicketChart from "../components/dashboard/TicketChart";
import AIInsight from "../components/dashboard/AIInsight";
import Panel from "../components/ui/Panel";

export default function Dashboard() {
  const { data: s } = useGetStatsQuery();
  const { data: t = [] } = useGetTicketsQuery();

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs text-indigo-300 font-mono uppercase tracking-[.16em] mb-2">
            Support intelligence
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            Good morning, Rana.
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Here’s what needs your attention today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-600 border border-white/[.06] rounded-full px-3 py-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> All
          systems operational
        </div>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        <StatCard
          label="Open tickets"
          value={s?.openTickets ?? 24}
          detail="+8% vs last week"
          icon={Ticket}
          tone="amber"
        />
        <StatCard
          label="Resolved"
          value={s?.resolved ?? 128}
          detail="+14% this week"
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Avg. response"
          value={s?.avgResponse ?? "12m"}
          detail="3m faster than target"
          icon={Timer}
          tone="violet"
        />
        <StatCard
          label="AI resolution"
          value={`${s?.aiResolution ?? 68}%`}
          detail="+11% with Copilot"
          icon={Sparkles}
          tone="indigo"
        />
      </div>
      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-5 mb-5">
        <TicketChart />
        <AIInsight />
      </div>
      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-5">
        <RecentTickets tickets={t.slice(0, 5)} />
        <Panel className="p-5">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-8 h-8 rounded-lg bg-emerald-400/10 text-emerald-300 flex items-center justify-center">
              <CheckCircle2 size={16} />
            </span>
            <div>
              <h3 className="font-display font-semibold text-sm">
                Team efficiency
              </h3>
              <p className="text-[10px] text-slate-600">This week</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">Resolution SLA</span>
                <span className="text-slate-300">92%</span>
              </div>
              <div className="h-1.5 bg-white/[.05] rounded-full">
                <div className="h-full w-[92%] bg-emerald-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">AI-assisted replies</span>
                <span className="text-slate-300">78%</span>
              </div>
              <div className="h-1.5 bg-white/[.05] rounded-full">
                <div className="h-full w-[78%] bg-indigo-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-500">First response target</span>
                <span className="text-slate-300">86%</span>
              </div>
              <div className="h-1.5 bg-white/[.05] rounded-full">
                <div className="h-full w-[86%] bg-violet-400 rounded-full" />
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
