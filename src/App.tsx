import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Cpu,
  Database,
  Filter,
  FlaskConical,
  Gauge,
  Globe2,
  Inbox,
  Layers,
  LineChart,
  Lock,
  Mail,
  MessageSquare,
  MessagesSquare,
  Settings2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";

/* ----------------------------------------------------------------------------
   Autodesk Messaging Surfaces Console — internal prototype v0.5 (light)
   Built by Rahul B as a working artifact for the Principal PM, Messaging
   Surfaces & Enablement application (req. 26WD95510).
   All data is synthetic; assumptions tagged [est.].
---------------------------------------------------------------------------- */

type Status = "live" | "beta" | "missing" | "incident";

const PRODUCTS = [
  "Fusion 360",
  "AutoCAD",
  "Revit",
  "Maya",
  "Construction Cloud",
  "Forma",
] as const;

const CHANNELS = [
  { key: "email",   label: "Email",              icon: Mail },
  { key: "banner",  label: "In-product banner",  icon: Layers },
  { key: "modal",   label: "In-product modal",   icon: MessageSquare },
  { key: "push",    label: "Mobile push",        icon: Bell },
  { key: "webpush", label: "Web push",           icon: Smartphone },
  { key: "digest",  label: "Lifecycle digest",   icon: Inbox },
] as const;

type ChannelKey = typeof CHANNELS[number]["key"];

const matrix: Record<ChannelKey, Record<string, Status>> = {
  email:   { "Fusion 360": "live", "AutoCAD": "live",     "Revit": "live",     "Maya": "live",    "Construction Cloud": "live",     "Forma": "beta" },
  banner:  { "Fusion 360": "live", "AutoCAD": "live",     "Revit": "beta",     "Maya": "live",    "Construction Cloud": "live",     "Forma": "missing" },
  modal:   { "Fusion 360": "live", "AutoCAD": "beta",     "Revit": "live",     "Maya": "missing", "Construction Cloud": "live",     "Forma": "missing" },
  push:    { "Fusion 360": "live", "AutoCAD": "missing",  "Revit": "missing",  "Maya": "missing", "Construction Cloud": "incident", "Forma": "missing" },
  webpush: { "Fusion 360": "beta", "AutoCAD": "live",     "Revit": "beta",     "Maya": "beta",    "Construction Cloud": "live",     "Forma": "beta" },
  digest:  { "Fusion 360": "live", "AutoCAD": "live",     "Revit": "live",     "Maya": "beta",    "Construction Cloud": "live",     "Forma": "missing" },
};

const cellMeta: Record<string, { vol: string; openOrCtr: string; optOut: string; locales: number; note?: string }> = {
  "email|Fusion 360":              { vol: "1.4M / wk",  openOrCtr: "32.4% open",  optOut: "0.41%", locales: 11 },
  "email|AutoCAD":                 { vol: "2.1M / wk",  openOrCtr: "29.8% open",  optOut: "0.36%", locales: 14 },
  "email|Revit":                   { vol: "640K / wk",  openOrCtr: "31.1% open",  optOut: "0.29%", locales: 9 },
  "banner|Construction Cloud":     { vol: "320K imp/d", openOrCtr: "4.8% CTR",    optOut: "—",     locales: 6 },
  "push|Construction Cloud":       { vol: "—",          openOrCtr: "—",           optOut: "—",     locales: 0, note: "Incident — APNs cert rotation pending. ETA 48h." },
  "push|Fusion 360":               { vol: "180K / wk",  openOrCtr: "12.3% CTR",   optOut: "1.1%",  locales: 5 },
  "modal|Maya":                    { vol: "—",          openOrCtr: "—",           optOut: "—",     locales: 0, note: "Surface not built. RICE 38 — Q3 candidate." },
  "digest|Maya":                   { vol: "44K / wk",   openOrCtr: "21.7% open",  optOut: "0.62%", locales: 4 },
};

const attention = [
  {
    tone: "opportunity" as const,
    icon: Sparkles,
    title: "Hindi push not enabled — Construction Cloud APAC",
    body: "~280K eligible users [est. from license + region telemetry] receive zero re-engagement messaging in their preferred locale. Translation pipeline supports hi-IN; surface is the gap.",
    impact: "APAC seat retention exposure · sized in week 1",
    cta: "Open enablement plan",
  },
  {
    tone: "incident" as const,
    icon: AlertTriangle,
    title: "Frequency cap breach — Maya trial cohort",
    body: "Last 7d, trial users averaged 3.2 messages/week against the 2.0 cap. Two campaigns are bypassing the orchestrator's cap check. Delivery throttle applied.",
    impact: "Trust risk · escalated to platform team",
    cta: "View root-cause thread",
  },
  {
    tone: "risk" as const,
    icon: ShieldCheck,
    title: "GDPR consent gap — Revit EMEA",
    body: "4.1% of EMEA Revit users have stale or absent marketing consent records. Delivery is consent-blocked (correct behaviour) but author dashboards still show them as addressable.",
    impact: "Author misled · false-positive audience size",
    cta: "Patch in audience service",
  },
  {
    tone: "adoption" as const,
    icon: Cpu,
    title: "AI-assisted draft adoption at 18% (target 60%)",
    body: "Authors in NAMER are using the Compose-with-AI panel; APAC and EMEA authoring teams are not. Discovery suggests the prompt presets aren't tuned for non-marketing personas (CSM, Support).",
    impact: "Manual authoring time +6h / author / wk",
    cta: "Open enablement RFC",
  },
];

const campaign = {
  name: "Fusion 360 — Q2 AI Copilot GA Announcement",
  owner: "Lifecycle Marketing team",
  audience: "1.84M eligible · 36 locales",
  status: "Partially live",
  fanout: [
    { ch: "Email",          state: "live",      detail: "Sent T+0 · 91.2% delivered" },
    { ch: "In-product banner", state: "live",   detail: "Live in 14 locales · CTR 5.7%" },
    { ch: "In-product modal",  state: "qa",     detail: "Blocked — brand-voice review pending" },
    { ch: "Mobile push",       state: "blocked",detail: "Consent gate — APAC re-collection in flight" },
    { ch: "Lifecycle digest",  state: "scheduled", detail: "T+5d · personalization slot reserved" },
  ],
  deps: [
    { name: "Personalization service",  ok: true,  note: "v3.2 · 4 tokens resolved" },
    { name: "Experimentation engine",   ok: true,  note: "Holdout 5% · 80/20 split" },
    { name: "Preference center",        ok: true,  note: "Topic = product-news" },
    { name: "Analytics (Adobe → Snowflake)", ok: true, note: "Lag 6m" },
    { name: "Translation pipeline",     ok: false, note: "3/6 locales pending review" },
  ],
};

const voc = {
  themes: [
    { label: "Notification fatigue",    count: 47, delta: "+12 wk/wk" },
    { label: "Feature confusion (AI)",  count: 31, delta: "+9 wk/wk" },
    { label: "Pricing & seat math",     count: 22, delta: "+3 wk/wk" },
    { label: "Onboarding clarity",      count: 14, delta: "−2 wk/wk" },
  ],
  signals: [
    {
      kind: "NPS verbatim",
      product: "Fusion 360",
      text: "Love the new AI features but I got the same announcement four times across email, banner and a popup. Felt spammy.",
      tag: "Notification fatigue",
    },
    {
      kind: "In-product feedback",
      product: "Construction Cloud",
      text: "I'm a project admin in Pune — none of the alerts come in Hindi. My field team can't action them.",
      tag: "Locale gap · APAC",
    },
    {
      kind: "Support ticket cluster",
      product: "Maya",
      text: "12 tickets this week: \"how do I turn off all marketing emails but keep license expiry alerts?\"",
      tag: "Preference granularity",
    },
  ],
};

const platformRails = [
  { label: "Governance",         icon: ShieldCheck, value: "97.4% policy-compliant" },
  { label: "Personalization",    icon: Sparkles,    value: "4 tokens · 6 audiences" },
  { label: "Experimentation",    icon: FlaskConical, value: "11 active tests" },
  { label: "Analytics",          icon: LineChart,   value: "6m latency · Snowflake" },
  { label: "Preference center",  icon: Settings2,   value: "9 topics · 36 locales" },
  { label: "External integrations", icon: Workflow,  value: "Salesforce · Gainsight" },
];

const REGIONS = ["Global", "NAMER", "EMEA", "APAC", "India"] as const;

const NAV_ITEMS = [
  { key: "surfaces",   label: "Surfaces",   icon: Layers },
  { key: "campaigns",  label: "Campaigns",  icon: MessagesSquare },
  { key: "templates",  label: "Templates",  icon: Database },
  { key: "audiences",  label: "Audiences",  icon: Globe2 },
  { key: "governance", label: "Governance", icon: ShieldCheck },
  { key: "insights",   label: "Insights",   icon: Gauge },
] as const;

export default function App() {
  const [region, setRegion] = useState<typeof REGIONS[number]>("Global");
  const [productFilter, setProductFilter] = useState<string>("All");
  const [activeNav, setActiveNav] = useState<typeof NAV_ITEMS[number]["key"]>("surfaces");
  const [activeCell, setActiveCell] = useState<{ ch: ChannelKey; product: string } | null>(null);
  const [activeChannels, setActiveChannels] = useState<Set<ChannelKey>>(new Set(["email", "banner", "modal"]));
  const [draft, setDraft] = useState(
    "Hi {{first_name}}, your Fusion 360 AI Copilot is now generally available. Generate parametric variants in seconds — open the new Copilot panel from the top toolbar to try it on your last project."
  );

  const productsShown = useMemo(
    () => (productFilter === "All" ? PRODUCTS : PRODUCTS.filter(p => p === productFilter)),
    [productFilter]
  );

  const piiFlag = useMemo(() => /@\w+\.\w+/.test(draft) || /\b(\d{3}[-.\s]?){2}\d{4}\b/.test(draft), [draft]);

  const toggleChannel = (k: ChannelKey) => {
    setActiveChannels(prev => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k); else next.add(k);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b border-stone-200">
        <div className="flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="hidden md:flex items-center gap-1.5 text-xs text-stone-500">
              <span>Platform</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span>Messaging</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-stone-900 font-medium">{NAV_ITEMS.find(n => n.key === activeNav)?.label}</span>
              <span className="ml-3 px-1.5 py-0.5 mono text-[10px] text-ember-600 border border-ember-200 rounded bg-ember-50">
                v0.5 · prototype
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FilterPill icon={Globe2} label="Region" value={region} options={REGIONS as unknown as string[]} onChange={(v) => setRegion(v as any)} />
            <FilterPill icon={Filter} label="Product" value={productFilter} options={["All", ...PRODUCTS]} onChange={setProductFilter} />
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-ember-500 to-ember-600 flex items-center justify-center text-xs font-semibold text-white shadow-card">
              RB
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left rail — clickable */}
        <nav className="hidden lg:flex flex-col items-center gap-1 w-14 border-r border-stone-200 py-4 sticky top-14 h-[calc(100vh-3.5rem)] bg-white">
          {NAV_ITEMS.map((n) => (
            <RailIcon
              key={n.key}
              icon={n.icon}
              label={n.label}
              active={activeNav === n.key}
              onClick={() => setActiveNav(n.key)}
            />
          ))}
          <div className="flex-1" />
          <RailIcon icon={Settings2} label="Settings" demo />
        </nav>

        {/* Main */}
        <main className="flex-1 min-w-0">
          {/* Hero strip */}
          <section className="relative border-b border-stone-200 grid-bg bg-white">
            <div className="px-8 py-7 max-w-[1400px]">
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div className="max-w-2xl">
                  <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
                    Messaging Surfaces Console
                  </h1>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                    One place to see every channel × product surface, the platform capabilities behind them,
                    and the customer signal coming back. Built so a single PM can hold the whole system in their head.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { k: "Active surfaces", v: "37 / 42",   sub: "5 missing · 1 incident" },
                    { k: "Messages / wk",   v: "4.21 M",    sub: "+6.4% WoW" },
                    { k: "AI-drafted",      v: "18%",       sub: "Target 60% by Q4" },
                    { k: "Consent-clean",   v: "97.4%",     sub: "EMEA pulling avg down" },
                  ].map((kpi) => (
                    <div key={kpi.k} className="px-4 py-2.5 rounded-lg bg-white border border-stone-200 min-w-[140px] shadow-card">
                      <div className="text-[11px] uppercase tracking-wider text-stone-500">{kpi.k}</div>
                      <div className="mt-0.5 text-lg text-stone-900 font-semibold mono">{kpi.v}</div>
                      <div className="text-[11px] text-stone-500">{kpi.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="px-8 py-6 max-w-[1400px] space-y-6">
            {/* Context block */}
            <section className="rounded-xl border border-ember-200 bg-gradient-to-br from-ember-50 to-white px-6 py-5 shadow-card">
              <div className="flex items-start gap-4 flex-wrap lg:flex-nowrap">
                <div className="px-2 py-0.5 mono text-[10px] text-ember-600 border border-ember-200 rounded bg-white shrink-0 mt-0.5">
                  READ ME · 30s
                </div>
                <div className="flex-1 min-w-0 space-y-3">
                  <div>
                    <div className="text-[15px] font-semibold text-stone-900 tracking-tight">
                      About this prototype
                    </div>
                    <p className="text-[13px] text-stone-600 leading-relaxed mt-1">
                      A working mock of the internal tool a Principal PM, Messaging Surfaces & Enablement at Autodesk
                      would use day-to-day. Built by Rahul B as a thinking artifact for the application
                      (req. <span className="mono text-stone-900">26WD95510</span>) — not a finished product.
                      Live, interactive elements are real; downstream actions are stubbed and marked
                      <span className="mono text-ember-600"> demo</span> on hover.
                      Data is synthetic; assumptions tagged <span className="mono text-ember-600">[est.]</span>.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-2.5">
                    <HowToCard step="1" title="Try the filters" body="Top-right Region & Product filters propagate to the matrix and drawers." />
                    <HowToCard step="2" title="Click any matrix cell" body="Inspect a Channel × Product surface — volume, engagement, opt-out, locales, gaps." />
                    <HowToCard step="3" title="Type in the composer" body="The Governance rail reacts at write-time. Try pasting an email address to trigger PII." />
                  </div>
                </div>
              </div>
            </section>

            {/* Today's queue */}
            <Card
              title="Today's queue"
              subtitle="Ranked by reach × revenue exposure × trust risk. PM-curated, not dashboard-spam."
              right={<DemoButton>Tune ranking</DemoButton>}
            >
              <div className="grid md:grid-cols-2 gap-3">
                {attention.map((a) => (
                  <AttentionCard key={a.title} {...a} />
                ))}
              </div>
            </Card>

            {/* Channel × Product matrix */}
            <Card
              title="Channel × Product coverage"
              subtitle={`${region} · ${productFilter}. Click any cell to inspect the surface.`}
              right={
                <div className="flex items-center gap-3 text-[11px] text-stone-600">
                  <LegendDot tone="live" /> Live
                  <LegendDot tone="beta" /> Beta
                  <LegendDot tone="missing" /> Missing
                  <LegendDot tone="incident" /> Incident
                </div>
              }
            >
              <div className="overflow-x-auto scroll-thin">
                <table className="w-full text-sm border-separate border-spacing-0">
                  <thead>
                    <tr>
                      <th className="text-left py-2 pr-4 sticky left-0 bg-white z-10 text-[11px] uppercase tracking-wider text-stone-500 font-medium">Channel</th>
                      {productsShown.map((p) => (
                        <th key={p} className="px-3 py-2 text-left text-[11px] uppercase tracking-wider text-stone-500 font-medium whitespace-nowrap">
                          {p}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CHANNELS.map(({ key, label, icon: Icon }) => (
                      <tr key={key} className="group">
                        <td className="py-2 pr-4 sticky left-0 bg-white border-t border-stone-200">
                          <div className="flex items-center gap-2">
                            <Icon className="w-4 h-4 text-stone-500" />
                            <span className="text-stone-800">{label}</span>
                          </div>
                        </td>
                        {productsShown.map((p) => {
                          const status = matrix[key][p];
                          const isActive = activeCell?.ch === key && activeCell?.product === p;
                          return (
                            <td key={p} className="border-t border-stone-200 px-1.5 py-1.5">
                              <button
                                onClick={() => setActiveCell({ ch: key, product: p })}
                                className={`w-full text-left rounded-md px-2.5 py-2 border transition ${cellClass(status)} ${isActive ? "ring-1 ring-ember-500 border-ember-300" : ""}`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <StatusBadge status={status} />
                                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 opacity-0 group-hover:opacity-100" />
                                </div>
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {activeCell && <SurfaceDrawer cell={activeCell} onClose={() => setActiveCell(null)} />}
            </Card>

            {/* Composer + Governance rail */}
            <div className="grid lg:grid-cols-3 gap-6">
              <Card
                title="Unified message composer"
                subtitle="Author once · governance, locale, and channel constraints applied at write-time, not at send-time."
                right={<EmberButton demo><Sparkles className="w-3.5 h-3.5" /> Compose with AI</EmberButton>}
                className="lg:col-span-2"
              >
                <div className="space-y-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-stone-500 mb-1.5">Channels · click to toggle</div>
                    <div className="flex flex-wrap gap-2">
                      {CHANNELS.slice(0, 5).map(({ key, label }) => (
                        <button
                          key={key}
                          onClick={() => toggleChannel(key)}
                          className={`px-2.5 h-7 inline-flex items-center text-[12px] rounded-full border transition ${
                            activeChannels.has(key)
                              ? "bg-ember-50 border-ember-200 text-ember-700"
                              : "bg-white border-stone-200 text-stone-500 hover:border-stone-300"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[12px]">
                    <FormField label="Template">Q2 AI · Feature GA</FormField>
                    <FormField label="Locale">en-US · +35 in pipeline</FormField>
                    <FormField label="Send window">T+0 · respects quiet hours</FormField>
                  </div>
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={5}
                    className="w-full rounded-md bg-white border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-100"
                  />
                  <div className="flex items-center justify-between text-[11px] text-stone-500">
                    <span className="mono">tokens: {(draft.match(/\{\{[^}]+\}\}/g) || []).length} resolved · 0 unresolved</span>
                    <span>Last saved 12s ago · drafted by RB</span>
                  </div>
                </div>
              </Card>

              <Card title="Governance rail" subtitle="Real-time write-time checks">
                <div className="space-y-2.5">
                  <GovRow icon={Lock}        label="PII scan"               value={piiFlag ? "Email-like token detected" : "Clean"} ok={!piiFlag} />
                  <GovRow icon={ShieldCheck} label="Brand voice"            value="On-brand · style guide" ok={true} />
                  <GovRow icon={CheckCircle2} label="Consent eligibility"   value="94.3% of audience" ok={true} />
                  <GovRow icon={Activity}    label="Frequency cap headroom" value="2 sends remaining wk" ok={true} />
                  <GovRow icon={Globe2}      label="Locale coverage"        value="3 of 36 ready" ok={false} />
                  <GovRow icon={CircleDot}   label="A/B variant slot"       value="Auto · holdout 5%" ok={true} />
                </div>
                <div className="mt-3 pt-3 border-t border-stone-200 text-[11px] text-stone-500">
                  Governance rules sourced from the platform team · last sync 3m ago.
                </div>
              </Card>
            </div>

            {/* Active campaign orchestration */}
            <Card
              title="Active campaign · orchestration"
              subtitle={`${campaign.name} · owner ${campaign.owner} · ${campaign.audience}`}
              right={<span className="px-2 py-0.5 text-[11px] rounded bg-ember-50 text-ember-700 border border-ember-200 mono">{campaign.status}</span>}
            >
              <div className="grid lg:grid-cols-5 gap-3">
                {campaign.fanout.map((f) => (
                  <FanoutTile key={f.ch} {...f} />
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-stone-200">
                <div className="text-[11px] uppercase tracking-wider text-stone-500 mb-2">Platform dependencies</div>
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-2">
                  {campaign.deps.map((d) => (
                    <div key={d.name} className={`px-3 py-2 rounded-md border text-[12px] ${d.ok ? "bg-white border-stone-200" : "bg-amber-50 border-amber-200"}`}>
                      <div className="flex items-center gap-1.5 text-stone-900">
                        {d.ok ? <CheckCircle2 className="w-3.5 h-3.5 text-moss-500" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
                        <span className="font-medium">{d.name}</span>
                      </div>
                      <div className="text-stone-500 mt-0.5">{d.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Closed-loop feedback */}
            <Card
              title="Closed-loop signal"
              subtitle="Customer voice on this campaign and adjacent surfaces · routes to Product, CS, and the authoring team."
              right={<DemoButton>Open in Insights</DemoButton>}
            >
              <div className="grid lg:grid-cols-3 gap-4">
                <div className="lg:col-span-1 space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 mb-1">Themes (last 7d, AI-clustered)</div>
                  {voc.themes.map((t) => (
                    <div key={t.label} className="flex items-center justify-between px-3 py-2 bg-white border border-stone-200 rounded-md">
                      <div className="text-sm text-stone-800">{t.label}</div>
                      <div className="text-right">
                        <div className="mono text-sm text-stone-900">{t.count}</div>
                        <div className="text-[11px] text-stone-500">{t.delta}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-2 space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 mb-1">Signals routed</div>
                  {voc.signals.map((s, i) => (
                    <div key={i} className="px-4 py-3 rounded-md border border-stone-200 bg-white">
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2 text-[11px] text-stone-500">
                          <span className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-200">{s.kind}</span>
                          <span>{s.product}</span>
                        </div>
                        <span className="text-[11px] text-ember-600">→ {s.tag}</span>
                      </div>
                      <div className="text-sm text-stone-800 leading-relaxed">"{s.text}"</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Platform rails */}
            <Card title="Platform rails this surface depends on" subtitle="Channel-level capabilities translate platform investments into experiences. Author once → orchestrate everywhere.">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {platformRails.map((r) => (
                  <div key={r.label} className="px-3 py-3 rounded-md bg-white border border-stone-200">
                    <r.icon className="w-4 h-4 text-ember-500 mb-1.5" />
                    <div className="text-[12px] text-stone-900 font-medium">{r.label}</div>
                    <div className="text-[11px] text-stone-500 mt-0.5">{r.value}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Contact strip */}
            <div className="rounded-xl border border-stone-200 bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-stone-900">Rahul Bala</div>
                <div className="text-[12px] text-stone-500">Senior Product Manager · Bengaluru</div>
              </div>
              <div className="flex items-center gap-3 text-[12px] mono text-stone-700">
                <a href="https://linkedin.com/in/rahul-bala" target="_blank" rel="noreferrer" className="hover:text-ember-600">linkedin.com/in/rahul-bala</a>
                <span className="text-stone-400">·</span>
                <a href="tel:+918220255545" className="hover:text-ember-600">+91 82202 55545</a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ----------------------------- subcomponents ----------------------------- */

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg viewBox="0 0 100 100" className="w-7 h-7">
        <rect width="100" height="100" rx="18" fill="#0c0a09" />
        <path d="M22 70 L40 30 L52 30 L42 52 L70 52 L62 70 Z" fill="#ea580c" />
      </svg>
      <div className="leading-tight">
        <div className="text-[13px] font-semibold tracking-tight text-stone-900">Autodesk</div>
        <div className="text-[10px] text-stone-500 mono -mt-0.5">messaging.platform</div>
      </div>
    </div>
  );
}

function RailIcon({ icon: Icon, active, label, onClick, demo }:
  { icon: any; active?: boolean; label: string; onClick?: () => void; demo?: boolean }) {
  return (
    <button
      title={label + (demo ? " · demo" : "")}
      onClick={onClick}
      className={`w-10 h-10 rounded-md flex items-center justify-center transition ${
        active
          ? "bg-ember-50 text-ember-600 border border-ember-200"
          : "text-stone-500 hover:text-stone-900 hover:bg-stone-100"
      } ${demo ? "demo-only" : ""}`}
    >
      <Icon className="w-4 h-4" />
    </button>
  );
}

function FilterPill({
  icon: Icon, label, value, options, onChange,
}: { icon: any; label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="flex items-center gap-2 px-3 h-9 rounded-md bg-white border border-stone-200 text-[12px] text-stone-700 hover:border-stone-300 cursor-pointer shadow-card">
      <Icon className="w-3.5 h-3.5 text-stone-500" />
      <span className="text-stone-500">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent outline-none text-stone-900 cursor-pointer"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Card({ title, subtitle, right, className = "", children }:
  { title: string; subtitle?: string; right?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={`rounded-xl border border-stone-200 bg-white shadow-card ${className}`}>
      <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 border-b border-stone-200">
        <div>
          <h2 className="text-[15px] font-semibold text-stone-900 tracking-tight">{title}</h2>
          {subtitle && <p className="text-[12px] text-stone-500 mt-0.5">{subtitle}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function DemoButton({ children }: { children: ReactNode }) {
  return (
    <button className="demo-only px-3 h-8 rounded-md bg-white border border-stone-200 text-[12px] text-stone-700 hover:border-stone-300 inline-flex items-center gap-1.5">
      {children}
    </button>
  );
}

function EmberButton({ children, demo }: { children: ReactNode; demo?: boolean }) {
  return (
    <button className={`${demo ? "demo-only" : ""} px-3 h-8 rounded-md bg-stone-900 hover:bg-stone-800 text-[12px] font-medium text-white inline-flex items-center gap-1.5 shadow-card`}>
      {children}
    </button>
  );
}

function AttentionCard({ tone, icon: Icon, title, body, impact, cta }:
  { tone: "opportunity" | "incident" | "risk" | "adoption"; icon: any; title: string; body: string; impact: string; cta: string }) {
  const palette = {
    opportunity: "border-ember-200 bg-ember-50/60",
    incident:    "border-red-200 bg-red-50/60",
    risk:        "border-amber-200 bg-amber-50/60",
    adoption:    "border-sky-200 bg-sky-50/60",
  }[tone];
  const iconColor = {
    opportunity: "text-ember-600",
    incident:    "text-red-600",
    risk:        "text-amber-600",
    adoption:    "text-sky-600",
  }[tone];
  return (
    <div className={`rounded-lg border ${palette} px-4 py-3.5`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 ${iconColor}`}><Icon className="w-4 h-4" /></div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-stone-900">{title}</div>
          <div className="text-[12.5px] text-stone-700 leading-relaxed mt-1">{body}</div>
          <div className="flex items-center justify-between mt-2.5">
            <span className="text-[11px] mono text-stone-500">{impact}</span>
            <button className="demo-only text-[11px] text-ember-600 hover:text-ember-700 inline-flex items-center gap-1 font-medium">
              {cta} <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const map = {
    live:     { label: "Live",     cls: "bg-moss-50 text-moss-600 border-moss-400/40" },
    beta:     { label: "Beta",     cls: "bg-sky-50 text-sky-700 border-sky-200" },
    missing:  { label: "Missing",  cls: "bg-stone-100 text-stone-500 border-stone-200" },
    incident: { label: "Incident", cls: "bg-red-50 text-red-700 border-red-200" },
  } as const;
  const m = map[status];
  return <span className={`px-1.5 py-0.5 rounded text-[10.5px] mono border ${m.cls}`}>{m.label}</span>;
}

function LegendDot({ tone }: { tone: Status }) {
  const cls = {
    live:     "bg-moss-500",
    beta:     "bg-sky-500",
    missing:  "bg-stone-300",
    incident: "bg-red-500",
  }[tone];
  return <span className={`inline-block w-2 h-2 rounded-full ${cls}`} />;
}

function cellClass(s: Status) {
  return {
    live:     "bg-white border-stone-200 hover:border-moss-400 hover:bg-moss-50/40",
    beta:     "bg-white border-stone-200 hover:border-sky-300 hover:bg-sky-50/40",
    missing:  "bg-stone-50/60 border-stone-200/60 hover:border-stone-300",
    incident: "bg-red-50/40 border-red-200 hover:border-red-300",
  }[s];
}

function SurfaceDrawer({ cell, onClose }: { cell: { ch: ChannelKey; product: string }; onClose: () => void }) {
  const channelLabel = CHANNELS.find(c => c.key === cell.ch)?.label;
  const status = matrix[cell.ch][cell.product];
  const meta = cellMeta[`${cell.ch}|${cell.product}`];
  return (
    <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-stone-200">
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-stone-600 mono">{channelLabel} × {cell.product}</span>
          <StatusBadge status={status} />
        </div>
        <button onClick={onClose} className="text-[12px] text-stone-500 hover:text-stone-900">close</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 py-3.5 text-sm">
        <Stat label="Volume"      value={meta?.vol ?? "—"} />
        <Stat label="Engagement"  value={meta?.openOrCtr ?? "—"} />
        <Stat label="Opt-out"     value={meta?.optOut ?? "—"} />
        <Stat label="Locales"     value={String(meta?.locales ?? "—")} />
      </div>
      {meta?.note && (
        <div className="px-4 pb-3 -mt-1 text-[12px] text-amber-700">⚑ {meta.note}</div>
      )}
      {status === "missing" && (
        <div className="px-4 pb-3 -mt-1 text-[12px] text-stone-500">
          Surface not built. <span className="text-ember-600 font-medium">Open enablement RFC</span> to scope authoring + governance + locale work.
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-stone-500">{label}</div>
      <div className="mt-0.5 text-stone-900 mono">{value}</div>
    </div>
  );
}

function HowToCard({ step, title, body }: { step: string; title: string; body: string }) {
  return (
    <div className="px-3.5 py-3 rounded-md bg-white border border-stone-200">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-5 h-5 rounded-full bg-ember-50 border border-ember-200 text-ember-600 text-[11px] mono flex items-center justify-center">{step}</span>
        <span className="text-[13px] font-semibold text-stone-900">{title}</span>
      </div>
      <div className="text-[12px] text-stone-600 leading-snug">{body}</div>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="px-3 py-2 rounded-md bg-white border border-stone-200">
      <div className="text-[10.5px] uppercase tracking-wider text-stone-500">{label}</div>
      <div className="text-stone-900 mt-0.5">{children}</div>
    </div>
  );
}

function GovRow({ icon: Icon, label, value, ok }: { icon: any; label: string; value: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 rounded-md bg-white border border-stone-200">
      <div className="flex items-center gap-2 text-sm text-stone-800">
        <Icon className="w-4 h-4 text-stone-500" />
        {label}
      </div>
      <div className={`text-[12px] mono ${ok ? "text-moss-600" : "text-amber-700"}`}>{value}</div>
    </div>
  );
}

function FanoutTile({ ch, state, detail }: { ch: string; state: string; detail: string }) {
  const stateMap: Record<string, { label: string; cls: string; dot: string }> = {
    live:      { label: "Live",      cls: "border-moss-400/50 bg-moss-50", dot: "bg-moss-500" },
    qa:        { label: "In QA",     cls: "border-sky-200 bg-sky-50",      dot: "bg-sky-500" },
    blocked:   { label: "Blocked",   cls: "border-red-200 bg-red-50",      dot: "bg-red-500" },
    scheduled: { label: "Scheduled", cls: "border-stone-200 bg-white",     dot: "bg-stone-400" },
  };
  const m = stateMap[state];
  return (
    <div className={`rounded-lg border px-3.5 py-3 ${m.cls}`}>
      <div className="flex items-center justify-between">
        <div className="text-sm text-stone-900 font-semibold">{ch}</div>
        <span className="flex items-center gap-1.5 text-[11px] text-stone-600 mono">
          <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} /> {m.label}
        </span>
      </div>
      <div className="text-[12px] text-stone-600 mt-1 leading-snug">{detail}</div>
    </div>
  );
}
