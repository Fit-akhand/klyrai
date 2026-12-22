import { BRAND } from "./brand";
import ParticleField from "./components/ParticleField";
import SmoothScroll from "./components/SmoothScroll";
import TriageDemo from "./components/TriageDemo";
import Header from "./components/Header";
import Effects from "./components/Effects";

const MAILTO = `mailto:${BRAND.email}?subject=Project%20enquiry`;

const nav = [
  { href: "#services", label: "Services" },
  { href: "#demo", label: "Live demo" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#engage", label: "Engagements" },
  { href: "#faq", label: "FAQ" },
];

const stats = [
  { v: "1–2 wk", l: "to a working prototype" },
  { v: "100%", l: "code ownership" },
  { v: "24/7", l: "agents that never sleep" },
];

const stack = ["Claude API", "Claude Code", "Next.js", "TypeScript", "Python", "Three.js", "Vercel"];

const services = [
  {
    n: "01",
    title: "AI agents & assistants",
    body: "Support, research and internal-ops agents that use tools, look things up, and hand off to a human when they should.",
    points: ["Tool use & retrieval", "Guardrails & evals", "Human handoff"],
  },
  {
    n: "02",
    title: "Claude API integrations",
    body: "Add summarisation, extraction, classification and chat to the product you already have, without a rewrite.",
    points: ["Structured outputs", "Prompt caching", "Cost controls"],
  },
  {
    n: "03",
    title: "Web apps & SaaS MVPs",
    body: "Full-stack Next.js products, from idea to a deployed first version with auth, payments and a dashboard.",
    points: ["Auth & billing", "Dashboards", "Production deploys"],
  },
  {
    n: "04",
    title: "Workflow automation",
    body: "Replace repetitive manual work with reliable pipelines across your inbox, docs, sheets and CRM.",
    points: ["Doc & email pipelines", "Scheduled jobs", "Reporting"],
  },
];

const examples = [
  {
    tag: "Support",
    title: "Inbox triage agent",
    body: "Reads tickets, tags and prioritises them, drafts replies from your help docs and escalates anything sensitive.",
  },
  {
    tag: "Operations",
    title: "Document extraction pipeline",
    body: "Turns invoices, contracts or forms into clean structured data, with a human review queue.",
  },
  {
    tag: "Knowledge",
    title: "Internal knowledge assistant",
    body: "Answers team questions from your docs, wikis and past tickets, with links back to the source.",
  },
];

const steps = [
  { n: "01", title: "Discover", body: "A short call to pin down the problem, the users and what 'done' means." },
  { n: "02", title: "Prototype", body: "A working demo within days, so you react to something real." },
  { n: "03", title: "Build", body: "Weekly shipped increments. Claude Code speeds up delivery; every change is human-reviewed." },
  { n: "04", title: "Launch & support", body: "Deployment, monitoring and a handover your team can maintain." },
];

const engagements = [
  {
    name: "AI Sprint",
    time: "1–2 weeks",
    body: "Validate one AI idea fast: a working prototype on your data and a clear build plan.",
    items: ["Discovery call", "Working prototype", "Feasibility & cost notes"],
    featured: false,
  },
  {
    name: "MVP Build",
    time: "4–8 weeks",
    body: "Take a product from zero to a launched first version your users can sign up for.",
    items: ["Fixed scope & price", "Weekly demos", "Deployment & handover"],
    featured: true,
  },
  {
    name: "Retainer",
    time: "Monthly",
    body: "Ongoing development for teams that need an AI engineer without a full-time hire.",
    items: ["Reserved monthly hours", "Priority turnaround", "Cancel any month"],
    featured: false,
  },
];

const faqs = [
  {
    q: "Which AI models do you build with?",
    a: "Mainly Anthropic's Claude models via the Claude API, chosen per task for quality, speed and cost. If your project needs something else, we'll say so.",
  },
  {
    q: "Is my data safe?",
    a: "We build on your own accounts and infrastructure where possible, keep secrets out of code, and only send a model the data a feature actually needs.",
  },
  {
    q: "How is pricing structured?",
    a: "Sprints and MVPs are fixed-scope and fixed-price, agreed before work starts. Retainers are a flat monthly fee. Send a short brief for a quote.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work remotely with clients worldwide and keep a few hours of overlap with your time zone.",
  },
  {
    q: "What happens after launch?",
    a: "You get the code, docs and a walkthrough. Many clients continue on a small retainer for improvements, but it's optional.",
  },
];

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-accent2" aria-hidden>
      <path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent2">{children}</p>;
}

function AgentConsole() {
  const lines: { t: string; c: string }[] = [
    { t: '→ new ticket #4821 · "Refund for double charge"', c: "text-white/80" },
    { t: "  tool: lookup_customer(email)     ✓ found", c: "text-white/50" },
    { t: "  tool: get_payments(last_30d)     ✓ 2 charges", c: "text-white/50" },
    { t: "  policy: duplicate → refundable", c: "text-accent2" },
    { t: "  draft reply ready · needs approval", c: "text-white/80" },
    { t: "✓ routed to billing · 6.2s", c: "text-accent2" },
  ];
  return (
    <div data-inview className="ring-gradient min-w-0 rounded-2xl shadow-[0_30px_80px_-30px] shadow-accent/40">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-white/40">support-agent · demo</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-300/80">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
          live
        </span>
      </div>
      <div className="space-y-2 overflow-x-auto p-5 font-mono text-[11px] leading-relaxed sm:text-[12.5px]">
        {lines.map((l, i) => (
          <p key={i} className={`type-line whitespace-pre ${l.c}`} style={{ animationDelay: `${i * 0.38}s` }}>
            {l.t}
          </p>
        ))}
        <p className="type-line cursor text-white/40" style={{ animationDelay: `${lines.length * 0.38}s` }}>
          {"$ awaiting next ticket"}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const headline = ["Building", "AI", "products", "that", "actually", "ship."];
  const italic = new Set([1, 2]);

  return (
    <>
      <SmoothScroll />
      <Effects />
      <ParticleField />
      <div className="scroll-progress" aria-hidden />

      <Header links={nav} name={BRAND.name} mailto={MAILTO} />


      <main className="relative z-10 flex-1">
        {/* HERO — sphere, centred */}
        <section id="top" data-scene="sphere" data-side="center" className="relative flex min-h-svh flex-col overflow-hidden">
          <div className="beam" aria-hidden />
          <div className="vignette pointer-events-none absolute inset-0" aria-hidden />
          <p
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[18%] select-none text-center text-[24vw] font-bold leading-none tracking-tighter text-white/[0.035] uppercase"
          >
            {BRAND.name}
          </p>

          <div className="hero-parallax relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-28">
            <h1 className="mx-auto max-w-4xl text-center text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
              {headline.map((w, i) => (
                <span key={i}>
                  <span className="inline-block overflow-hidden pb-2 align-bottom">
                    <span
                      className={`rise ${italic.has(i) ? "shimmer-text bg-gradient-to-r from-accent2 via-white to-accent2 bg-clip-text pr-2 font-semibold italic text-transparent" : ""}`}
                      style={{ animationDelay: `${0.25 + i * 0.09}s` }}
                    >
                      {w}
                    </span>
                  </span>{" "}
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-parallax relative mx-auto grid w-full max-w-6xl gap-8 px-6 pb-10 sm:grid-cols-2 sm:items-end">
            <div className="rise" style={{ animationDelay: "0.9s" }}>
              <p className="max-w-sm text-sm leading-relaxed text-white/60">
                {BRAND.full} is an AI software studio. We build Claude-powered agents, automations and web apps for
                startups and small businesses.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href={MAILTO} className="btn btn-accent px-5 py-2.5">
                  Start a project <span className="arrow">→</span>
                </a>
                <a href="#demo" className="btn btn-ghost px-5 py-2.5 text-white/80">
                  Try the live demo
                </a>
              </div>
            </div>
            <div className="rise !block sm:justify-self-end" style={{ animationDelay: "1.05s" }}>
              <dl className="grid grid-cols-3 gap-4 sm:flex sm:gap-8">
                {stats.map((s) => (
                  <div key={s.l}>
                    <dt className="text-xl font-semibold sm:text-2xl">{s.v}</dt>
                    <dd className="mt-1 max-w-[7rem] text-xs leading-snug text-white/50">{s.l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="relative border-t border-white/5">
            <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-5 text-sm text-white/40">
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.25em] text-white/30">Built with</span>
              <div className="marquee min-w-0 flex-1 overflow-hidden">
                <div className="marquee-track">
                  {[0, 1].map((copy) => (
                    <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                      {stack.map((s) => (
                        <span key={s} className="flex items-center gap-8 pr-8 transition-colors hover:text-white/80">
                          {s}
                          <span className="h-1 w-1 rounded-full bg-white/20" />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <a
            href="#services"
            aria-label="Scroll to services"
            className="absolute bottom-24 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/15 pt-2 transition-colors hover:border-white/40 sm:flex"
          >
            <span className="scroll-cue h-2 w-0.5 rounded-full bg-white/60" />
          </a>
        </section>

        {/* SERVICES — cube on the left, stacked sticky cards on the right */}
        <section id="services" data-scene="cube" data-side="left" className="relative">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-32 md:grid-cols-2">
            <div className="md:sticky md:top-0 md:flex md:h-svh md:items-end md:pb-24">
              <div className="reveal">
                <Kicker>Our services</Kicker>
                <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
                  What we <span className="italic text-accent2">build</span>
                </h2>
                <p className="mt-3 max-w-sm text-white/55">A few things done properly, rather than everything under the sun.</p>
              </div>
            </div>
            <div className="space-y-[12vh] md:pt-[20vh]">
              {services.map((s, i) => (
                <article
                  key={s.n}
                  className={`sticky rounded-3xl p-8 shadow-2xl shadow-black/40 ${i === 0 ? "bg-gradient-to-br from-accent to-[#4b3fd1]" : "border border-white/10 bg-[#0d0b22]"}`}
                  style={{ top: `calc(18vh + ${i * 22}px)` }}
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-2xl font-medium">{s.title}</h3>
                    <span className="font-mono text-sm text-white/50">{s.n}</span>
                  </div>
                  <p className={`mt-4 leading-relaxed ${i === 0 ? "text-white/85" : "text-white/60"}`}>{s.body}</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="chip rounded-full border border-white/20 px-3 py-1 text-xs text-white/75">
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORK — knot on the right, content on the left */}
        {/* LIVE DEMO — a real Claude-powered agent */}
        <section id="demo" className="relative">
          <div className="mx-auto max-w-6xl px-6 py-32">
            <div className="reveal mx-auto max-w-2xl text-center">
              <Kicker>Live demo</Kicker>
              <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
                Watch an agent <span className="italic text-accent2">triage a ticket</span>
              </h2>
              <p className="mt-3 text-white/55">
                A real support agent on the Claude API. It looks up the customer, checks their orders and the store
                policy, then decides what to do and drafts a reply.
              </p>
            </div>
            <div className="mt-14">
              <TriageDemo />
            </div>
          </div>
        </section>

        <section id="work" data-scene="knot" data-side="right" className="relative">
          <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-10 px-6 py-32 md:grid-cols-2">
            <div className="min-w-0 space-y-5">
              <div className="reveal">
                <Kicker>Example builds</Kicker>
                <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
                  The kind of thing <span className="italic text-accent2">we ship</span>
                </h2>
                <p className="mt-3 text-white/55">Typical projects, to show the scope. Ask for a live demo on your own data.</p>
              </div>
              <div className="reveal">
                <AgentConsole />
              </div>
              {examples.map((e) => (
                <div key={e.title} className="reveal spot rounded-2xl p-6 glass">
                  <span className="rounded-full bg-accent/20 px-3 py-1 font-mono text-[11px] text-accent2">{e.tag}</span>
                  <h3 className="mt-4 text-lg font-medium">{e.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/55">{e.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS — helix on the left, steps on the right */}
        <section id="process" data-scene="helix" data-side="left" className="relative">
          <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-10 px-6 py-32 md:grid-cols-2">
            <div className="hidden md:block" />
            <div>
              <div className="reveal">
                <Kicker>Process</Kicker>
                <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
                  How we <span className="italic text-accent2">work</span>
                </h2>
              </div>
              <ol className="mt-12 space-y-10">
                {steps.map((s) => (
                  <li key={s.n} className="reveal group grid grid-cols-[4rem_1fr] gap-4 border-t border-white/10 pt-6 transition-colors duration-500 hover:border-accent2/40">
                    <span className="text-3xl font-light text-white/25 transition-colors duration-500 group-hover:text-accent2">{s.n}</span>
                    <div>
                      <h3 className="text-xl font-medium">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/55">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ENGAGEMENTS */}
        <section id="engage" className="relative">
          <div className="mx-auto max-w-6xl px-6 py-32">
            <div className="reveal mx-auto max-w-2xl text-center">
              <Kicker>Engagements</Kicker>
              <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
                Simple ways to <span className="italic text-accent2">work together</span>
              </h2>
              <p className="mt-3 text-white/55">Clear scope, clear price, agreed before any work starts.</p>
            </div>
            <div className="mt-16 grid gap-4 lg:grid-cols-3">
              {engagements.map((e) => (
                <div key={e.name} className={`reveal spot relative flex flex-col rounded-3xl p-8 ${e.featured ? "ring-gradient" : "glass"}`}>
                  {e.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-medium">Recommended</span>
                  )}
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-2xl font-medium">{e.name}</h3>
                    <span className="font-mono text-xs text-white/45">{e.time}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{e.body}</p>
                  <ul className="mb-8 mt-6 space-y-3 text-sm text-white/80">
                    {e.items.map((i) => (
                      <li key={i} className="flex gap-2">
                        <Check />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:${BRAND.email}?subject=${encodeURIComponent(e.name + " enquiry")}`}
                    className={`btn mt-auto px-5 py-2.5 ${e.featured ? "btn-light" : "btn-ghost"}`}
                  >
                    Get a quote <span className="arrow">→</span>
                  </a>
                </div>
              ))}
            </div>

            <div className="reveal mx-auto mt-24 grid max-w-4xl gap-10 rounded-3xl p-8 glass sm:p-12 md:grid-cols-[1fr_1.2fr]">
              <div>
                <Kicker>About</Kicker>
                <h2 className="mt-3 text-3xl font-medium tracking-tight">A small studio, by design</h2>
              </div>
              <p className="leading-relaxed text-white/60">
                {BRAND.full} is founded by {BRAND.founder}, a computer science student and developer based in{" "}
                {BRAND.location}. We work with clients worldwide and build with Claude every day, both inside the products
                we ship and to ship them faster. You talk directly to the person building your product, and you own the
                code from day one.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="relative">
          <div className="mx-auto max-w-3xl px-6 py-24">
            <div className="reveal text-center">
              <Kicker>FAQ</Kicker>
              <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
                Questions, <span className="italic text-accent2">answered</span>
              </h2>
            </div>
            <div className="mt-12 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="faq reveal rounded-2xl glass">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-6 py-5 font-medium transition-colors hover:text-white">
                    {f.q}
                    <span className="chev grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-lg leading-none text-white/60">
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA — galaxy, centred */}
        <section data-scene="galaxy" data-side="center" className="relative flex min-h-svh items-center justify-center overflow-hidden">
          <div className="vignette pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative px-6 text-center">
            <Kicker>Next step</Kicker>
            <h2 className="mt-4 text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
              Let&apos;s build
              <br />
              <span className="shimmer-text bg-gradient-to-r from-accent2 via-white to-accent2 bg-clip-text pr-2 font-semibold italic text-transparent">
                what&apos;s next.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-white/60">
              Send a few lines about the problem. You&apos;ll get a reply within one working day.
            </p>
            <a href={MAILTO} className="btn btn-light mt-10 px-7 py-3.5">
              {BRAND.email} <span className="arrow">→</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-white/40 sm:flex-row">
          <p>
            © 2026 {BRAND.full}. {BRAND.location}.
          </p>
          <div className="flex gap-6">
            {nav.slice(0, 3).map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-white">
                {n.label}
              </a>
            ))}
            <a href={`mailto:${BRAND.email}`} className="transition-colors hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
