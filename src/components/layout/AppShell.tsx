import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { setSidebarOpen } from "../../features/ui/uiSlice";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell() {
  const sidebarOpen = useSelector((s: RootState) => s.ui.sidebarOpen);
  const dispatch = useDispatch();
  return (
    <div className="min-h-screen bg-[#090c12] text-slate-100">
      <div className="flex">
        <Sidebar />
        {sidebarOpen && (
          <button
            aria-label="Close navigation"
            onClick={() => dispatch(setSidebarOpen(false))}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}
        <div className="min-w-0 flex-1">
          <Topbar />
          <main className="grid-bg min-h-[calc(100vh-64px)]">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
