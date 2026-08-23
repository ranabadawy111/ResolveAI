import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ChevronDown, MessageCircle, BookOpen, Mail } from "lucide-react";
import Panel from "../components/ui/Panel";
const faqs = [
  {
    q: "How is data stored?",
    a: "This portfolio demo uses localStorage, so customers, tickets, preferences and authentication survive refreshes without a backend.",
  },
  {
    q: "Is the AI connected to a real model?",
    a: "Not yet. The Copilot currently uses a deterministic frontend response layer so the experience works without API keys. It can later be swapped for OpenAI, Anthropic or your own backend.",
  },
  {
    q: "Can I reset the demo?",
    a: "Open DevTools → Application → Local Storage and remove the keys beginning with resolveai_. Refresh the page to restore the seed data.",
  },
  {
    q: "Can I use this with a real backend?",
    a: "Yes. The RTK Query layer is already separated in src/api/api.ts, making it straightforward to replace fakeBaseQuery with a real REST or GraphQL base query.",
  },
];
export default function Help() {
  const [open, setOpen] = useState(0);
  return (
    <div className="max-w-4xl mx-auto px-5 lg:px-8 py-8">
      <p className="text-xs text-indigo-300 font-mono uppercase tracking-[.16em] mb-2">
        Support
      </p>
      <h1 className="font-display text-3xl font-semibold">Help center</h1>
      <p className="text-sm text-slate-500 mt-2 mb-7">
        Everything you need to understand and demo ResolveAI.
      </p>
      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        <HelpCard
          icon={BookOpen}
          title="Guide"
          text="Explore tickets, customers and AI Copilot."
        />
        <HelpCard
          icon={MessageCircle}
          title="AI Copilot"
          text="Ask questions and generate support actions."
        />
        <HelpCard
          icon={Mail}
          title="Contact"
          text="Email support@resolveai.demo for the demo team."
        />
      </div>
      <Panel className="p-5">
        <h2 className="font-display font-semibold mb-3">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-white/[.06]">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full py-4 flex items-center justify-between text-left text-sm"
              >
                <span>{f.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-slate-600 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <p className="pb-4 pr-8 text-sm leading-6 text-slate-500">
                  {f.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
function HelpCard({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <Panel className="p-4">
      <Icon size={17} className="text-indigo-300" />
      <p className="font-display font-medium mt-3">{title}</p>
      <p className="text-xs text-slate-600 mt-1 leading-5">{text}</p>
    </Panel>
  );
}
