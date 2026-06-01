# Novrix OS — Design System

> Complete, self-sufficient spec for the Novrix Agency OS — an AI-agent-first internal operating system where humans **supervise by exception**. This document is everything you need to rebuild the UI in any framework. Pair it with the live reference page (`Novrix OS Design System.html`) and the working prototype (`Novrix OS.html`).

**Direction:** "Signal" — calm, instrument-grade, Linear/Stripe energy, with Novrix character (burnt-orange accent, Bricolage display, the Novrix mark). Light + dark. Desktop-first power tool.

---

## 1. Principles

1. **Calm, not busy.** Quiet surfaces, strong hierarchy, one chromatic accent. This handles money + legal docs — it must feel trustworthy and quiet.
2. **Transparency over magic.** Every agent action shows *what it did, why,* and *its confidence*. Never a black box.
3. **Glance-able.** Owners understand status in seconds — big numbers, tabular figures, clear deltas.
4. **Dense where it helps, spacious where it counts.** Tables run rich; decision moments (approvals) get focus and air.
5. **Reversible & audited.** Every automated action is undoable and logged. Trust is the entire product.

**The one idea:** This is *not* a data-entry tool. Agents do the grunt work; people review / approve / edit / reject. The core surfaces are a **review queue**, **glance-able dashboards**, and **light editing surfaces** — not forms.

---

## 2. Color tokens

All colors are CSS custom properties on `:root`, overridden under `:root[data-theme="dark"]`. Never hardcode hex in components — always reference the token.

### Light (default)
| Token | Hex | Use |
|---|---|---|
| `--canvas` | `#FAF9F5` | App background (warm off-white) |
| `--surface` | `#FFFFFF` | Cards, panels, tables, inputs |
| `--surface-2` | `#F4F2EC` | Inset / hover / muted fills |
| `--surface-3` | `#ECE9E0` | Deeper inset, meter tracks |
| `--rail` | `#16130E` | Sidebar (always dark, both themes) |
| `--ink` | `#15110D` | Primary text, primary button surface |
| `--ink-2` | `#36322B` | Secondary text |
| `--mute` | `#79756C` | Meta, captions, labels |
| `--faint` | `#A8A296` | Tertiary / placeholder |
| `--hair` | `#E6E2D7` | Borders, dividers |
| `--hair-2` | `#EFECE3` | Lighter internal dividers |
| `--accent` | `#CC4E1B` | **Burnt orange** — live data, needs-you, CTA |
| `--accent-2` | `#B0420F` | Accent hover / pressed |
| `--accent-soft` | `#F7E9DD` | Accent tint background |
| `--accent-line` | `#E7C6AE` | Accent-tinted border |

### Semantic (desaturated to stay calm)
| Token | Light | Soft (bg) | Use |
|---|---|---|---|
| `--pos` | `#2E7D55` | `--pos-soft` `#E4F0E8` | Paid, healthy, won |
| `--warn` | `#B07A14` | `--warn-soft` `#F5ECD6` | Due, watch, at-capacity |
| `--neg` | `#C0492F` | `--neg-soft` `#F6E4DE` | Overdue, at-risk, reject |
| `--info` | `#2F6AA3` | `--info-soft` `#E4ECF5` | Auto, onboarding (nod to NorthBooks blue) |

### Dark (`:root[data-theme="dark"]`)
`--canvas #14120D` · `--surface #1B1812` · `--surface-2 #221E17` · `--surface-3 #2A251D` · `--rail #100E0A` · `--ink #F3EFE6` · `--ink-2 #D8D2C5` · `--mute #9C9586` · `--faint #6E685C` · `--hair #2C271F` · `--hair-2 #241F19` · `--accent #E2611F` · `--accent-2 #F0792F` · `--accent-soft #2E2014` · `--accent-line #4A3220` · `--pos #57B585` · `--warn #D7A23C` · `--neg #E0795F` · `--info #6BA3D8`.

### Autonomy → semantic mapping
- **Auto** (agent acts on its own) → `--pos` (green)
- **Propose** (agent drafts, you approve) → `--accent` (orange)
- **Needs you / Require-approval** → `--info` (blue)
- **Confidence**: high → `--pos`, med → `--warn`, low → `--neg`

### Accent intensity (optional, via `:root[data-accent]`)
`muted` → `#B65A2E` · `default` → `#CC4E1B` · `vivid` → `#E2540F`.

---

## 3. Typography

Three families, loaded from Google Fonts:
- **Geist** (`--f-ui`) — the entire UI, body, controls. Weights 400/450/500/600.
- **Bricolage Grotesque** (`--f-display`) — display voice: page titles, big numbers, empty-state headlines, doc headings. Weight 600–700. **Use sparingly** — it's the Novrix character.
- **Geist Mono** (`--f-mono`) — eyebrows, labels, IDs, tabular data, timestamps. Weight 400–600.

| Role | Family · weight · size / tracking | Notes |
|---|---|---|
| Page title | Bricolage 600 · 28 / −0.03em | `.ph h1` |
| Display / big number | Bricolage 600 · 30 · `tabular-nums` | `.kpi .k-val` |
| Section / card title | Geist 600 · 15 | `.sec-h h2`, `.wb-head h3` (14) |
| Body | Geist 400 · 14 / 1.5 | base |
| Secondary | Geist 400 · 12.5 · `--mute` | |
| Eyebrow / label | Geist Mono 500 · 10.5 / .12em · UPPERCASE · `--mute` | `.eyebrow` |
| Data / ID | Geist Mono 500 · 11–12 | `.mono` |

Always use `font-variant-numeric: tabular-nums` (`.tnum`) for money and metrics so columns align.

---

## 4. Spacing, radii, elevation

- **Spacing:** 8-pt grid. Scale: 6, 8, 12, 16, 20, 28, 40. Driven by `--gap` (default 20) and `--pad` (default 28). Density tweak changes these: compact → gap 14 / pad 20; spacious → gap 26 / pad 38.
- **Radii:** `--r-sm 6` · `--r-md 9` · `--r-lg 13` · `--r-xl 18` · `--r-pill 999`.
- **Elevation** (tuned low — paper, not balloons):
  - `--e1` `0 1px 2px rgba(20,16,12,.05)` — resting cards
  - `--e2` — hover / raised
  - `--e3` — popovers, sticky docs
  - `--e4` — drawers, modals
  - `--focus` `0 0 0 3px rgba(204,78,27,.22)` — focus ring

---

## 5. Iconography

Single line set, 24×24 viewBox, **1.7px stroke**, rounded caps & joins, `fill:none`, `stroke:currentColor`. Rendered via `NX.icon(name, cls="icon")`. Default `.icon` = 16px; contextual rules size them in buttons (15), nav (18), captions (13). Full name list is in `os/app.js → NX.icons` (nav, agent glyphs, and UI icons like search, bell, plus, check, x, edit, undo, chevrons, sparkle, dollar, trend, clock, mail, file, shield, bolt, etc.). Swap for Lucide/Phosphor in a real codebase — names map closely.

---

## 6. Agents (the roster)

Six named specialist agents do the work. **Avatars are monochrome** (ink rounded-square + the agent's glyph) to stay calm — the *name* is the identity. A small **orange spark** dot means "this one wants you." A pulsing ring = "working now." Agent presentation can switch to a neutral **"System"** voice via Tweaks (`data-agentStyle="neutral"`).

| Agent | Domain | Glyph | Does |
|---|---|---|---|
| **Ledger** | Books | book | Categorizes & reconciles transactions, flags, month-end close |
| **Scout** | Prospecting | radar | Researches & enriches prospects, scores vs ICP, drafts outreach |
| **Quill** | Contracts | pen | Drafts proposals, SOWs, contracts, scope & renewals |
| **Pulse** | CRM | activity | Logs calls/activity, summarizes, sets next steps |
| **Forge** | Delivery | layers | Spins up projects, tasks & assignments on deal-won |
| **Tally** | Billing | receipt | Generates invoices, runs subscriptions, chases AR |

Helpers: `NX.agentAvatar(id, size, {spark, thinking})`, `NX.agentName(id)`, `NX.agentLabel(id)`.

---

## 7. Components

Each component is a set of CSS classes in `os/base.css` (chrome/controls) or `os/components.css` (signature pieces). Render helpers live in `os/app.js`.

### Buttons — `.btn`
Height 36 (sm 30 / lg 42), radius `--r-md`, weight 550. Variants: `.btn-pri` (ink), `.btn-accent` (orange CTA), `.btn-ghost` (bordered, on surface), `.btn-quiet` (text), `.btn-pos` (green). `.btn-icon` square. Disabled → opacity .5.

### Inputs — `.input`, `.select`, `textarea.input`, wrapped in `.field` with mono `<label>`
36px, 1px hair border, focus → accent border + `--focus` ring. `.select` has a custom chevron.

### Chips & badges
- `.chip` — pill, 24px, surface-2 fill. Modifiers `.on` (ink), `.line` (bordered).
- `.badge` — mono, 20px, uppercase. Status modifiers `.pos .warn .neg .info .acc .mute`. Has a `.bdot`. Use `NX.badge(cls, text, dot)`.

### Autonomy badge — `.autonomy.{auto|propose|review}`
Pill with a colored dot-icon + label ("Auto" / "Proposed" / "Needs you"). The **three-way toggle** (settings) is `.aut-toggle` with `<button data-v="auto|propose|review">`. Helper `NX.autonomy(level)`.

### Confidence indicator — `.conf[data-level="high|med|low"]`
Four ascending bars + a `%` value. Subtle by design. Helper `NX.confidence(level, val)`. Hidden when `data-confDisplay="off"`.

### ⭐ Approval card — `.acard` inside `.aq[data-variant]`
**The most-used component.** Anatomy:
- `.acard-top` → `.who` (agent avatar + spark) + `.acard-line` (what the AI did/proposes, with `<b>` emphasis and `.tgt` for the orange client target) + `.acard-meta` (autonomy badge · confidence · timestamp).
- `.acard-why` — reasoning block (mono "WHY" label + sentence).
- `.acard-preview` — the artifact: invoice table, contract `.diff` (add/del rows), task `list`, or `email`. Header `.pv-head` + body `.pv-body`.
- `.acard-actions` — `Why & details` toggle · spacer · **Reject · Edit · Approve**.
- `.acard-stamp` — resolved overlay ("Approved/Edited/Rejected" + **Undo**); shown when `.acard.done`.
- States: `.needs` (orange left-accent border for needs-you), `.resolved`/`.done` (dimmed + stamp).

**Three layouts** (set `data-variant` on `.aq`, switchable per-user):
- `card` — full card with preview always visible.
- `row` — compact triage rows; why/preview hidden until `.expanded`.
- `split` — grid `1fr 300px`; summary left (`.acard-l`), live preview right (`.acard-r`).

Editing opens a **drawer** with the artifact + a "note to {agent}" field; saving = edit-and-approve and logs to the audit trail.

### KPI tile — `.kpi`
Mono label + icon chip, big Bricolage value (with small `.cur` currency), delta (`.k-delta.up/.down`, add `.inverse` when up-is-bad e.g. CAC), and a single-accent sparkline (`NX.spark(data)`).

### Activity feed — `.feed` / `.feed-item`
Connected timeline: agent avatar + vertical line, text with `<b>` agent name and `.tgt` targets, timestamp, and an **Undo** link (or "applied" check). Doubles as the audit log.

### "Working now" banner — `.working`
Accent-soft strip: thinking agent avatar + live status + animated `.wdots`. Used at top of screens where an agent is mid-task.

### Data table — `.tbl` in `.tbl-wrap`
Mono uppercase sticky headers, 13px rows, hover tint, `.num` right-aligns + tabular. Cells: `.cell-id` (logo + name + sub), `.av-stack` (overlapping avatars), `.status-pay.{paid|due|over|draft}`, `.meter`.

### Kanban — `.kanban` / `.kcol` / `.kcard`
Horizontal scroll columns with colored dot + count + sum. Cards are `draggable`; dragging adds `.drag`, valid column gets `.drop-target` (dashed accent). Drag a deal to the **Won** column to trigger the close-to-onboard flow (Quill → Forge → Tally → Pulse), surfaced in a drawer.

### Other primitives
- **Tabs** `.tabs` (segmented) / `.tabs.underline`.
- **Timeline** `.tl` / `.tl-item` (when · node pin · what) — workspace & portal.
- **Meter** `.meter` + `.pos/.warn/.neg`; **Donut** `.donut{--p}`; **Switch** `.switch.on`.
- **Drawer** `.drawer` + `.scrim` via `NX.drawer(title, bodyHTML, footHTML)`.
- **Toast** via `NX.toast(msg, {icon, undo})` — bottom-center, with optional Undo.
- **Empty state** `.empty` (mark + Bricolage headline + copy).

---

## 8. Information architecture

The **client is the spine** — everything about a client lives in one connected workspace.

**Sidebar nav** (dark rail, order): Command Center · Pipeline · Prospecting · Clients · Delivery · — · Billing · Accounting · — · Settings · Client Portal. Counts (e.g. review-queue badge) appear inline. Collapsible to icons.

**Topbar:** sidebar toggle · breadcrumb (page + sub) · global search (⌘K) · **role switcher** · theme toggle · Tweaks · notifications · New.

**Role-based views** — switching role changes the default landing screen and nav emphasis (visibility differs by role):
- **Owner/Admin** → Command Center; sees everything.
- **Account Manager** → Command Center; their accounts, delivery.
- **Specialist** → Delivery; only assigned clients/tasks, no financials.
- **Sales** → Pipeline; prospecting, proposals.
- **Accountant** → Accounting; books, billing.

---

## 9. Screens (priority order)

1. **Command Center** — `working` banner · 4 KPI tiles · review queue (approval cards, filters, batch "approve all high-confidence") · agent activity feed · today's agenda.
2. **Client Workspace** ⭐ — hero (logo, status, AM) · 5 KPIs (retainer, LTV, margin, CAC/ROAS, AR) · connected blocks: agent suggestions, contract & scope (what we do / don't), projects, team & roles, profitability (donut), invoices & subscription, activity timeline. Layouts: `hub` (2-col grid) / `focus` (main + rail).
3. **Pipeline** — deals kanban; drag to **Won** kicks off the automated close-to-onboard flow.
4. **Proposal & Contract builder** — editable line items (contenteditable names, qty/price) · terms · **live document preview** (sticky) · send for e-signature.
5. **Delivery** — task board (drag between to-do/progress/review/done) + **team capacity/utilization** view (per-person load bars, over-capacity flags, Forge rebalance suggestions).
6. **Prospecting** — `working` banner · funnel stats · sequence builder (steps, approve batch sends) · reply inbox (agent-drafted replies flagged for approval) · enriched prospect table (ICP score).
7. **Billing** — stat strip · `working` banner · invoices table (filter by status) · AR-chase drawer (agent-drafted, money-tone → needs approval).
8. **Accounting** — NorthBooks engine: transactions (Ledger-categorized, "proposed" need confirm) · month-end close · profitability by client.
9. **Settings: AI Autonomy** — per-action **Auto / Propose / Approve** toggle · confidence-threshold slider · team & roles (visibility per role) · integrations · audit log.
10. **Client Portal** — lightweight companion: branded header, headline metrics, work to approve, project progress, invoices to pay, the Novrix team. Calmer and simpler than the internal app.

---

## 10. Interactions & behavior

- **Approve / Edit / Reject** — resolving an approval card stamps it and fires a toast with **Undo**; the nav review count decrements. Edit opens a drawer (edit-then-approve).
- **Batch approve** — "Approve all high-confidence" resolves eligible cards in a quick stagger.
- **Drag-to-Won** — pipeline drop on Won opens the automated-flow drawer (agents prep contract/project/invoice; each lands in the queue, nothing auto-sends).
- **Role switch** — re-renders the rail + lands on that role's home; visibility changes.
- **Theme** — `data-theme` on `:root`; instant. Persisted.
- **Tweaks panel** — live controls (persisted to `localStorage`): theme, density, accent intensity, agent presentation (named/neutral), confidence on/off, approval-queue layout (card/row/split), workspace layout (hub/focus). Keyboard `t` toggles it.
- **Transitions** — 120–180ms ease for hovers; drawer 260ms `cubic-bezier(.4,0,.2,1)`; **never animate opacity from 0 to reveal core content** (use transform-only entrances so content can't get stuck invisible).
- **Undo / audit** — every agent action is reversible and appears in the audit log (Settings).

---

## 11. Accessibility

Light + dark both meet contrast on text/`--ink` over surfaces. Focus ring (`--focus`) on every interactive element via `:focus-visible`. Hit targets ≥ 32px (controls 36). Status is never color-only — pair dots/badges with text. Tabular numerals for scannable figures.

---

## 12. File / code structure (prototype)

```
Novrix OS.html                 # app shell: rail + topbar + <main.page>, loads everything
Novrix OS Design System.html   # this system, rendered live
os/
  base.css        # tokens (light+dark), reset, type utils, shell, rail, topbar, buttons, inputs, chips, badges, tweaks panel
  components.css   # agent avatar, autonomy, confidence, approval card (+variants), KPI, feed, table, kanban, tabs, timeline, drawer, toast, donut, switch
  screens.css      # per-screen layout grids
  ds.css           # design-system page chrome only
  data.js          # the world: agents, people, clients, queue, feed, kpis, pipeline + NX.fmt helpers
  app.js           # NX namespace: icons, render helpers, state/persistence, router, rail, topbar, role switcher, tweaks, toast, drawer
  ds.js            # renders the design-system page examples
  screen-*.js      # one file per screen; each calls NX.registerScreen(id, {title, sub, render(root)})
```

**Architecture:** a tiny hash router. `NX.registerScreen(id, def)` registers a screen; `NX.go(id)` renders `def.render(rootEl)` into `.page-in`. Shared state in `NX.state` (persisted). All component markup is produced by helper functions — port these to your framework's components, keep the class names (or map them to your styling solution).

**Note:** these HTML/CSS/JS files are a **design reference** — a faithful prototype of look & behavior. Rebuild them in your target stack (React/Vue/etc.) using its component patterns; the tokens, class structures, and helper signatures above are the contract.
