import { FormEvent, useState } from "react";
import { Sparkles, ShieldCheck } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../features/auth/authSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("rana@resolveai.dev");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 4)
      return setError("Enter a valid email and password.");
    const name = email
      .split("@")[0]
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    dispatch(login({ name: name || "Rana Badawy", email }));
    navigate("/", { replace: true });
  };
  return (
    <div className="min-h-screen bg-[#090c12] text-slate-100 grid lg:grid-cols-2">
      <div className="hidden lg:flex relative overflow-hidden p-12 flex-col justify-between bg-gradient-to-br from-indigo-500/[.12] via-transparent to-violet-500/[.08] border-r border-white/[.06]">
        <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center">
            <Sparkles size={17} />
          </span>
          <span className="font-display font-semibold text-lg">
            Resolve<span className="text-indigo-300">AI</span>
          </span>
        </div>
        <div className="relative max-w-xl">
          <p className="text-xs font-mono uppercase tracking-[.18em] text-violet-300">
            Support intelligence workspace
          </p>
          <h1 className="font-display text-5xl font-semibold leading-tight mt-4">
            Resolve more conversations with less effort.
          </h1>
          <p className="text-slate-400 mt-5 leading-7">
            A frontend-only demo of a modern AI support operations platform.
            Data is persisted locally in your browser.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={14} className="text-emerald-300" /> Demo
          environment · no backend required
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-sm glass rounded-3xl p-7"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center">
              <Sparkles size={17} />
            </span>
            <span className="font-display font-semibold text-lg">
              Resolve<span className="text-indigo-300">AI</span>
            </span>
          </div>
          <p className="text-xs font-mono uppercase tracking-[.16em] text-indigo-300">
            Welcome back
          </p>
          <h2 className="font-display text-2xl font-semibold mt-2">
            Sign in to your workspace
          </h2>
          <p className="text-sm text-slate-500 mt-2 mb-6">
            Use any valid email and a password with 4+ characters.
          </p>
          <div className="space-y-4">
            <label className="block">
              <span className="text-xs text-slate-500">Email</span>
              <input
                className="mt-2 w-full rounded-xl border border-white/[.08] bg-white/[.03] px-3.5 py-3 text-sm outline-none focus:border-indigo-400/40"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="block">
              <span className="text-xs text-slate-500">Password</span>
              <input
                type="password"
                className="mt-2 w-full rounded-xl border border-white/[.08] bg-white/[.03] px-3.5 py-3 text-sm outline-none focus:border-indigo-400/40"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </div>
          {error && <p className="text-xs text-rose-300 mt-3">{error}</p>}
          <button className="w-full mt-6 rounded-xl bg-indigo-500 hover:bg-indigo-400 py-3 text-sm font-medium">
            Sign in
          </button>
          <p className="text-center text-[11px] text-slate-700 mt-4">
            Frontend demo authentication · session stored in localStorage
          </p>
        </form>
      </div>
    </div>
  );
}
