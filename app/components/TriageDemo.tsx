"use client";

import { useRef, useState } from "react";

const SAMPLES = [
  {
    label: "Double charge",
    text: "Hi, I'm Priya (priya@example.com). I was charged twice for my keyboard order this month!! Please fix this ASAP, I'm really annoyed.",
  },
  {
    label: "Late delivery",
    text: "Hello, my laptop stand still hasn't arrived and it's been over a week. My email is daniel@example.com. Where is it?",
  },
  {
    label: "Delete my account",
    text: "This is Mei, mei@example.com. Please delete my account and all my data. Thanks.",
  },
];

type Step = { name: string; input: unknown; output: unknown };
type Triage = {
  category: string;
  priority: string;
  sentiment: string;
  summary: string;
  action: string;
  reason: string;
  reply_draft: string;
};

const ACTION_LABEL: Record<string, string> = {
  auto_reply: "Auto-reply",
  escalate_billing: "Escalate to billing",
  escalate_human: "Escalate to a human",
  close: "Close",
};

const PRIORITY_STYLE: Record<string, string> = {
  low: "bg-white/10 text-white/70",
  medium: "bg-accent/20 text-accent2",
  high: "bg-amber-400/15 text-amber-300",
  urgent: "bg-rose-500/20 text-rose-300",
};

function short(v: unknown) {
  const s = JSON.stringify(v);
  return s.length > 140 ? s.slice(0, 137) + "…" : s;
}

export default function TriageDemo() {
  const [ticket, setTicket] = useState(SAMPLES[0].text);
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState<Step[]>([]);
  const [triage, setTriage] = useState<Triage | null>(null);
  const [meta, setMeta] = useState<{ model: string; ms: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const outRef = useRef<HTMLDivElement | null>(null);

  async function run() {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setRunning(true);
    setSteps([]);
    setTriage(null);
    setMeta(null);
    setError(null);
    // On phones the trace sits below the form: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      outRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    try {
      const res = await fetch("/api/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticket }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const e = JSON.parse(line);
          if (e.type === "tool") setSteps((s) => [...s, { name: e.name, input: e.input, output: e.output }]);
          else if (e.type === "result") {
            setTriage(e.triage);
            setMeta({ model: e.model, ms: e.ms });
          } else if (e.type === "error") setError(e.message);
        }
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") setError((err as Error).message);
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Input */}
      <div className="rounded-3xl p-6 glass sm:p-7">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">Customer ticket</p>
          <span className="text-xs text-white/35">{ticket.length}/1200</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setTicket(s.text)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                ticket === s.text ? "border-accent bg-accent/20 text-white" : "border-white/15 text-white/60 hover:bg-white/5"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <textarea
          value={ticket}
          onChange={(e) => setTicket(e.target.value.slice(0, 1200))}
          rows={6}
          aria-label="Customer ticket"
          className="mt-4 w-full resize-none rounded-2xl border border-white/10 bg-black/30 p-4 text-sm leading-relaxed text-white/85 outline-none focus:border-accent/60"
        />
        <button
          type="button"
          onClick={run}
          disabled={running || !ticket.trim()}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition hover:brightness-110 disabled:opacity-50"
        >
          {running ? (
            <>
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" /> Agent working…
            </>
          ) : (
            <>Run the agent →</>
          )}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-white/40">
          Runs live on the Claude API against a fictional store&apos;s data. Don&apos;t enter real personal information.
        </p>
      </div>

      {/* Output */}
      <div ref={outRef} className="flex min-h-[12rem] scroll-mt-24 flex-col rounded-3xl p-6 glass sm:min-h-[26rem] sm:p-7">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">Agent trace</p>

        {!running && !steps.length && !triage && !error && (
          <p className="m-auto max-w-xs text-center text-sm text-white/40">
            Pick a sample ticket or write your own, then run the agent to watch it look things up and decide.
          </p>
        )}

        <ol className="mt-4 space-y-2 font-mono text-[12px]">
          {steps.map((s, i) => (
            <li key={i} className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="text-accent2">
                → {s.name}
                <span className="text-white/45">({short(s.input)})</span>
              </p>
              <p className="mt-1 break-all text-white/45">✓ {short(s.output)}</p>
            </li>
          ))}
          {running && <li className="cursor text-white/40">thinking</li>}
        </ol>

        {error && <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p>}

        {triage && (
          <div className="mt-4 rounded-2xl border border-accent/40 bg-accent/10 p-5">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-white/10 px-2.5 py-1 capitalize">{triage.category}</span>
              <span className={`rounded-full px-2.5 py-1 capitalize ${PRIORITY_STYLE[triage.priority] ?? "bg-white/10"}`}>
                {triage.priority} priority
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 capitalize">{triage.sentiment}</span>
              <span className="rounded-full bg-white px-2.5 py-1 font-medium text-black">
                {ACTION_LABEL[triage.action] ?? triage.action}
              </span>
            </div>
            <p className="mt-4 text-sm font-medium">{triage.summary}</p>
            <p className="mt-1 text-xs text-white/55">{triage.reason}</p>
            <div className="mt-4 rounded-xl bg-black/30 p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">Draft reply</p>
              <p className="mt-2 text-sm leading-relaxed text-white/85 whitespace-pre-line">{triage.reply_draft}</p>
            </div>
            {meta && (
              <p className="mt-3 font-mono text-[11px] text-white/35">
                {meta.model} · {steps.length} tool calls · {(meta.ms / 1000).toFixed(1)}s
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
