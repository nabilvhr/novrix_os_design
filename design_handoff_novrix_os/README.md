# Handoff: Novrix OS — Agency Operating System

## Overview
**Novrix OS** is an internal operating system for a performance-marketing agency that runs the entire client lifecycle in one place: *prospect → close → contract → onboard → deliver → bill → profit.* It combines CRM, accounting, contracts, project/delivery management and an automated prospecting engine.

The defining idea: **this is not a data-entry tool. AI agents do the grunt work; people supervise by exception.** Six named agents (Ledger, Scout, Quill, Pulse, Forge, Tally) keep the books, log CRM activity, research prospects, draft contracts, set up projects and generate invoices. The human's job is to **review, approve, edit, or reject** — and to focus on selling and delivering. Every agent action is transparent (what it did, why, confidence), reversible, and audited.

## About the design files
The files in this bundle are **design references created in HTML/CSS/JS** — a faithful, interactive prototype showing the intended look and behavior. **They are not production code to copy directly.** The task is to **recreate these designs in your target codebase** (React, Vue, SwiftUI, etc.) using its established patterns, component library and state management. If no environment exists yet, choose the most appropriate framework and implement there.

What to keep as the contract:
- **Design tokens** and **component class structures** in `DESIGN-SYSTEM.md` (the full spec — read it first).
- **Component anatomy & states** (especially the Approval Card, Autonomy badge, Confidence indicator, Agent avatar, Activity feed).
- **Interaction behavior** (approve/edit/reject + undo, drag-to-Won automation, role-based visibility, tweakable layouts).

## Fidelity
**High-fidelity.** Final colors, typography, spacing, radii, elevation and interactions are all resolved. Rebuild the UI pixel-faithfully using your codebase's libraries — but treat the *tokens* (not the literal hex) as the source of truth, so theming (light/dark) and density work cleanly.

## Where to start
1. **`DESIGN-SYSTEM.md`** — the complete system: principles, color tokens (light + dark), type scale, spacing/radii/elevation, icon set, the agent roster, and every component with its classes, anatomy and states. This is self-sufficient.
2. **`Novrix OS Design System.html`** — open in a browser: the system rendered live (toggle light/dark top-right). Your visual ground truth for each component.
3. **`Novrix OS.html`** — the working connected prototype. Click through all 10 screens, switch roles (topbar), open Tweaks, drag deals/tasks, approve/reject cards. This is the behavioral ground truth.

## Screens
Full per-screen breakdown (layout, components, copy) is in `DESIGN-SYSTEM.md §9`. In priority order:

1. **Command Center** — the AI review queue (approval cards), KPIs (cash, pipeline, AR, utilization), live agent activity feed, today's agenda. *The flagship.*
2. **Client Workspace** — one connected hub per client: profile, contract & scope, projects, team & roles, subscription, invoices, profitability, activity timeline. Two layouts (hub / focus). *The most important screen.*
3. **Pipeline** — deals kanban; drag to **Won** kicks off the automated close-to-onboard flow.
4. **Proposal & Contract builder** — line-item builder, terms, live document preview, send for signature.
5. **Delivery** — task board + team capacity/utilization (many people ↔ many clients).
6. **Prospecting** — import, enriched/scored prospects, sequence builder, reply inbox.
7. **Billing** — invoices, subscriptions, payment status, AR chase (agent-drafted, needs approval).
8. **Accounting** — the NorthBooks books engine: transactions, month-end close, profitability by client.
9. **Settings: AI Autonomy** — per-action Auto/Propose/Approve toggle, confidence threshold, team & roles, integrations, audit log.
10. **Client Portal** — lightweight client-facing companion: progress, work to approve, invoices to pay.

## Interactions & behavior
See `DESIGN-SYSTEM.md §10` for the full list. Highlights:
- **Approve / Edit / Reject** on every approval card → optimistic resolve, stamped state, toast with **Undo**, review-count decrement. Edit opens a drawer (edit-then-approve).
- **Drag-to-Won** in Pipeline → opens the automated-flow drawer (Quill drafts contract, Forge builds the project, Tally queues the invoice, Pulse creates the workspace) — each step lands in the review queue; nothing auto-sends.
- **Role switch** (topbar) → re-renders nav and changes default screen + visibility.
- **Tweaks panel** → live, persisted: theme, density, accent intensity, agent presentation (named/neutral), confidence display, approval-queue layout (card/row/split), workspace layout (hub/focus).
- **Theme** → `data-theme="dark"` on the root; all tokens flip.

## State management
Minimal, app-level. Port `os/data.js` to your data layer (it holds agents, people, clients, the approval queue, activity feed, KPIs, pipeline). UI state to model: current route, current role, theme/density/accent/agent-style/layout prefs (persist these), per-card resolution status (open/approved/edited/rejected + undo), drag state for kanban/tasks, drawer/toast presence. In the prototype this lives in `NX.state` (persisted to `localStorage`) and per-screen module state.

## Design tokens
Complete token tables (light + dark, with hex) are in `DESIGN-SYSTEM.md §2–4`. Summary: warm off-white canvas, near-black ink, single **burnt-orange** accent (`#CC4E1B`), desaturated semantics (pos/warn/neg/info). Type: Geist (UI) + Bricolage Grotesque (display) + Geist Mono (data). 8-pt spacing; radii 6/9/13/18/pill; four low elevations.

## Assets
- **Fonts:** Geist, Bricolage Grotesque, Geist Mono (Google Fonts).
- **Logo / mark:** the Novrix mark is CSS-drawn (orange circle ∩ ink square) — SVG sources in the main project's `brand/` folder (`novrix-mark.svg`, `novrix-lockup.svg`). The wordmark is Bricolage 700 with a −8°-rotated orange `v`.
- **Icons:** an inline line set (`os/app.js → NX.icons`); swap for Lucide/Phosphor in production — names map closely.
- No raster images required; agent avatars and client logos are generated (glyph / initials + color).

## Files in this bundle
```
DESIGN-SYSTEM.md                 ← read first: the full spec
Novrix OS Design System.html     ← live component reference (open in browser)
Novrix OS.html                   ← working connected prototype (open in browser)
os/
  base.css         tokens (light+dark), reset, shell, rail, topbar, controls
  components.css   approval card, autonomy, confidence, agent, feed, KPI, table, kanban, …
  screens.css      per-screen layout grids
  ds.css / ds.js   design-system page only
  data.js          the mock data world
  app.js           NX namespace: icons, render helpers, router, state, tweaks, drawer, toast
  screen-*.js      one module per screen (NX.registerScreen)
```

Open either HTML file directly in a browser — no build step.
