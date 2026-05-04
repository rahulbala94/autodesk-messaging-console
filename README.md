# Autodesk Messaging Surfaces Console

Working prototype built by Rahul B for the **Principal PM, Messaging Surfaces & Enablement** application at Autodesk (req. **26WD95510**). Repurposable for the **Senior PM, Voice of the Customer** role (req. **26WD96615**) with a one-paragraph reframing.

---

## Run locally

```bash
cd autodesk-messaging-console
npm install
npm run dev
```

Then open the printed `http://localhost:5173`.

## Deploy to Vercel

```bash
npm i -g vercel        # if you don't have it
vercel                 # follow prompts; framework auto-detected
vercel --prod          # promote the preview to a real URL
```

You'll get a URL like `autodesk-messaging-console-rahulb.vercel.app`. **Use that URL in the email** — interviewers click links, they don't unzip code.

---

## What this is, in one paragraph

A single-page interactive prototype of the internal tool the Principal PM, Messaging Surfaces would actually use. It surfaces:

- **Channel × Product coverage matrix** — every messaging surface (email, in-product banner, modal, push, web push, lifecycle digest) across Fusion, AutoCAD, Revit, Maya, Construction Cloud, Forma, with status (live / beta / missing / incident).
- **Today's queue** — PM-curated attention items ranked by reach × revenue × trust risk, not metric-spam.
- **Unified message composer** with a real-time **governance rail** (PII scan, brand voice, consent, frequency cap, locale coverage, A/B slot).
- **Active campaign orchestration** showing fan-out across channels and dependencies on platform rails (personalization, experimentation, preference center, analytics, translation pipeline).
- **Closed-loop signal** — VoC themes (AI-clustered) and routed customer signals from NPS, in-product feedback, and support tickets. *This is the bridge to the VoC role.*

All data is illustrative; assumptions tagged `[est.]` so the recruiter can tell what's grounded vs. inferred.

---

## How to send it

### Email — primary application (Principal, Messaging Surfaces · 26WD95510)

**Subject:** Principal PM, Messaging Surfaces (26WD95510) — applied, with a working prototype

> Hi team,
>
> I'm applying for the Principal PM, Messaging Surfaces & Enablement role and rather than send a resume cold, I built a working prototype of how I'd think about the messaging surfaces console at Autodesk.
>
> Live demo: [paste Vercel URL]
>
> Three ideas inside it:
>
> • A Channel × Product coverage matrix (Email, in-product banner, modal, push, web push, lifecycle digest × Fusion, AutoCAD, Revit, Maya, Construction Cloud, Forma) that surfaces gaps in the open — multi-channel multi-product scale made tangible, not narrated
> • A unified composer with a write-time governance rail (PII, consent, frequency caps, locale coverage) — the platform philosophy of "author once, govern at write-time, fan out to channels" made interactive
> • A closed-loop signal panel with AI-clustered VoC themes wired to specific campaigns and surfaces — Messaging and Voice-of-Customer in one view, because most VoC programs leak when the surface owners can't see the signal
>
> Data is synthetic. It's a thinking artifact, not a finished product.
>
> A bit about me: I'm a PM at Contentstack on the Visual Experience platform (Studio, Live Preview, Visual Builder) — the composable-DXP authoring layer for content, used by enterprise teams that need governance, locale fan-out, and AI-assisted drafting at scale. Same shape of problem the Messaging Surfaces seat is solving, applied to comms instead of content. Before Contentstack, five years across ShareChat, Lokal, and Asianet building consumer products at operational scale for Indian users. Based in Bengaluru.
>
> Resume attached. Would love a chat whenever it works for you, thank you for taking the time.
>
> Thanks,
> Rahul B
> +91 82202 55545 · linkedin.com/in/rahul-bala

### Email — adjacent role (Senior PM, VoC · 26WD96615)

Same template, swap the second & third bullets and the bio framing:

> Three ideas inside it:
>
> • A Channel × Product coverage matrix that shows where customer signal is being generated but not received (e.g., Construction Cloud APAC has no Hindi push surface) — the listening posts laid out in one view
> • A closed-loop signal panel with AI-clustered VoC themes (notification fatigue, feature confusion, locale gaps) wired to specific campaigns, with routed actions to Product, CS, and the authoring team — the "closed loop" treated as a system, not a research artifact
> • A write-time governance rail that lets feedback shape what gets sent next, not just what gets reported — VoC as an upstream input, not a downstream report

> A bit about me: I'm a PM at Contentstack on the Visual Experience platform — closed-loop feedback at platform scale. At ShareChat I shipped a creator-feedback loop that took query turnaround from 7 days to 2 days across 50M users. At Asianet I rebuilt the CMS 0→1 and integrated AI into editorial workflows, 3× output. Same closed-loop pattern, different domains.

---

## Interview talking points

Lead with these. Don't recite the prototype — let them click through it.

**1. Why I built a console, not a deck.**
> "Decks describe the system. Consoles *are* the system. The Principal PM in this seat ships capabilities, not narratives — so the artifact should be a capability, not a narrative about one."

**2. The closest thing I've shipped to this role.**
> "Contentstack Studio is a composable authoring surface for content. Messaging Surfaces is a composable authoring surface for comms. Same shape: write-time governance, locale fan-out, template + workflow primitives, AI-assisted drafting, integration with personalization and analytics rails. I went 0→1 on Studio, drove its EA GTM, and built the company's first product-adoption baseline. The Autodesk seat would re-use the same playbook on the messaging side of the DXP."

**3. The one decision I'd push hardest in week one.**
> "Move governance from send-time to write-time. Most messaging stacks let authors compose anything, then block at send. That generates trust debt — authors are confused about what's deliverable, audience numbers lie, and incidents (like the Maya frequency-cap breach in the prototype) sneak through. Write-time governance turns the platform into a co-author, not a gate."

**4. AI fluency, concrete.**
> "I've integrated AI into authoring workflows three times: Asianet's CMS (3× editorial output), ShareChat Creator Hub (50M users), and now Contentstack — where I vibe-code prototypes to compress design cycles from weeks to days. The prototype's Compose-with-AI panel and the AI-clustered VoC themes are the same pattern I've shipped before, not a hypothesis."

**5. The VoC bridge (if asked).**
> "VoC programs fail when they're a research function. The prototype shows it as a system: signals classified, routed to surface owners, with action queues. The ShareChat creator-feedback loop I shipped — query turnaround 7d → 2d — is the same pattern at smaller scale."

**6. What I don't know yet.**
> "Autodesk's existing platform inventory — what already exists in the personalization service, what governance is already enforced, what the authoring tool of record is, the state of the consent + preference layer per region. The first 30 days are listening. The prototype is a hypothesis; the first month rewrites it against reality."

---

## File map

```
autodesk-messaging-console/
├─ src/App.tsx          — the whole prototype, ~700 LOC, single file
├─ src/index.css        — minimal Tailwind setup
├─ src/main.tsx         — entry point
├─ index.html           — page shell
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.ts
└─ package.json
```

If a recruiter asks "did Claude help write this," the honest answer is "yes, I paired with it — same way I prototype with AI in my day job at Contentstack. The judgment about *what* to build, *why* it maps to this role, and which assumptions to flag is mine; the implementation is faster because of the tooling."
