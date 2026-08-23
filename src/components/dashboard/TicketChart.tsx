import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import Panel from "../ui/Panel";
import { chartData } from "../../data/mockData";

export default function TicketChart() {
  return (
    <Panel className="p-5">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-display font-semibold">Ticket volume</h3>
          <p className="text-xs text-slate-600 mt-1">
            Inbound vs resolved · last 7 days
          </p>
        </div>
        <span className="text-[10px] text-slate-600">This week</span>
      </div>
      <div className="h-[230px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="ticketsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#475569", fontSize: 10 }}
            />
            <Tooltip
              contentStyle={{
                background: "#111620",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: 12,
                color: "#e2e8f0",
                fontSize: 11,
              }}
            />
            <Area
              type="monotone"
              dataKey="tickets"
              stroke="#818cf8"
              fill="url(#ticketsFill)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="resolved"
              stroke="#34d399"
              fill="transparent"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}
