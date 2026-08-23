import { useState } from "react";
import { Check, Moon, Bell, Shield } from "lucide-react";
import Panel from "../components/ui/Panel";

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(
    localStorage.getItem("resolveai_email_alerts") !== "off",
  );
  const [autoSuggest, setAutoSuggest] = useState(
    localStorage.getItem("resolveai_auto_suggest") !== "off",
  );
  const save = () => {
    localStorage.setItem("resolveai_email_alerts", emailAlerts ? "on" : "off");
    localStorage.setItem("resolveai_auto_suggest", autoSuggest ? "on" : "off");
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };
  return (
    <div className="max-w-5xl mx-auto px-5 lg:px-8 py-8">
      <p className="text-xs text-indigo-300 font-mono uppercase tracking-[.16em] mb-2">
        Workspace
      </p>
      <h1 className="font-display text-3xl font-semibold">Settings</h1>
      <p className="text-sm text-slate-500 mt-2 mb-7">
        Control how your ResolveAI workspace behaves.
      </p>
      <div className="space-y-5">
        <Panel className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-indigo-400/10 flex items-center justify-center">
              <Bell size={17} className="text-indigo-300" />
            </div>
            <div>
              <h2 className="font-display font-semibold">Notifications</h2>
              <p className="text-xs text-slate-600 mt-1">
                Choose which workspace alerts are enabled.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <Toggle
              label="Email notifications"
              description="Receive alerts for urgent tickets and assignments."
              checked={emailAlerts}
              onChange={setEmailAlerts}
            />
            <Toggle
              label="AI suggestions"
              description="Show proactive AI recommendations inside tickets."
              checked={autoSuggest}
              onChange={setAutoSuggest}
            />
          </div>
        </Panel>
        <Panel className="p-6">
          <div className="flex items-center gap-3 mb-5">
            <Moon size={17} className="text-violet-300" />
            <div>
              <h2 className="font-display font-semibold">Appearance</h2>
              <p className="text-xs text-slate-600 mt-1">
                ResolveAI is optimized for dark workspaces.
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-indigo-400/20 bg-indigo-400/[.05] p-4 flex items-center justify-between">
            <div>
              <p className="text-sm">Dark mode</p>
              <p className="text-xs text-slate-600 mt-1">
                Always enabled for this demo.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] bg-indigo-400/10 text-indigo-300">
              Active
            </span>
          </div>
        </Panel>
        <Panel className="p-6">
          <div className="flex items-center gap-3">
            <Shield size={17} className="text-emerald-300" />
            <div>
              <h2 className="font-display font-semibold">Privacy</h2>
              <p className="text-xs text-slate-600 mt-1">
                All demo data stays in your browser localStorage.
              </p>
            </div>
          </div>
        </Panel>
      </div>
      <button
        onClick={save}
        className="mt-6 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-sm font-medium flex items-center gap-2"
      >
        {saved && <Check size={15} />} {saved ? "Saved" : "Save changes"}
      </button>
    </div>
  );
}
function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="w-full flex items-center justify-between gap-5 text-left"
    >
      <div>
        <p className="text-sm">{label}</p>
        <p className="text-xs text-slate-600 mt-1">{description}</p>
      </div>
      <span
        className={`w-11 h-6 rounded-full p-1 transition-colors ${checked ? "bg-indigo-500" : "bg-white/[.08]"}`}
      >
        <span
          className={`block w-4 h-4 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : ""}`}
        />
      </span>
    </button>
  );
}
