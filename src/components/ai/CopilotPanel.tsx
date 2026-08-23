import { useEffect, useMemo, useState } from "react";
import {
  Bot,
  Sparkles,
  Send,
  WandSparkles,
  FileText,
  Smile,
  RefreshCw,
  User,
  ShieldCheck,
  Loader2,
} from "lucide-react";

import { useGetTicketQuery } from "../../api/api";

type Message = {
  role: "assistant" | "user";
  text: string;
};

type CopilotPanelProps = {
  ticketId?: string | null;
  customer?: string | null;
  subject?: string | null;
};

const suggestions = [
  "Summarize this ticket",
  "Draft a helpful reply",
  "Detect sentiment",
  "Suggest next action",
];

function getResponse(
  text: string,
  ticket: {
    id: string;
    customer: string;
    subject: string;
    category: string;
    sentiment: string;
    priority: string;
    status: string;
    channel: string;
  }
) {
  const q = text.toLowerCase();

  if (q.includes("summar")) {
    return `Ticket #${ticket.id} is from ${ticket.customer} regarding "${ticket.subject}". The ticket is currently ${ticket.status}, categorized as ${ticket.category}, with ${ticket.sentiment.toLowerCase()} sentiment and ${ticket.priority.toLowerCase()} priority.

Recommended action: review the customer's issue, verify the relevant account or transaction state, and provide the clearest next step based on the current ticket context.`;
  }

  if (q.includes("reply") || q.includes("draft")) {
    return `Hi ${ticket.customer}, thanks for reaching out about "${ticket.subject}". We’ve reviewed your request and are looking into the issue now. We’ll follow up with the next steps as soon as possible.

Sorry for the inconvenience, and thank you for your patience.`;
  }

  if (q.includes("sentiment")) {
    const sentiment = ticket.sentiment || "Unknown";

    return `Sentiment: ${sentiment}. The sentiment is based on the current ticket data for ${ticket.customer}.`;
  }

  if (q.includes("next action") || q.includes("action")) {
    return `Next best action for ticket #${ticket.id}:

1. Review the current ${ticket.category.toLowerCase()} issue.
2. Check the latest available customer/account information.
3. Address the customer's request directly.
4. Follow up with ${ticket.customer} if additional information or action is required.`;
  }

  return `I reviewed ticket #${ticket.id} for ${ticket.customer}. The ticket is about "${ticket.subject}" and is currently ${ticket.status}.

The strongest next step is to review the ${ticket.category.toLowerCase()} issue and provide the customer with a clear resolution or next action.`;
}

export default function CopilotPanel({
  ticketId,
  customer,
  subject,
}: CopilotPanelProps) {
  const {
    data: ticket,
    isLoading,
    isError,
  } = useGetTicketQuery(ticketId ?? "", {
    skip: !ticketId,
  });

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [working, setWorking] = useState(false);

  /**
   * Build the initial Copilot message from the actual ticket.
   * No hard-coded customer, subject or ticket ID.
   */
  useEffect(() => {
    if (!ticket) return;

    setMessages([
      {
        role: "assistant",
        text: `I reviewed ticket #${ticket.id} for ${ticket.customer}. The ticket is about "${ticket.subject}". It is currently ${ticket.status} with ${ticket.sentiment.toLowerCase()} sentiment. I’m ready to help summarize, draft a reply, analyze sentiment, or suggest the next action.`,
      },
    ]);
  }, [ticket]);

  /**
   * Fallback data from URL props.
   * The real ticket returned from RTK Query always takes priority.
   */
  const ticketContext = useMemo(() => {
    if (ticket) {
      return {
        id: ticket.id,
        customer: ticket.customer,
        subject: ticket.subject,
        category: ticket.category,
        sentiment: ticket.sentiment,
        priority: ticket.priority,
        status: ticket.status,
        channel: ticket.channel,
      };
    }

    return {
      id: ticketId ?? "",
      customer: customer ?? "Customer",
      subject: subject ?? "Support request",
      category: "Support",
      sentiment: "Unknown",
      priority: "Normal",
      status: "Open",
      channel: "Unknown",
    };
  }, [ticket, ticketId, customer, subject]);

  const run = (text: string) => {
    const clean = text.trim();

    if (!clean || working || !ticketContext.id) return;

    setMessages((items) => [
      ...items,
      {
        role: "user",
        text: clean,
      },
    ]);

    setMessage("");
    setWorking(true);

    window.setTimeout(() => {
      setMessages((items) => [
        ...items,
        {
          role: "assistant",
          text: getResponse(clean, ticketContext),
        },
      ]);

      setWorking(false);
    }, 650);
  };

  const reset = () => {
    if (!ticketContext.id) return;

    setMessages([
      {
        role: "assistant",
        text: `Context refreshed for ticket #${ticketContext.id}. I’m ready to analyze ${ticketContext.customer}'s ticket.`,
      },
    ]);

    setMessage("");
  };

  if (isLoading) {
    return (
      <div className="h-full min-h-[500px] flex items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 size={16} className="animate-spin" />
          Loading ticket context…
        </div>
      </div>
    );
  }

  if (isError || !ticket) {
    return (
      <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center px-6">
        <div className="w-12 h-12 rounded-xl bg-red-400/10 text-red-300 flex items-center justify-center mb-4">
          <Bot size={22} />
        </div>

        <p className="text-sm font-medium text-slate-300">
          Unable to load ticket context
        </p>

        <p className="text-xs text-slate-600 mt-2 max-w-xs">
          The AI Copilot could not find the ticket associated with this page.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col min-h-0">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/[.06]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-400/10 text-violet-300 flex items-center justify-center">
              <Sparkles size={18} />
            </div>

            <div>
              <p className="font-display font-semibold text-sm">
                ResolveAI Copilot
              </p>

              <p className="text-[10px] text-emerald-400 mt-0.5">
                ● Online · ticket #{ticket.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={reset}
            disabled={working}
            title="Refresh context"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-300 hover:bg-white/[.04] transition-colors disabled:opacity-40"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Ticket identity */}
      <div className="px-5 py-4 border-b border-white/[.06] bg-white/[.012]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-400/10 text-indigo-200 flex items-center justify-center text-xs font-semibold">
            {ticket.initials}
          </div>

          <div className="min-w-0">
            <p className="text-sm text-slate-200 truncate">
              {ticket.customer}
            </p>

            <p className="text-[10px] text-slate-600 truncate mt-0.5">
              #{ticket.id} · {ticket.subject}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto px-5 py-5 space-y-4">
        {messages.map((item, i) => (
          <div
            key={i}
            className={`flex gap-3 ${
              item.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`flex gap-2 max-w-xl ${
                item.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center ${
                  item.role === "assistant"
                    ? "bg-violet-400/10 text-violet-300"
                    : "bg-indigo-400/10 text-indigo-200"
                }`}
              >
                {item.role === "assistant" ? (
                  <Bot size={14} />
                ) : (
                  <User size={14} />
                )}
              </div>

              <div
                className={`p-3.5 rounded-2xl text-sm leading-6 ${
                  item.role === "assistant"
                    ? "rounded-tl-md bg-white/[.035] border border-white/[.05] text-slate-300"
                    : "rounded-tr-md bg-indigo-500/10 border border-indigo-400/10 text-indigo-100"
                }`}
              >
                {item.text}
              </div>
            </div>
          </div>
        ))}

        {working && (
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <div className="w-7 h-7 rounded-lg bg-violet-400/10 text-violet-300 flex items-center justify-center">
              <Bot size={14} />
            </div>

            <div className="flex items-center gap-2">
              <span>Copilot is thinking</span>

              <span className="flex gap-1">
                <span className="w-1 h-1 rounded-full bg-slate-600 animate-bounce" />
                <span className="w-1 h-1 rounded-full bg-slate-600 animate-bounce [animation-delay:120ms]" />
                <span className="w-1 h-1 rounded-full bg-slate-600 animate-bounce [animation-delay:240ms]" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="px-5 pb-3">
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => run(s)}
              disabled={working}
              className="px-3 py-1.5 rounded-full border border-white/[.07] text-[10px] text-slate-500 hover:text-slate-200 hover:bg-white/[.04] transition-colors disabled:opacity-40"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="px-5 pb-5">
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
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                run(message);
              }
            }}
            rows={2}
            placeholder="Ask Copilot anything about this ticket..."
            className="flex-1 resize-none bg-transparent px-2 py-1 text-sm outline-none placeholder:text-slate-700 text-slate-300"
          />

          <button
            type="submit"
            disabled={working || !message.trim()}
            className="w-9 h-9 rounded-lg bg-indigo-500 disabled:opacity-40 flex items-center justify-center text-white hover:bg-indigo-400 transition-colors"
          >
            <Send size={15} />
          </button>
        </form>
      </div>

      {/* Ticket context */}
      <div className="px-5 py-5 border-t border-white/[.06]">
        <div className="flex items-center justify-between mb-4">
          <p className="text-[10px] uppercase tracking-[.18em] text-slate-600 font-mono">
            Ticket context
          </p>

          <ShieldCheck size={14} className="text-emerald-400/70" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-400/10 text-indigo-200 flex items-center justify-center text-xs font-semibold">
              {ticket.initials}
            </div>

            <div className="min-w-0">
              <p className="text-sm text-slate-300 truncate">
                {ticket.customer}
              </p>

              <p className="text-[10px] text-slate-600 truncate">
                {ticket.subject}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-white/[.025] border border-white/[.05]">
              <p className="text-[9px] uppercase tracking-wider text-slate-700">
                Status
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {ticket.status}
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[.025] border border-white/[.05]">
              <p className="text-[9px] uppercase tracking-wider text-slate-700">
                Priority
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {ticket.priority}
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[.025] border border-white/[.05]">
              <p className="text-[9px] uppercase tracking-wider text-slate-700">
                Sentiment
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {ticket.sentiment}
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-white/[.025] border border-white/[.05]">
              <p className="text-[9px] uppercase tracking-wider text-slate-700">
                Category
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {ticket.category}
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-violet-400/[.035] border border-violet-400/10">
            <div className="flex gap-2">
              <Sparkles
                size={14}
                className="text-violet-300 mt-0.5 shrink-0"
              />

              <div>
                <p className="text-[11px] font-medium text-violet-200">
                  AI context
                </p>

                <p className="text-[10px] text-slate-600 mt-1 leading-relaxed">
                  Copilot is using the data from ticket #{ticket.id}.
                  No demo ticket data is being used.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="mt-4 space-y-1">
          <button
            type="button"
            onClick={() => run("Generate a helpful reply")}
            disabled={working}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[.04] transition-colors disabled:opacity-40"
          >
            <WandSparkles size={14} />
            Generate reply
          </button>

          <button
            type="button"
            onClick={() => run("Summarize this ticket")}
            disabled={working}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[.04] transition-colors disabled:opacity-40"
          >
            <FileText size={14} />
            Summarize ticket
          </button>

          <button
            type="button"
            onClick={() => run("Detect sentiment")}
            disabled={working}
            className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[.04] transition-colors disabled:opacity-40"
          >
            <Smile size={14} />
            Analyze sentiment
          </button>
        </div>
      </div>
    </div>
  );
}