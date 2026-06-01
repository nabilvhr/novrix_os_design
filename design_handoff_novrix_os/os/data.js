/* =====================================================
   NOVRIX OS — Mock data world
   One consistent agency: clients, people, agents, queue
   ===================================================== */
window.NX = window.NX || {};

/* ---------- AGENTS (named specialists) ---------- */
NX.agents = {
  ledger: { id:"ledger", name:"Ledger", role:"Books",      icon:"book",    blurb:"Keeps the books — categorizes, reconciles, flags." },
  scout:  { id:"scout",  name:"Scout",  role:"Prospecting", icon:"radar",   blurb:"Researches & enriches prospects, drafts outreach." },
  quill:  { id:"quill",  name:"Quill",  role:"Contracts",   icon:"pen",     blurb:"Drafts proposals, contracts, scope & renewals." },
  pulse:  { id:"pulse",  name:"Pulse",  role:"CRM",         icon:"activity",blurb:"Logs activity, summarizes calls, sets next steps." },
  forge:  { id:"forge",  name:"Forge",  role:"Delivery",    icon:"layers",  blurb:"Spins up projects, tasks & assignments." },
  tally:  { id:"tally",  name:"Tally",  role:"Billing",     icon:"receipt", blurb:"Generates invoices, chases AR, runs subscriptions." },
};

/* ---------- PEOPLE / TEAM ---------- */
NX.people = {
  nabil:   { id:"nabil",   name:"Nabil Vohra",     initials:"NV", role:"Owner / Admin",     color:"#CC4E1B", cap:0.7 },
  amar:    { id:"amar",    name:"Amardeep Pal",    initials:"AP", role:"Account Manager",   color:"#2F6AA3", cap:0.86 },
  elise:   { id:"elise",   name:"Élise Tremblay",  initials:"ET", role:"Account Manager",   color:"#2E7D55", cap:0.62 },
  sasha:   { id:"sasha",   name:"Sasha Levin",     initials:"SL", role:"Sales",             color:"#7A4FB0", cap:0.5 },
  priya:   { id:"priya",   name:"Priya Raman",     initials:"PR", role:"Specialist · Google Ads", color:"#B07A14", cap:0.94 },
  diego:   { id:"diego",   name:"Diego Santos",    initials:"DS", role:"Specialist · Design", color:"#1F8A7A", cap:0.78 },
  tom:     { id:"tom",     name:"Tom Becker",      initials:"TB", role:"Specialist · Video", color:"#C0492F", cap:0.45 },
  mara:    { id:"mara",    name:"Mara Voss",       initials:"MV", role:"Accountant",        color:"#56607A", cap:0.68 },
};

/* ---------- ROLES (persona views) ---------- */
NX.roles = {
  "Owner / Admin":   { home:"command", nav:["command","pipeline","prospecting","clients","delivery","billing","accounting","settings"] },
  "Account Manager": { home:"command", nav:["command","clients","delivery","pipeline","billing","prospecting"] },
  "Specialist":      { home:"delivery", nav:["delivery","clients","command"] },
  "Sales":           { home:"pipeline", nav:["pipeline","prospecting","clients","command"] },
  "Accountant":      { home:"accounting", nav:["accounting","billing","clients","command"] },
};

/* ---------- CLIENTS ---------- */
NX.clients = [
  { id:"golime",  name:"Go Lime",          kind:"DTC · App",        logo:"GL", color:"#3FA34D", mrr:32000, am:"amar",  team:["priya","diego","tom"], health:"good", margin:0.58, ar:0,     status:"Active",   since:"2024-02", cac:290,  roas:4.1, tags:["Performance","Attribution","Creative"] },
  { id:"maple",   name:"Maple Field HVAC", kind:"Home Services",    logo:"MF", color:"#2F6AA3", mrr:4500,  am:"elise", team:["priya"],               health:"good", margin:0.44, ar:4500,  status:"Onboarding",since:"2026-05", cac:118,  roas:3.2, tags:["Local","Google Ads","LSA"] },
  { id:"cedar",   name:"Cedar & Co.",      kind:"DTC · Home Goods", logo:"C&", color:"#9A6B3F", mrr:14500, am:"amar",  team:["diego","tom"],         health:"watch",margin:0.39, ar:0,     status:"Active",   since:"2025-01", cac:41,   roas:2.8, tags:["Meta","Creative","Email"] },
  { id:"bright",  name:"BrightPath Dental",kind:"Home Services",    logo:"BP", color:"#1F8A7A", mrr:6200,  am:"elise", team:["priya"],               health:"good", margin:0.51, ar:0,     status:"Active",   since:"2025-06", cac:64,   roas:3.9, tags:["Local","Google Ads"] },
  { id:"north",   name:"North Forge Outdoors",kind:"DTC · Ecommerce",logo:"NF",color:"#56607A", mrr:9800,  am:"amar",  team:["diego","priya"],       health:"good", margin:0.47, ar:0,     status:"Onboarding",since:"2026-05", cac:38,   roas:3.4, tags:["Meta","TikTok","Creative"] },
  { id:"harbour", name:"Harbour Plumbing", kind:"Home Services",    logo:"HP", color:"#C0492F", mrr:3800,  am:"elise", team:["priya"],               health:"risk", margin:0.33, ar:7200,  status:"At risk",  since:"2024-11", cac:96,   roas:2.1, tags:["Local","LSA"] },
  { id:"lumen",   name:"Lumen Skincare",   kind:"DTC · Beauty",     logo:"LS", color:"#B07A14", mrr:18500, am:"amar",  team:["diego","tom","priya"], health:"good", margin:0.55, ar:0,     status:"Active",   since:"2024-08", cac:52,   roas:3.6, tags:["Meta","Creative","Influencer"] },
  { id:"verde",   name:"Verde Lawn Co.",   kind:"Home Services",    logo:"VL", color:"#2E7D55", mrr:5200,  am:"elise", team:["priya"],               health:"watch",margin:0.41, ar:1300,  status:"Active",   since:"2025-09", cac:73,   roas:3.0, tags:["Local","Google Ads","Seasonal"] },
];
NX.clientById = id => NX.clients.find(c => c.id === id);

/* ---------- APPROVAL QUEUE ---------- */
/* level: auto | propose | review (require-approval) · conf: high|med|low */
NX.queue = [
  { id:"q1", agent:"tally", level:"propose", conf:"high", confVal:96, time:"2m ago", client:"maple", status:"open",
    line:'Drafted the <b>May retainer invoice</b> for <span class="tgt">Maple Field HVAC</span> — <b>$4,500</b>, due Jun 15.',
    why:"Onboarding completed May 28; retainer terms in the signed contract trigger first invoice on the 1st. Amounts match the agreed scope.",
    preview:{ type:"invoice", title:"INV-2026-014 · Draft", rows:[["Performance media retainer — May","$4,500.00"],["Setup & audit (one-time)","included"],["Subtotal","$4,500.00"],["GST/HST (13%)","$585.00"],["Total due","$5,085.00"]] } },

  { id:"q2", agent:"quill", level:"review", conf:"med", confVal:74, time:"18m ago", client:"cedar",
    line:'Prepared a <b>renewal + scope change</b> for <span class="tgt">Cedar & Co.</span> — adds Email & Lifecycle, <b>+$1,500/mo</b>.',
    why:"Retainer ends Jun 30. AM notes from last QBR flagged email as an upsell. Scope language drafted from the master template; new pricing needs your sign-off before it goes to the client.",
    preview:{ type:"diff", title:"Scope · redline", diff:[["add","Monthly retainer","$14,500 → $16,000"],["add","+ Email & Lifecycle","Klaviyo flows, 4 campaigns/mo"],["del","Term","Month-to-month"],["add","Term","6-month, auto-renew"]] }, status:"open" },

  { id:"q3", agent:"scout", level:"propose", conf:"high", confVal:91, time:"34m ago", client:null,
    line:'Found <b>38 new prospects</b> matching the <span class="tgt">capital-backed home services</span> ICP — enriched & scored.',
    why:"Pulled from the latest import + LinkedIn signals. 12 are series-A backed, 9 changed marketing leadership in the last 90 days. Ready to push the top 20 into the 'Operator outreach' sequence.",
    preview:{ type:"list", title:"Top matches", items:["Atlas Garage Doors — Series A · new CMO","Rivet Roofing — PE-backed · hiring growth","ClearFlow Plumbing — 4 locations · scaling"] }, status:"open" },

  { id:"q4", agent:"forge", level:"propose", conf:"high", confVal:88, time:"1h ago", client:"north",
    line:'Set up the <b>onboarding project</b> for <span class="tgt">North Forge Outdoors</span> — 3 workstreams, 14 tasks, assignments drafted.',
    why:"Deal moved to Won yesterday. Template = 'DTC ecommerce onboarding'. Assigned Diego (creative) and Priya (paid) based on current capacity and category fit.",
    preview:{ type:"list", title:"Workstreams", items:["Account & tracking setup — Priya · 4 tasks","Creative kickoff — Diego · 6 tasks","Channel launch plan — Priya · 4 tasks"] }, status:"open" },

  { id:"q5", agent:"tally", level:"review", conf:"med", confVal:69, time:"2h ago", client:"harbour",
    line:'<span class="tgt">Harbour Plumbing</span> is <b>32 days overdue</b> on <b>$7,200</b> — drafted a firm-but-friendly AR chase.',
    why:"Second reminder already sent. Account flagged at-risk. This draft proposes a payment-plan option to protect the relationship — sending money-tone messages always needs your approval.",
    preview:{ type:"email", title:"To: accounts@harbourplumbing.ca", body:"Hi Dana — following up on invoice INV-2026-002 ($7,200), now 32 days past due. We'd like to keep things on track — would a 2-instalment plan over June help? Happy to set it up today." }, status:"open" },

  { id:"q6", agent:"pulse", level:"auto", conf:"high", confVal:97, time:"3h ago", client:"bright",
    line:'Logged the <b>discovery call</b> with <span class="tgt">BrightPath Dental</span> and set 2 next steps.',
    why:"Auto-logged from the connected calendar + call transcript. Summary, action items and a follow-up task assigned to Élise. Shown here for transparency — already applied, undo anytime.",
    preview:{ type:"list", title:"Next steps", items:["Send Q3 localized creative samples — due Fri","Confirm LSA budget increase — Élise"] }, status:"open" },

  { id:"q7", agent:"scout", level:"review", conf:"low", confVal:48, time:"4h ago", client:null,
    line:'A prospect replied asking about <b>pricing</b> — drafted a reply, but <b>I\'m not confident</b> on the number.',
    why:"Reply mentions a competitor quote and a tight budget. Pricing for this segment isn't in my playbook and the ask is ambiguous — low confidence, routing to you rather than guessing.",
    preview:{ type:"email", title:"Re: Quick question on retainers", body:"Thanks for the note! Our performance retainers typically start at $4,500/mo… [needs your pricing call — competitor quoted $3,000, budget unclear]" }, status:"open" },

  { id:"q8", agent:"ledger", level:"propose", conf:"high", confVal:93, time:"5h ago", client:"golime",
    line:'Ready to <b>close the books</b> for <span class="tgt">Go Lime</span> — May reconciled, 2 items need a category.',
    why:"All bank + Stripe transactions matched except 2 ambiguous vendor charges. Proposed categories with 93% confidence; approve to post the month-end close.",
    preview:{ type:"diff", title:"Uncategorized → proposed", diff:[["add","ADOBE *CREATIVE","Software & Tools"],["add","UPWORK *5512","Contractor — Creative"]] }, status:"open" },
];

/* ---------- AGENT ACTIVITY FEED (audit-style) ---------- */
NX.feed = [
  { agent:"ledger", time:"2m ago",  text:'Categorized <b>14 transactions</b> for <span class="tgt">Go Lime</span>', undo:true },
  { agent:"pulse",  time:"11m ago", text:'Updated the deal stage for <span class="tgt">Rivet Roofing</span> → <b>Qualified</b>', undo:true },
  { agent:"tally",  time:"24m ago", text:'Sent the <b>April invoice</b> to <span class="tgt">Lumen Skincare</span> — <b>$18,500</b>', undo:false },
  { agent:"scout",  time:"38m ago", text:'Enriched <b>38 prospects</b> and scored against ICP', undo:true },
  { agent:"forge",  time:"1h ago",  text:'Created <b>14 onboarding tasks</b> for <span class="tgt">North Forge Outdoors</span>', undo:true },
  { agent:"quill",  time:"1h ago",  text:'Generated a <b>QBR deck</b> for <span class="tgt">Cedar & Co.</span>', undo:true },
  { agent:"pulse",  time:"2h ago",  text:'Logged a call + summary for <span class="tgt">BrightPath Dental</span>', undo:true },
  { agent:"ledger", time:"3h ago",  text:'Reconciled the <b>Stripe payout</b> for <span class="tgt">Go Lime</span>', undo:false },
  { agent:"tally",  time:"5h ago",  text:'Marked <span class="tgt">Harbour Plumbing</span> invoice <b>overdue</b> and queued a chase', undo:true },
];

/* ---------- KPIs (command center) ---------- */
NX.kpis = [
  { label:"Cash on hand", val:"284,300", cur:"$", delta:"+6.2%", dir:"up", foot:"vs last month", spark:[18,20,19,22,24,23,26,28] },
  { label:"Pipeline (open)", val:"412,000", cur:"$", delta:"+18%", dir:"up", foot:"23 deals · weighted", spark:[12,14,13,17,19,22,21,26] },
  { label:"AR outstanding", val:"21,000", cur:"$", delta:"$7.2K overdue", dir:"down", inverse:true, foot:"3 invoices late", spark:[8,10,14,12,16,18,20,21] },
  { label:"Team utilization", val:"71", cur:"", suffix:"%", delta:"healthy", dir:"up", foot:"8 people · 56 active tasks", spark:[60,64,62,68,70,69,72,71] },
];

/* ---------- PIPELINE (deals) ---------- */
NX.pipeline = {
  stages:[
    { id:"lead",     name:"Lead",        color:"#A8A296" },
    { id:"qualified",name:"Qualified",   color:"#2F6AA3" },
    { id:"proposal", name:"Proposal",    color:"#B07A14" },
    { id:"negotiation",name:"Negotiation",color:"#CC4E1B" },
    { id:"won",      name:"Won",         color:"#2E7D55" },
  ],
  deals:[
    { id:"d1", co:"Atlas Garage Doors", logo:"AG", color:"#56607A", val:78000, stage:"qualified", owner:"sasha", kind:"Home Services", age:"3d", note:"Series A · new CMO", tags:["ICP","Warm"] },
    { id:"d2", co:"Rivet Roofing",      logo:"RR", color:"#C0492F", val:120000,stage:"qualified", owner:"sasha", kind:"Home Services", age:"5d", note:"PE-backed · 8 locations", tags:["ICP","Hot"] },
    { id:"d3", co:"ClearFlow Plumbing", logo:"CF", color:"#2F6AA3", val:54000, stage:"lead",      owner:"sasha", kind:"Home Services", age:"1d", note:"Inbound — LinkedIn", tags:["New"] },
    { id:"d4", co:"Brightside Solar",   logo:"BS", color:"#B07A14", val:96000, stage:"proposal",  owner:"nabil", kind:"Home Services", age:"8d", note:"Proposal sent Tue", tags:["Hot"] },
    { id:"d5", co:"Wildgrain Foods",    logo:"WG", color:"#9A6B3F", val:60000, stage:"proposal",  owner:"sasha", kind:"DTC", age:"6d", note:"Quill drafting v2", tags:["DTC"] },
    { id:"d6", co:"Peak & Pine",        logo:"PP", color:"#2E7D55", val:42000, stage:"negotiation",owner:"nabil",kind:"DTC", age:"12d", note:"Redlines back", tags:["DTC","Close"] },
    { id:"d7", co:"Harbor Coffee Co.",  logo:"HC", color:"#1F8A7A", val:36000, stage:"lead",      owner:"sasha", kind:"DTC", age:"2d", note:"Cold — sequence 2", tags:["New"] },
    { id:"d8", co:"Summit HVAC Group",  logo:"SH", color:"#56607A", val:144000,stage:"negotiation",owner:"nabil",kind:"Home Services", age:"15d", note:"Final terms", tags:["Hot","Close"] },
    { id:"d9", co:"North Forge Outdoors",logo:"NF",color:"#56607A", val:117600,stage:"won",       owner:"amar",  kind:"DTC", age:"1d", note:"Won — onboarding live", tags:["Won"] },
  ],
};

NX.fmt = n => "$" + n.toLocaleString("en-US");
NX.fmtK = n => n >= 1000 ? "$" + (n/1000).toFixed(n%1000?1:0) + "K" : "$" + n;
