import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Ticket,
  Sparkles,
  Users,
  BarChart3,
  Settings,
  CircleHelp,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { setSidebarOpen } from "../../features/ui/uiSlice";

const items = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/tickets", label: "Tickets", icon: Ticket },
  { to: "/ai-copilot", label: "AI Copilot", icon: Sparkles, special: true },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

export default function Sidebar() {
  const open = useSelector((s: RootState) => s.ui.sidebarOpen);
  const dispatch = useDispatch();

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[250px] shrink-0 border-r border-white/[.06] bg-[#0b0f17] transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      <div className="h-16 px-5 border-b border-white/[.06] flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/15">
            <Sparkles size={16} className="text-white" />
          </span>
          <span className="font-display font-semibold tracking-tight">
            Resolve<span className="text-indigo-300">AI</span>
          </span>
        </NavLink>
        <button
          className="lg:hidden text-slate-500"
          onClick={() => dispatch(setSidebarOpen(false))}
        >
          <X size={18} />
        </button>
      </div>

      <div className="px-3 py-5">
        <p className="px-3 mb-2 text-[10px] uppercase tracking-[.18em] text-slate-600 font-mono">
          Workspace
        </p>
        <nav className="space-y-1">
          {items.map(({ to, label, icon: Icon, special }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => dispatch(setSidebarOpen(false))}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${isActive ? "bg-white/[.07] text-white shadow-sm" : "text-slate-500 hover:text-slate-200 hover:bg-white/[.035]"}`
              }
            >
              <Icon
                size={17}
                className={
                  special
                    ? "text-violet-300"
                    : "group-[.active]:text-indigo-300"
                }
              />
              <span>{label}</span>
              {special && (
                <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded bg-violet-400/10 text-violet-300 border border-violet-400/10">
                  BETA
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <p className="px-3 mt-8 mb-2 text-[10px] uppercase tracking-[.18em] text-slate-600 font-mono">
          Manage
        </p>
        <div className="space-y-1">
          <NavLink
            to="/settings"
            onClick={() => dispatch(setSidebarOpen(false))}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${isActive ? "bg-white/[.07] text-white" : "text-slate-500 hover:text-slate-200 hover:bg-white/[.035]"}`
            }
          >
            <Settings size={17} /> Settings
          </NavLink>
          <NavLink
            to="/help"
            onClick={() => dispatch(setSidebarOpen(false))}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${isActive ? "bg-white/[.07] text-white" : "text-slate-500 hover:text-slate-200 hover:bg-white/[.035]"}`
            }
          >
            <CircleHelp size={17} /> Help center
          </NavLink>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 p-4 border-t border-white/[.06]">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[.025]">
          <div className="w-8 h-8 rounded-full bg-indigo-400/15 text-indigo-200 flex items-center justify-center text-xs font-semibold">
            RB
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium truncate">Rana Badawy</p>
            <p className="text-[10px] text-slate-600 truncate">
              Admin workspace
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
