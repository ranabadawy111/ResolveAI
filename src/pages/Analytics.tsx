import { TrendingUp, BrainCircuit, Clock3, Target } from "lucide-react";
import { useGetStatsQuery } from "../api/api";
import StatCard from "../components/ui/StatCard";
import TicketChart from "../components/dashboard/TicketChart";
import Panel from "../components/ui/Panel";

export default function Analytics() {
  const { data: s } = useGetStatsQuery();
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
      <div className="mb-7">
        <p className="text-xs text-indigo-300 font-mono uppercase tracking-[.16em] mb-2">
          Performance
        </p>
        <h1 className="font-display text-3xl font-semibold">Analytics</h1>
        <p className="text-sm text-slate-500 mt-2">
          Measure support performance and the impact of AI assistance.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        <StatCard
          label="Resolution rate"
          value="84%"
          detail="+6.2% this month"
          icon={TrendingUp}
          tone="emerald"
        />
        <StatCard
          label="AI assisted"
          value={`${s?.aiResolution ?? 68}%`}
          detail="+11% this month"
          icon={BrainCircuit}
          tone="indigo"
        />
        <StatCard
          label="Avg. response"
          value={s?.avgResponse ?? "12m"}
          detail="-3m this month"
          icon={Clock3}
          tone="violet"
        />
        <StatCard
          label="SLA target"
          value="92%"
          detail="Above 90% goal"
          icon={Target}
          tone="amber"
        />
      </div>
      <div className="grid xl:grid-cols-[1.5fr_1fr] gap-5">
        <TicketChart />
        <Panel className="p-5">
          <h3 className="font-display font-semibold">AI impact</h3>
          <p className="text-xs text-slate-600 mt-1">
            Where Copilot saves the team time
          </p>
          <div className="mt-7 space-y-5">
            {[
              ["Reply drafting", "78%", "indigo"],
              ["Ticket summaries", "64%", "violet"],
              ["Suggested resolutions", "51%", "emerald"],
              ["Sentiment analysis", "86%", "amber"],
            ].map(([name, value, tone]) => (
              <div key={name}>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-500">{name}</span>
                  <span className="text-slate-300">{value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[.05]">
                  <div
                    className={`h-full rounded-full ${tone === "indigo" ? "bg-indigo-400" : tone === "violet" ? "bg-violet-400" : tone === "emerald" ? "bg-emerald-400" : "bg-amber-400"}`}
                    style={{ width: value }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
