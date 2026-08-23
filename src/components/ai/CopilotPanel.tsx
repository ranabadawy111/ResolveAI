import { useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  WandSparkles,
  FileText,
  Smile,
  RefreshCw,
  User,
} from "lucide-react";

type Message = { role: "assistant" | "user"; text: string };
const suggestions = [
  "Summarize this ticket",
  "Draft a helpful reply",
  "Detect sentiment",
  "Suggest next action",
];

function getResponse(text: string) {
  const q = text.toLowerCase();
  if (q.includes("summar"))
    return "This ticket is about a payment failure immediately after a plan upgrade. The customer is blocked from completing the upgrade. Recommended action: verify the latest invoice state, confirm whether the payment method was declined, then send a secure retry link.";
  if (q.includes("reply") || q.includes("draft"))
    return "Hi Maya, thanks for reaching out. I checked the issue and it looks like the payment did not complete after your plan upgrade. We’re checking the latest invoice status now and will send you a secure retry link shortly. Sorry for the interruption!";
  if (q.includes("sentiment"))
    return "Sentiment: Negative. Confidence: 94%. The customer is frustrated by a blocked payment flow, but the message remains solution-oriented rather than hostile.";
  if (q.includes("next action") || q.includes("action"))
    return "Next best action: 1) inspect the latest invoice, 2) verify payment failure reason, 3) provide a secure retry link, 4) follow up if the retry fails.";
  return "I reviewed the ticket context. The strongest next step is to verify the latest invoice and payment state, then guide the customer through a secure retry. I can also draft the customer-facing response if you want.";
}

export default function CopilotPanel() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "I reviewed this ticket. The customer’s payment failed immediately after a plan upgrade. I recommend checking the latest invoice status and offering a retry link.",
    },
  ]);
  const [working, setWorking] = useState(false);

  const run = (text: string) => {
    const clean = text.trim();
    if (!clean || working) return;
    setMessages((items) => [...items, { role: "user", text: clean }]);
    setMessage("");
    setWorking(true);
    window.setTimeout(() => {
      setMessages((items) => [
        ...items,
        { role: "assistant", text: getResponse(clean) },
      ]);
      setWorking(false);
    }, 650);
  };
  const reset = () =>
    setMessages([
      {
        role: "assistant",
        text: "Context refreshed. I’m ready to analyze ticket #4821.",
      },
    ]);

  return (
    <div className="grid lg:grid-cols-[1fr_310px] gap-5">
      <div className="glass rounded-2xl overflow-hidden flex flex-col min-h-[600px]">
        <div className="px-5 py-4 border-b border-white/[.06] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400/20 to-violet-400/20 border border-indigo-300/10 flex items-center justify-center">
            <Sparkles size={17} className="text-violet-300" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-sm">
              ResolveAI Copilot
            </h3>
            <p className="text-[10px] text-emerald-300 mt-0.5">
              ● Online · ticket #4821
            </p>
          </div>
          <button
            onClick={reset}
            className="ml-auto text-slate-600 hover:text-slate-300"
            title="Reset conversation"
          >
            <RefreshCw size={15} />
          </button>
        </div>
        <div className="flex-1 p-5 space-y-4 overflow-y-auto">
          {messages.map((item, i) => (
            <div
              key={i}
              className={`flex gap-3 ${item.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`flex gap-2 max-w-xl ${item.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center ${item.role === "assistant" ? "bg-violet-400/10 text-violet-300" : "bg-indigo-400/10 text-indigo-200"}`}
                >
                  {item.role === "assistant" ? (
                    <Bot size={14} />
                  ) : (
                    <User size={14} />
                  )}
                </div>
                <div
                  className={`p-3.5 rounded-2xl text-sm leading-6 ${item.role === "assistant" ? "rounded-tl-md bg-white/[.035] border border-white/[.05] text-slate-300" : "rounded-tr-md bg-indigo-500/10 border border-indigo-400/10 text-indigo-100"}`}
                >
                  {item.text}
                </div>
              </div>
            </div>
          ))}
          {working && (
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-300 animate-pulse" />
              <span>Copilot is thinking…</span>
            </div>
          )}
        </div>
        <div className="px-5 pb-5">
          <div className="flex gap-2 mb-3 flex-wrap">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => run(s)}
                className="px-3 py-1.5 rounded-full border border-white/[.07] text-[10px] text-slate-500 hover:text-slate-200 hover:bg-white/[.04] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(message);
            }}
            className="rounded-xl border border-white/[.08] bg-white/[.025] p-2 flex items-end gap-2 focus-within:border-indigo-400/30"
          >
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={2}
              placeholder="Ask Copilot anything about this ticket..."
              className="flex-1 resize-none bg-transparent px-2 py-1 text-sm outline-none placeholder:text-slate-700"
            />
            <button
              type="submit"
              disabled={working || !message.trim()}
              className="w-9 h-9 rounded-lg bg-indigo-500 disabled:opacity-40 flex items-center justify-center text-white hover:bg-indigo-400"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
      <aside className="glass rounded-2xl p-5 h-fit">
        <p className="text-[10px] uppercase tracking-[.18em] text-slate-600 font-mono">
          Ticket context
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/[.05] flex items-center justify-center text-xs font-semibold">
            MC
          </div>
          <div>
            <p className="text-sm font-medium">Maya Chen</p>
            <p className="text-[10px] text-slate-600">maya@northstar.io</p>
          </div>
        </div>
        <div className="mt-5 space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-600">Plan</span>
            <span className="text-slate-300">Scale</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Sentiment</span>
            <span className="text-rose-300">Negative</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Category</span>
            <span className="text-slate-300">Billing</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">AI confidence</span>
            <span className="text-emerald-300">94%</span>
          </div>
        </div>
        <div className="mt-5 pt-5 border-t border-white/[.06] space-y-2">
          <button
            onClick={() => run("Generate a helpful reply")}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[.04]"
          >
            <WandSparkles size={14} /> Generate reply
          </button>
          <button
            onClick={() => run("Summarize this ticket")}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[.04]"
          >
            <FileText size={14} /> Summarize ticket
          </button>
          <button
            onClick={() => run("Detect sentiment")}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[.04]"
          >
            <Smile size={14} /> Analyze sentiment
          </button>
        </div>
      </aside>
    </div>
  );
}
