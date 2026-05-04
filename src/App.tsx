import { useMemo, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Filter,
  Globe2,
  HelpCircle,
  Inbox,
  Info,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";

/* ----------------------------------------------------------------------------
   Autodesk Messaging Surfaces Console — prototype v1.0 (light)
   Built by Rahul B for the Principal PM, Messaging Surfaces & Enablement
   application (req. 26WD95510). Every visible element is interactive;
   data is synthetic, assumptions tagged [est.].
---------------------------------------------------------------------------- */

type Status = "live" | "beta" | "missing" | "incident";
type Region = "Global" | "NAMER" | "EMEA" | "APAC" | "India";
type ProductFilter = "All" | typeof PRODUCTS[number];

const PRODUCTS = [
  "Fusion 360",
  "AutoCAD",
  "Revit",
  "Maya",
  "Construction Cloud",
  "Forma",
] as const;

const CHANNELS = [
  { key: "email",  label: "Email",             icon: Mail,          tip: "Marketing & lifecycle email. Owned by lifecycle marketing; routed via the platform email service." },
  { key: "banner", label: "In-product banner", icon: Layers,        tip: "Persistent in-product strip rendered above the canvas. Used for soft announcements and policy notices." },
  { key: "modal",  label: "In-product modal",  icon: MessageSquare, tip: "Blocking dialog inside the product. Reserved for high-stakes announcements; capped at 1/wk per user." },
  { key: "push",   label: "Mobile push",       icon: Bell,          tip: "iOS/Android push notification. Requires explicit consent; subject to platform-level frequency caps." },
  { key: "webpush",label: "Web push",          icon: Smartphone,    tip: "Browser push for web-based products. Lower opt-in rate; high CTR when used sparingly." },
  { key: "digest", label: "Lifecycle digest",  icon: Inbox,         tip: "Weekly bundled digest. Reduces fatigue by aggregating non-urgent updates into one send." },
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

const cellMeta: Record<string, { vol: string; engagement: string; optOut: string; locales: number; note?: string; nextAction?: string }> = {
  "email|Fusion 360":              { vol: "1.4M / wk",  engagement: "32.4% open",  optOut: "0.41%", locales: 11 },
  "email|AutoCAD":                 { vol: "2.1M / wk",  engagement: "29.8% open",  optOut: "0.36%", locales: 14 },
  "email|Revit":                   { vol: "640K / wk",  engagement: "31.1% open",  optOut: "0.29%", locales: 9  },
  "email|Maya":                    { vol: "180K / wk",  engagement: "27.4% open",  optOut: "0.55%", locales: 6  },
  "email|Construction Cloud":      { vol: "920K / wk",  engagement: "33.8% open",  optOut: "0.31%", locales: 12 },
  "email|Forma":                   { vol: "44K / wk",   engagement: "38.1% open",  optOut: "0.22%", locales: 4, note: "Beta: graduating in Q3 once locale coverage hits 8." },
  "banner|Fusion 360":             { vol: "410K imp/d", engagement: "5.2% CTR",    optOut: "—",     locales: 8 },
  "banner|AutoCAD":                { vol: "560K imp/d", engagement: "4.9% CTR",    optOut: "—",     locales: 11 },
  "banner|Revit":                  { vol: "190K imp/d", engagement: "4.1% CTR",    optOut: "—",     locales: 7, note: "Beta: pending design review for dark-mode contrast." },
  "banner|Maya":                   { vol: "60K imp/d",  engagement: "3.7% CTR",    optOut: "—",     locales: 5 },
  "banner|Construction Cloud":     { vol: "320K imp/d", engagement: "4.8% CTR",    optOut: "—",     locales: 6 },
  "banner|Forma":                  { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built. RICE 28 — Q4 candidate.", nextAction: "Open enablement RFC" },
  "modal|Fusion 360":              { vol: "12K / wk",   engagement: "62% ack",     optOut: "—",     locales: 8 },
  "modal|AutoCAD":                 { vol: "8K / wk",    engagement: "58% ack",     optOut: "—",     locales: 6, note: "Beta: A/B testing dismiss-vs-acknowledge CTAs." },
  "modal|Revit":                   { vol: "5K / wk",    engagement: "67% ack",     optOut: "—",     locales: 7 },
  "modal|Maya":                    { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built. RICE 38 — Q3 candidate.", nextAction: "Open enablement RFC" },
  "modal|Construction Cloud":      { vol: "9K / wk",    engagement: "71% ack",     optOut: "—",     locales: 5 },
  "modal|Forma":                   { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built. RICE 14 — backlog.", nextAction: "Open enablement RFC" },
  "push|Fusion 360":               { vol: "180K / wk",  engagement: "12.3% CTR",   optOut: "1.1%",  locales: 5 },
  "push|AutoCAD":                  { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built. Mobile usage low — RICE 12, deprioritized.", nextAction: "Confirm deprioritization with mobile PM" },
  "push|Revit":                    { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built. Mobile usage low.", nextAction: "Reassess in FY27" },
  "push|Maya":                     { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built." },
  "push|Construction Cloud":       { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Incident — APNs cert rotation pending. ETA 48h.", nextAction: "View incident thread" },
  "push|Forma":                    { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built." },
  "webpush|Fusion 360":            { vol: "44K / wk",   engagement: "8.1% CTR",    optOut: "1.4%",  locales: 6, note: "Beta: opt-in prompt design under review." },
  "webpush|AutoCAD":               { vol: "78K / wk",   engagement: "7.4% CTR",    optOut: "1.2%",  locales: 9 },
  "webpush|Revit":                 { vol: "31K / wk",   engagement: "6.8% CTR",    optOut: "1.6%",  locales: 5, note: "Beta." },
  "webpush|Maya":                  { vol: "12K / wk",   engagement: "5.9% CTR",    optOut: "2.1%",  locales: 4, note: "Beta." },
  "webpush|Construction Cloud":    { vol: "55K / wk",   engagement: "9.2% CTR",    optOut: "1.0%",  locales: 7 },
  "webpush|Forma":                 { vol: "8K / wk",    engagement: "11.4% CTR",   optOut: "0.9%",  locales: 3, note: "Beta — early signal strong." },
  "digest|Fusion 360":             { vol: "240K / wk",  engagement: "26.8% open",  optOut: "0.48%", locales: 9 },
  "digest|AutoCAD":                { vol: "380K / wk",  engagement: "24.1% open",  optOut: "0.42%", locales: 12 },
  "digest|Revit":                  { vol: "120K / wk",  engagement: "28.3% open",  optOut: "0.39%", locales: 8 },
  "digest|Maya":                   { vol: "44K / wk",   engagement: "21.7% open",  optOut: "0.62%", locales: 4, note: "Beta." },
  "digest|Construction Cloud":     { vol: "180K / wk",  engagement: "29.4% open",  optOut: "0.35%", locales: 10 },
  "digest|Forma":                  { vol: "—",          engagement: "—",           optOut: "—",     locales: 0, note: "Surface not built. RICE 22 — Q4 candidate.", nextAction: "Open enablement RFC" },
};

const attentionAll = [
  {
    id: "hindi-push",
    region: "APAC" as Region,
    products: ["Construction Cloud"] as string[],
    tone: "opportunity" as const,
    icon: Sparkles,
    title: "Hindi push not enabled — Construction Cloud APAC",
    body: "~280K eligible users [est. from license + region telemetry] receive zero re-engagement messaging in their preferred locale. Translation pipeline supports hi-IN; the surface is the gap.",
    impact: "APAC seat retention exposure · sized in week 1",
  },
  {
    id: "freq-cap",
    region: "Global" as Region,
    products: ["Maya"] as string[],
    tone: "incident" as const,
    icon: AlertTriangle,
    title: "Frequency cap breach — Maya trial cohort",
    body: "Last 7d, trial users averaged 3.2 messages/week against the 2.0 cap. Two campaigns are bypassing the orchestrator's cap check. Delivery throttle applied.",
    impact: "Trust risk · escalated to platform team",
  },
  {
    id: "gdpr-revit",
    region: "EMEA" as Region,
    products: ["Revit"] as string[],
    tone: "risk" as const,
    icon: ShieldCheck,
    title: "GDPR consent gap — Revit EMEA",
    body: "4.1% of EMEA Revit users have stale or absent marketing consent records. Delivery is consent-blocked (correct behaviour) but author dashboards still show them as addressable.",
    impact: "Author misled · false-positive audience size",
  },
  {
    id: "ai-adoption",
    region: "Global" as Region,
    products: ["Fusion 360", "AutoCAD", "Revit", "Maya", "Construction Cloud", "Forma"] as string[],
    tone: "adoption" as const,
    icon: Cpu,
    title: "AI-assisted draft adoption at 18% (target 60%)",
    body: "Authors in NAMER are using the Compose-with-AI panel; APAC and EMEA authoring teams are not. Discovery suggests prompt presets aren't tuned for non-marketing personas (CSM, Support).",
    impact: "Manual authoring time +6h / author / wk",
  },
];

const campaign = {
  name: "Fusion 360 — Q2 AI Copilot GA Announcement",
  owner: "Lifecycle Marketing team",
  audience: "1.84M eligible · 36 locales",
  status: "Partially live",
  fanout: [
    { ch: "Email" as const,             state: "live"      as const, detail: "Sent T+0 · 91.2% delivered · 32.6% open",      tip: "First send went out Tuesday 09:00 local, staggered across timezones." },
    { ch: "In-product banner" as const, state: "live"      as const, detail: "Live in 14 locales · CTR 5.7%",                tip: "Capped at 1 impression per session per user." },
    { ch: "In-product modal" as const,  state: "qa"        as const, detail: "Brand-voice review pending · ETA 1d",          tip: "Held for review because modal placement is high-stakes; once clear, fans out automatically." },
    { ch: "Mobile push" as const,       state: "blocked"   as const, detail: "Consent gate — APAC re-collection in flight",  tip: "Cannot send until preference center collects fresh marketing consent for the affected audience." },
    { ch: "Lifecycle digest" as const,  state: "scheduled" as const, detail: "T+5d · personalization slot reserved",         tip: "Will appear as the lead item in next Tuesday's digest send." },
  ],
  deps: [
    { name: "Personalization service",       ok: true,  note: "v3.2 · 4 tokens resolved" },
    { name: "Experimentation engine",        ok: true,  note: "Holdout 5% · 80/20 split" },
    { name: "Preference center",             ok: true,  note: "Topic = product-news" },
    { name: "Analytics (Adobe → Snowflake)", ok: true,  note: "Lag 6m" },
    { name: "Translation pipeline",          ok: false, note: "3/6 locales pending review" },
  ],
};

const vocSignals = [
  {
    kind: "NPS verbatim",
    product: "Fusion 360",
    text: "Love the new AI features but I got the same announcement four times across email, banner and a popup. Felt spammy.",
    tag: "Notification fatigue",
    routedTo: ["Authoring team", "Frequency-cap policy review"],
  },
  {
    kind: "In-product feedback",
    product: "Construction Cloud",
    text: "I'm a project admin in Pune — none of the alerts come in Hindi. My field team can't action them.",
    tag: "Locale gap · APAC",
    routedTo: ["Localization platform", "APAC growth PM"],
  },
  {
    kind: "Support ticket cluster",
    product: "Maya",
    text: "12 tickets this week: \"how do I turn off all marketing emails but keep license expiry alerts?\"",
    tag: "Preference granularity",
    routedTo: ["Preference center roadmap"],
  },
];

const REGIONS: Region[] = ["Global", "NAMER", "EMEA", "APAC", "India"];

export default function App() {
  const [region, setRegion] = useState<Region>("Global");
  const [productFilter, setProductFilter] = useState<ProductFilter>("All");
  const [activeCell, setActiveCell] = useState<{ ch: ChannelKey; product: string } | null>(null);
  const [activeChannels, setActiveChannels] = useState<Set<ChannelKey>>(new Set(["email", "banner", "push"]));
  const [activeFanout, setActiveFanout] = useState<string | null>(null);
  const [openSignal, setOpenSignal] = useState<number | null>(null);
  const [showHelp, setShowHelp] = useState(true);

  const [subject, setSubject] = useState("Your Fusion 360 AI Copilot is live");
  const [draft, setDraft] = useState(
    "Hi {{first_name}}, your Fusion 360 AI Copilot is now generally available. Generate parametric variants in seconds — open the new Copilot panel from the top toolbar to try it on your last project."
  );

  const productsShown = useMemo(
    () => (productFilter === "All" ? [...PRODUCTS] : [productFilter]),
    [productFilter]
  );

  const kpis = useMemo(() => {
    let total = 0, live = 0, beta = 0, missing = 0, incident = 0;
    for (const ch of CHANNELS) {
      for (const p of productsShown) {
        const s = matrix[ch.key][p];
        total++;
        if (s === "live") live++;
        else if (s === "beta") beta++;
        else if (s === "missing") missing++;
        else if (s === "incident") incident++;
      }
    }
    return { total, live, beta, missing, incident };
  }, [productsShown]);

  const filteredAttention = useMemo(() => {
    return attentionAll.filter(a => {
      const regionOk = region === "Global" || a.region === region || a.region === "Global";
      const productOk = productFilter === "All" || a.products.includes(productFilter);
      return regionOk && productOk;
    });
  }, [region, productFilter]);

  const piiFlag = useMemo(
    () => /@\w+\.\w+/.test(draft) || /\b(\d{3}[-.\s]?){2}\d{4}\b/.test(draft),
    [draft]
  );

  const toggleChannel = (k: ChannelKey) => {
    setActiveChannels(prev => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k); else next.add(k);
      return next;
    });
  };

  const personalized = draft.replace(/\{\{first_name\}\}/g, "Priya");

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/85 border-b border-stone-200">
        <div className="flex items-center justify-between px-6 h-14 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="hidden md:flex items-center gap-1.5 text-xs text-stone-500">
              <span>Platform</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span>Messaging</span>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className="text-stone-900 font-medium">Surfaces</span>
              <span className="ml-3 px-1.5 py-0.5 mono text-[10px] text-ember-600 border border-ember-200 rounded bg-ember-50">
                v1.0 · prototype
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FilterPill icon={Globe2} label="Region" value={region} options={REGIONS} onChange={(v) => setRegion(v as Region)} tip="Region scopes the matrix, KPIs, and today's queue. Try APAC to see the Hindi-push gap surface." />
            <FilterPill icon={Filter} label="Product" value={productFilter} options={["All", ...PRODUCTS]} onChange={(v) => setProductFilter(v as ProductFilter)} tip="Filter to a single product to inspect its surface coverage in detail." />
            <button
              onClick={() => setShowHelp(true)}
              title="How to use this prototype"
              className="w-9 h-9 rounded-md border border-stone-200 bg-white hover:border-stone-300 flex items-center justify-center text-stone-500 hover:text-stone-900 shadow-card"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto">
        {/* Hero */}
        <section className="relative border-b border-stone-200 grid-bg bg-white">
          <div className="px-8 py-7">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div className="max-w-2xl">
                <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
                  Messaging Surfaces Console
                </h1>
                <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                  Every channel × product surface, the platform capabilities behind them, and the customer
                  signal coming back — in one place. Built so a single PM can hold the whole system in their head.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Kpi label="Active surfaces"  value={`${kpis.live + kpis.beta} / ${kpis.total}`} sub={`${kpis.missing} missing · ${kpis.incident} incident`} tip="Live + Beta surfaces over the total product × channel cells in the current filter. Hover any matrix cell for details." />
                <Kpi label="Messages / wk"    value="4.21 M" sub="+6.4% WoW" tip="Total volume across all live surfaces in the last 7 days. [est. — sourced from delivery-service logs in the real system.]" />
                <Kpi label="AI-drafted"       value="18%"    sub="Target 60% by Q4" tip="Share of authored messages where the first draft came from the Compose-with-AI panel. Adoption is the leading indicator of authoring-time leverage." />
                <Kpi label="Consent-clean"    value="97.4%"  sub="EMEA pulling avg down" tip="Share of the addressable audience with valid, current marketing consent in the preference center. EMEA is below average due to a stale-consent backlog." />
              </div>
            </div>
          </div>
        </section>

        <div className="px-8 py-6 space-y-6">
          {/* Help / context — dismissible */}
          {showHelp && (
            <section className="rounded-xl border border-ember-200 bg-gradient-to-br from-ember-50 to-white px-6 py-5 shadow-card">
              <div className="flex items-start gap-4 flex-wrap lg:flex-nowrap">
                <div className="px-2 py-0.5 mono text-[10px] text-ember-600 border border-ember-200 rounded bg-white shrink-0 mt-0.5">
                  READ ME · 30s
                </div>
                <div className="flex-1 min-w-0 space-y-3">
                  <div>
                    <div className="text-[15px] font-semibold text-stone-900 tracking-tight">
                      A working mock of the internal tool a Principal PM, Messaging Surfaces would use day-to-day.
                    </div>
                    <p className="text-[13px] text-stone-600 leading-relaxed mt-1">
                      Built for the Autodesk application (req. <span className="mono text-stone-900">26WD95510</span>).
                      Data is synthetic — assumptions are tagged <span className="mono text-ember-600">[est.]</span>.
                      Hover any <Info className="w-3 h-3 inline-block -mt-0.5 text-stone-400" /> icon for context. Every interactive
                      element below is real; nothing is placeholder.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-2.5">
                    <HowToCard step="1" title="Filter by region or product" body="Filters at the top right scope the KPIs, today's queue, and matrix." />
                    <HowToCard step="2" title="Click any matrix cell" body="Drill into a surface — volume, engagement, opt-out, locales, gaps and next actions." />
                    <HowToCard step="3" title="Type in the composer" body="Toggle channels to see the same message render per channel; governance reacts at write-time." />
                  </div>
                </div>
                <button onClick={() => setShowHelp(false)} className="shrink-0 -mr-1 -mt-1 p-1.5 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100" title="Dismiss">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </section>
          )}

          {/* Today's queue */}
          <Card
            title="Today's queue"
            subtitle="PM-curated, ranked by reach × revenue exposure × trust risk."
            tip="Not a metric dump — the four items I'd actually bring to the morning standup. Filter changes scope this list."
          >
            {filteredAttention.length === 0 ? (
              <Empty body="No attention items in this filter. Try Region: Global or Product: All." />
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {filteredAttention.map(a => <AttentionCard key={a.id} {...a} />)}
              </div>
            )}
          </Card>

          {/* Matrix */}
          <Card
            title="Channel × Product coverage"
            subtitle={`${region} · ${productFilter === "All" ? "All products" : productFilter}. Click any cell to inspect.`}
            tip="The single source of truth for what messaging exists where. Cells are colour-coded by status. Click to open the surface drawer."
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
                    {productsShown.map(p => (
                      <th key={p} className="px-3 py-2 text-left text-[11px] uppercase tracking-wider text-stone-500 font-medium whitespace-nowrap">{p}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CHANNELS.map(({ key, label, icon: Icon, tip }) => (
                    <tr key={key} className="group">
                      <td className="py-2 pr-4 sticky left-0 bg-white border-t border-stone-200">
                        <Tip body={tip} placement="right">
                          <div className="flex items-center gap-2 cursor-help">
                            <Icon className="w-4 h-4 text-stone-500" />
                            <span className="text-stone-800">{label}</span>
                            <Info className="w-3 h-3 text-stone-300" />
                          </div>
                        </Tip>
                      </td>
                      {productsShown.map(p => {
                        const status = matrix[key][p];
                        const isActive = activeCell?.ch === key && activeCell?.product === p;
                        return (
                          <td key={p} className="border-t border-stone-200 px-1.5 py-1.5">
                            <button
                              onClick={() => setActiveCell(isActive ? null : { ch: key, product: p })}
                              className={`w-full text-left rounded-md px-2.5 py-2 border transition ${cellClass(status)} ${isActive ? "ring-1 ring-ember-500 border-ember-300" : ""}`}
                              title={`${label} × ${p} · ${status}`}
                            >
                              <StatusBadge status={status} />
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
            {!activeCell && <div className="mt-3 text-[12px] text-stone-500 italic">Tip — click any cell above to open the surface drawer.</div>}
          </Card>

          {/* Composer + live preview */}
          <Card
            title="Unified composer"
            subtitle="Author once · governance, locale, and channel constraints applied at write-time, not at send-time."
            tip="The strong opinion: write-time governance, not send-time gating. Authors should know what's deliverable as they type."
          >
            <div className="grid lg:grid-cols-5 gap-5">
              {/* Composer column */}
              <div className="lg:col-span-3 space-y-3">
                <div>
                  <Label tip="Channels selected here drive the live preview pane on the right. Toggle to see how the same content renders per surface.">
                    Channels · click to toggle
                  </Label>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    {CHANNELS.map(({ key, label }) => (
                      <button
                        key={key}
                        onClick={() => toggleChannel(key)}
                        className={`px-2.5 h-7 inline-flex items-center text-[12px] rounded-full border transition ${
                          activeChannels.has(key)
                            ? "bg-ember-50 border-ember-300 text-ember-700"
                            : "bg-white border-stone-200 text-stone-500 hover:border-stone-300"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label tip="Subject is used by Email and Lifecycle digest. Other channels render the body only.">Subject</Label>
                  <input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-md bg-white border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-100"
                  />
                </div>

                <div>
                  <Label tip="Use {{tokens}} for personalization. The preview uses 'Priya' as a sample first_name.">Body</Label>
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={6}
                    className="mt-1.5 w-full rounded-md bg-white border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:outline-none focus:border-ember-400 focus:ring-2 focus:ring-ember-100"
                  />
                  <div className="flex items-center justify-between text-[11px] text-stone-500 mt-1">
                    <span className="mono">{(draft.match(/\{\{[^}]+\}\}/g) || []).length} tokens · {draft.length} chars</span>
                    <span>Drafted by RB · auto-saved</span>
                  </div>
                </div>

                {/* Governance rail — flat, scannable */}
                <div className="rounded-lg border border-stone-200 bg-stone-50/60 p-3">
                  <div className="text-[11px] uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                    Governance · write-time
                    <Tip body="Write-time means the system catches issues as you type, not at the send step. Reduces author churn and makes audience numbers honest."><Info className="w-3 h-3 text-stone-400 cursor-help" /></Tip>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <GovRow icon={Lock}        label="PII scan"               value={piiFlag ? "Email-like token detected" : "Clean"} ok={!piiFlag} tip="Scans body & subject for emails, phone numbers and IDs. Try pasting an email address into the body." />
                    <GovRow icon={ShieldCheck} label="Brand voice"            value="On-brand"                                       ok={true}      tip="Compared against the Autodesk style guide. Hooks into the brand-voice model in the real system." />
                    <GovRow icon={CheckCircle2} label="Consent eligibility"   value="94.3% of audience"                              ok={true}      tip="Share of the audience with valid marketing consent. The 5.7% gap is consent-blocked at delivery." />
                    <GovRow icon={Globe2}      label="Locale coverage"        value="3 of 36 ready"                                   ok={false}     tip="Translations available for the message. Translation pipeline is the bottleneck — surface it early so authors can stage the send." />
                  </div>
                </div>
              </div>

              {/* Live preview */}
              <div className="lg:col-span-2">
                <Label tip="A live preview of how this exact content renders per channel. The point of a unified composer: see the multi-surface experience before sending.">
                  Live preview · {activeChannels.size} channel{activeChannels.size === 1 ? "" : "s"}
                </Label>
                <div className="mt-1.5 space-y-3">
                  {activeChannels.size === 0 && <Empty body="Select a channel to preview." />}
                  {[...activeChannels].map(k => (
                    <ChannelPreview key={k} channel={k} subject={subject} body={personalized} />
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Active campaign */}
          <Card
            title="Active campaign"
            subtitle={`${campaign.name} · ${campaign.audience}`}
            tip="One campaign view ties everything together: which channels fired, which are blocked, and what platform dependencies gate the rest."
            right={<span className="px-2 py-0.5 text-[11px] rounded bg-ember-50 text-ember-700 border border-ember-200 mono">{campaign.status}</span>}
          >
            <div className="grid lg:grid-cols-5 gap-3">
              {campaign.fanout.map(f => (
                <FanoutTile
                  key={f.ch}
                  ch={f.ch} state={f.state} detail={f.detail}
                  active={activeFanout === f.ch}
                  onClick={() => setActiveFanout(activeFanout === f.ch ? null : f.ch)}
                />
              ))}
            </div>
            {activeFanout && (
              <div className="mt-3 rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-[12.5px] text-stone-700">
                <div className="text-stone-900 font-semibold mb-1">{activeFanout}</div>
                {campaign.fanout.find(f => f.ch === activeFanout)?.tip}
              </div>
            )}
            <div className="mt-5 pt-4 border-t border-stone-200">
              <div className="text-[11px] uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                Platform dependencies
                <Tip body="The platform rails this campaign relies on. A red dependency means it's gating delivery on at least one channel."><Info className="w-3 h-3 text-stone-400 cursor-help" /></Tip>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-2">
                {campaign.deps.map(d => (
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

          {/* Closed-loop signal */}
          <Card
            title="Closed-loop signal"
            subtitle="Customer voice routed to the team that owns the fix · click any signal to see where it goes."
            tip="The bridge to the VoC role. Most VoC programs leak when surface owners can't see the signal — this puts it next to the surfaces that produced it."
          >
            <div className="space-y-2">
              {vocSignals.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setOpenSignal(openSignal === i ? null : i)}
                  className="w-full text-left px-4 py-3 rounded-md border border-stone-200 bg-white hover:border-stone-300 transition"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 text-[11px] text-stone-500">
                      <span className="px-1.5 py-0.5 rounded bg-stone-100 border border-stone-200">{s.kind}</span>
                      <span>{s.product}</span>
                    </div>
                    <span className="text-[11px] text-ember-600 font-medium">→ {s.tag}</span>
                  </div>
                  <div className="text-sm text-stone-800 leading-relaxed">"{s.text}"</div>
                  {openSignal === i && (
                    <div className="mt-3 pt-3 border-t border-stone-200 text-[12px] text-stone-600">
                      <span className="text-stone-500">Routed to:</span>{" "}
                      {s.routedTo.map((r, idx) => (
                        <span key={r} className="text-stone-900 font-medium">
                          {r}{idx < s.routedTo.length - 1 ? " · " : ""}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </Card>

          {/* Contact */}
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

function FilterPill({
  icon: Icon, label, value, options, onChange, tip,
}: { icon: any; label: string; value: string; options: string[]; onChange: (v: string) => void; tip?: string }) {
  return (
    <Tip body={tip || ""}>
      <label className="flex items-center gap-2 px-3 h-9 rounded-md bg-white border border-stone-200 text-[12px] text-stone-700 hover:border-stone-300 cursor-pointer shadow-card">
        <Icon className="w-3.5 h-3.5 text-stone-500" />
        <span className="text-stone-500">{label}</span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent outline-none text-stone-900 cursor-pointer"
        >
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    </Tip>
  );
}

function Kpi({ label, value, sub, tip }: { label: string; value: string; sub: string; tip: string }) {
  return (
    <Tip body={tip}>
      <div className="px-4 py-2.5 rounded-lg bg-white border border-stone-200 min-w-[150px] shadow-card cursor-help">
        <div className="text-[11px] uppercase tracking-wider text-stone-500 flex items-center gap-1">
          {label} <Info className="w-3 h-3 text-stone-300" />
        </div>
        <div className="mt-0.5 text-lg text-stone-900 font-semibold mono">{value}</div>
        <div className="text-[11px] text-stone-500">{sub}</div>
      </div>
    </Tip>
  );
}

function Card({ title, subtitle, right, tip, className = "", children }:
  { title: string; subtitle?: string; right?: ReactNode; tip?: string; className?: string; children: ReactNode }) {
  return (
    <section className={`rounded-xl border border-stone-200 bg-white shadow-card ${className}`}>
      <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="text-[15px] font-semibold text-stone-900 tracking-tight">{title}</h2>
            {tip && <Tip body={tip}><Info className="w-3.5 h-3.5 text-stone-300 cursor-help" /></Tip>}
          </div>
          {subtitle && <p className="text-[12px] text-stone-500 mt-0.5">{subtitle}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Label({ children, tip }: { children: ReactNode; tip?: string }) {
  return (
    <div className="text-[11px] uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
      {children}
      {tip && <Tip body={tip}><Info className="w-3 h-3 text-stone-400 cursor-help" /></Tip>}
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

function AttentionCard({ tone, icon: Icon, title, body, impact }:
  { tone: "opportunity" | "incident" | "risk" | "adoption"; icon: any; title: string; body: string; impact: string }) {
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
          <div className="mt-2 text-[11px] mono text-stone-500">{impact}</div>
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
  const cls = { live: "bg-moss-500", beta: "bg-sky-500", missing: "bg-stone-300", incident: "bg-red-500" }[tone];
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
          <span className="text-[12px] text-stone-700 mono font-medium">{channelLabel} × {cell.product}</span>
          <StatusBadge status={status} />
        </div>
        <button onClick={onClose} className="text-stone-400 hover:text-stone-900 p-1 rounded hover:bg-stone-200" title="Close">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 py-3.5 text-sm">
        <Stat label="Volume"     value={meta?.vol ?? "—"}        tip="Send or impression volume on this surface in the last 7 days." />
        <Stat label="Engagement" value={meta?.engagement ?? "—"} tip="Open rate (email/digest), CTR (banner/push/web push), or acknowledgement rate (modal)." />
        <Stat label="Opt-out"    value={meta?.optOut ?? "—"}     tip="Share of recipients who opted out after delivery. Above 1% triggers a content review." />
        <Stat label="Locales"    value={String(meta?.locales ?? "—")} tip="Number of locales this surface is currently translated into." />
      </div>
      {meta?.note && (
        <div className={`px-4 pb-3 -mt-1 text-[12.5px] ${status === "incident" ? "text-red-700" : status === "missing" ? "text-stone-600" : "text-amber-700"}`}>
          <span className="font-medium">Note · </span>{meta.note}
        </div>
      )}
      {meta?.nextAction && (
        <div className="px-4 pb-3 text-[12px] text-ember-600 font-medium">
          → {meta.nextAction}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, tip }: { label: string; value: string; tip: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-stone-500 flex items-center gap-1">
        {label}
        <Tip body={tip}><Info className="w-3 h-3 text-stone-300 cursor-help" /></Tip>
      </div>
      <div className="mt-0.5 text-stone-900 mono">{value}</div>
    </div>
  );
}

function GovRow({ icon: Icon, label, value, ok, tip }: { icon: any; label: string; value: string; ok: boolean; tip: string }) {
  return (
    <Tip body={tip} placement="top">
      <div className="flex items-center justify-between px-3 py-2 rounded-md bg-white border border-stone-200 cursor-help w-full">
        <div className="flex items-center gap-2 text-[13px] text-stone-800">
          <Icon className="w-3.5 h-3.5 text-stone-500" />
          {label}
        </div>
        <div className={`text-[11.5px] mono ${ok ? "text-moss-600" : "text-amber-700"}`}>{value}</div>
      </div>
    </Tip>
  );
}

function FanoutTile({ ch, state, detail, active, onClick }:
  { ch: string; state: "live" | "qa" | "blocked" | "scheduled"; detail: string; active: boolean; onClick: () => void }) {
  const stateMap = {
    live:      { label: "Live",      cls: "border-moss-400/50 bg-moss-50",  dot: "bg-moss-500" },
    qa:        { label: "In QA",     cls: "border-sky-200 bg-sky-50",        dot: "bg-sky-500" },
    blocked:   { label: "Blocked",   cls: "border-red-200 bg-red-50",        dot: "bg-red-500" },
    scheduled: { label: "Scheduled", cls: "border-stone-200 bg-white",       dot: "bg-stone-400" },
  } as const;
  const m = stateMap[state];
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-lg border px-3.5 py-3 transition ${m.cls} ${active ? "ring-1 ring-ember-500 border-ember-300" : ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="text-sm text-stone-900 font-semibold">{ch}</div>
        <span className="flex items-center gap-1.5 text-[11px] text-stone-600 mono">
          <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} /> {m.label}
        </span>
      </div>
      <div className="text-[12px] text-stone-600 mt-1 leading-snug">{detail}</div>
    </button>
  );
}

function Empty({ body }: { body: string }) {
  return (
    <div className="rounded-md border border-dashed border-stone-200 bg-stone-50/60 px-4 py-6 text-center text-[12.5px] text-stone-500">
      {body}
    </div>
  );
}

function Tip({ body, placement = "top", children }: { body: string; placement?: "top" | "right"; children: ReactNode }) {
  if (!body) return <>{children}</>;
  const positionStyle: React.CSSProperties =
    placement === "right"
      ? { left: "calc(100% + 8px)", bottom: "auto", top: "50%", transform: "translateY(-50%)" }
      : {};
  return (
    <span className="tip">
      {children}
      <span className="tip-body" style={positionStyle}>{body}</span>
    </span>
  );
}

/* ---------- channel previews — the "wow" of the composer ---------- */

function ChannelPreview({ channel, subject, body }: { channel: ChannelKey; subject: string; body: string }) {
  switch (channel) {
    case "email":
      return (
        <PreviewShell label="Email">
          <div className="bg-white">
            <div className="px-3 py-2 border-b border-stone-100 text-[11px] text-stone-500">
              From <span className="text-stone-700">Autodesk &lt;hello@autodesk.com&gt;</span>
            </div>
            <div className="px-3 py-2.5">
              <div className="text-[13px] font-semibold text-stone-900">{subject || "(no subject)"}</div>
              <div className="text-[12px] text-stone-700 leading-relaxed mt-1">{body}</div>
            </div>
          </div>
        </PreviewShell>
      );
    case "banner":
      return (
        <PreviewShell label="In-product banner">
          <div className="px-3 py-2 bg-ember-50 border-l-4 border-ember-500 flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-ember-600 mt-0.5 shrink-0" />
            <div className="text-[12px] text-stone-800 leading-snug flex-1">{body}</div>
            <X className="w-3 h-3 text-stone-400 shrink-0" />
          </div>
        </PreviewShell>
      );
    case "modal":
      return (
        <PreviewShell label="In-product modal">
          <div className="px-3 py-3 bg-white text-center">
            <div className="text-[13px] font-semibold text-stone-900">{subject || "Heads up"}</div>
            <div className="text-[11.5px] text-stone-600 leading-relaxed mt-1.5">{body}</div>
            <div className="mt-2.5 inline-block px-3 py-1 rounded bg-stone-900 text-white text-[11px] font-medium">Got it</div>
          </div>
        </PreviewShell>
      );
    case "push":
      return (
        <PreviewShell label="Mobile push">
          <div className="px-3 py-2 bg-stone-50 border-l-2 border-stone-300">
            <div className="flex items-center gap-1.5 text-[10px] text-stone-500 uppercase tracking-wider">
              <div className="w-3 h-3 rounded-sm bg-stone-900" />
              Autodesk · now
            </div>
            <div className="text-[12px] font-semibold text-stone-900 mt-0.5 truncate">{subject || "Update"}</div>
            <div className="text-[11.5px] text-stone-700 leading-snug line-clamp-2">{body}</div>
          </div>
        </PreviewShell>
      );
    case "webpush":
      return (
        <PreviewShell label="Web push">
          <div className="px-3 py-2 bg-white border-l-2 border-sky-400">
            <div className="text-[10px] text-stone-500 uppercase tracking-wider">autodesk.com</div>
            <div className="text-[12px] font-semibold text-stone-900 mt-0.5 truncate">{subject || "Update"}</div>
            <div className="text-[11.5px] text-stone-700 leading-snug line-clamp-2">{body}</div>
          </div>
        </PreviewShell>
      );
    case "digest":
      return (
        <PreviewShell label="Lifecycle digest">
          <div className="px-3 py-2 bg-white">
            <div className="text-[10px] text-stone-500 uppercase tracking-wider mb-1">This week at Autodesk</div>
            <div className="text-[12px] font-semibold text-stone-900">{subject || "(no subject)"}</div>
            <div className="text-[11.5px] text-stone-600 leading-snug mt-0.5 line-clamp-2">{body}</div>
            <div className="text-[10.5px] text-ember-600 mt-1 font-medium">Read more →</div>
          </div>
        </PreviewShell>
      );
  }
}

function PreviewShell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-md border border-stone-200 bg-white overflow-hidden shadow-card">
      <div className="px-3 py-1.5 bg-stone-50 border-b border-stone-200 text-[10px] uppercase tracking-wider text-stone-500 mono">
        {label}
      </div>
      {children}
    </div>
  );
}
