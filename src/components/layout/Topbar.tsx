import { Bell, Command, Menu, Search, LogOut, CheckCheck } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../app/store";
import { setSidebarOpen } from "../../features/ui/uiSlice";
import { logout } from "../../features/auth/authSlice";

const notifications = [
  {
    id: 1,
    title: "Urgent ticket #4821",
    body: "Maya Chen needs attention.",
    time: "4m",
  },
  {
    id: 2,
    title: "AI resolved a ticket",
    body: "Password reset was suggested automatically.",
    time: "18m",
  },
  {
    id: 3,
    title: "New customer",
    body: "A customer was added to your workspace.",
    time: "1h",
  },
];

export default function Topbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const user = useSelector((s: RootState) => s.auth);
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-white/[.06] bg-[#090c12]/80 backdrop-blur-xl">
      <div className="h-full px-5 lg:px-8 flex items-center justify-between gap-4">
        <button
          className="lg:hidden text-slate-400"
          onClick={() => dispatch(setSidebarOpen(true))}
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:flex items-center gap-2 rounded-xl border border-white/[.06] bg-white/[.025] px-3 py-2 w-[300px]">
          <Search size={15} className="text-slate-600" />
          <span className="text-xs text-slate-600 flex-1">
            Search tickets, customers...
          </span>
          <span className="flex items-center gap-1 text-[9px] text-slate-600">
            <Command size={10} />K
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2 relative">
          <div className="relative">
            <button
              aria-label="Notifications"
              onClick={() => {
                setNotificationsOpen((v) => !v);
                setProfileOpen(false);
              }}
              className="relative w-9 h-9 rounded-xl border border-white/[.06] bg-white/[.025] flex items-center justify-center text-slate-500 hover:text-white"
            >
              <Bell size={16} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-indigo-400" />
            </button>
            {notificationsOpen && (
              <div className="absolute right-0 top-11 w-80 glass rounded-2xl shadow-2xl p-3">
                <div className="flex items-center justify-between px-2 py-1">
                  <p className="text-xs font-semibold">Notifications</p>
                  <CheckCheck size={14} className="text-slate-600" />
                </div>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 mt-1 rounded-xl hover:bg-white/[.04]"
                  >
                    <div className="flex justify-between gap-3">
                      <p className="text-xs font-medium">{n.title}</p>
                      <span className="text-[9px] text-slate-700">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">{n.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="w-px h-6 bg-white/[.06] mx-1" />
          <div className="relative">
            <button
              onClick={() => {
                setProfileOpen((v) => !v);
                setNotificationsOpen(false);
              }}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400/30 to-violet-400/20 border border-white/10 flex items-center justify-center text-[10px] font-semibold"
            >
              {user.name
                ? user.name
                    .split(" ")
                    .map((x) => x[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : "RB"}
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-11 w-56 glass rounded-2xl shadow-2xl p-2">
                <div className="px-3 py-2">
                  <p className="text-xs font-medium truncate">
                    {user.name || "Rana Badawy"}
                  </p>
                  <p className="text-[10px] text-slate-600 truncate">
                    {user.email || "Admin workspace"}
                  </p>
                </div>
                <button
                  onClick={() => {
                    dispatch(logout());
                    navigate("/login", { replace: true });
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs text-rose-300 hover:bg-rose-400/[.06]"
                >
                  <LogOut size={14} /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
