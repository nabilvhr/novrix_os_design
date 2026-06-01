/* =====================================================
   NOVRIX OS — App core
   icons · helpers · router · shell · tweaks
   ===================================================== */
window.NX = window.NX || {};

/* ---------------- ICONS (24x24, stroke) ---------------- */
NX.icons = {
  // nav
  command:"<path d='M3 12h4l2-7 4 14 2-7h6'/>",
  pipeline:"<rect x='3' y='4' width='6' height='16' rx='1.5'/><rect x='10.5' y='4' width='6' height='10' rx='1.5'/><rect x='18' y='4' width='3' height='16' rx='1.5'/>",
  prospecting:"<circle cx='11' cy='11' r='7'/><path d='M21 21l-4.3-4.3'/><path d='M11 8v6M8 11h6'/>",
  clients:"<path d='M3 20a7 7 0 0 1 14 0'/><circle cx='10' cy='8' r='3.5'/><path d='M16 11a3 3 0 0 0 0-6'/><path d='M21 20a6 6 0 0 0-4-5.6'/>",
  delivery:"<rect x='3' y='4' width='7' height='7' rx='1.5'/><rect x='14' y='4' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='6' rx='1.5'/><rect x='14' y='14' width='7' height='6' rx='1.5'/>",
  billing:"<rect x='3' y='5' width='18' height='14' rx='2'/><path d='M3 10h18'/><path d='M7 15h4'/>",
  accounting:"<path d='M4 4h16v16H4z'/><path d='M8 4v16M4 9h4M4 14h4'/><path d='M12 9h5M12 13h5'/>",
  settings:"<circle cx='12' cy='12' r='3'/><path d='M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2'/>",
  portal:"<rect x='3' y='4' width='18' height='14' rx='2'/><path d='M3 9h18'/><circle cx='6.5' cy='6.5' r='.6' fill='currentColor'/>",
  // agents
  book:"<path d='M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z'/><path d='M5 18a2 2 0 0 1 2-2h11'/>",
  radar:"<circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='4.5'/><path d='M12 12l6-4'/><circle cx='12' cy='12' r='1' fill='currentColor'/>",
  pen:"<path d='M4 20l4-1 10-10-3-3L5 16z'/><path d='M14 6l3 3'/>",
  activity:"<path d='M3 12h4l2-6 4 12 2-6h6'/>",
  layers:"<path d='M12 3l9 5-9 5-9-5z'/><path d='M3 13l9 5 9-5'/>",
  receipt:"<path d='M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z'/><path d='M8 8h8M8 12h6'/>",
  // ui
  search:"<circle cx='11' cy='11' r='7'/><path d='M21 21l-4.3-4.3'/>",
  bell:"<path d='M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6'/><path d='M10 19a2 2 0 0 0 4 0'/>",
  plus:"<path d='M12 5v14M5 12h14'/>",
  check:"<path d='M4 12l5 5L20 6'/>",
  checkSmall:"<path d='M5 12l4 4 10-10'/>",
  x:"<path d='M6 6l12 12M18 6L6 18'/>",
  edit:"<path d='M4 20l4-1 10-10-3-3L5 16z'/><path d='M14 6l3 3'/>",
  undo:"<path d='M9 14L4 9l5-5'/><path d='M4 9h11a5 5 0 0 1 0 10h-3'/>",
  chevDown:"<path d='M6 9l6 6 6-6'/>",
  chevRight:"<path d='M9 6l6 6-6 6'/>",
  chevLeft:"<path d='M15 6l-6 6 6 6'/>",
  menu:"<path d='M4 7h16M4 12h16M4 17h16'/>",
  panelLeft:"<rect x='3' y='4' width='18' height='16' rx='2'/><path d='M9 4v16'/>",
  sun:"<circle cx='12' cy='12' r='4'/><path d='M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5'/>",
  moon:"<path d='M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z'/>",
  sliders:"<path d='M4 6h10M18 6h2M4 12h2M10 12h10M4 18h7M15 18h5'/><circle cx='16' cy='6' r='2'/><circle cx='8' cy='12' r='2'/><circle cx='13' cy='18' r='2'/>",
  arrowUp:"<path d='M12 19V5M6 11l6-6 6 6'/>",
  arrowDown:"<path d='M12 5v14M6 13l6 6 6-6'/>",
  arrowUpRight:"<path d='M7 17L17 7M8 7h9v9'/>",
  sparkle:"<path d='M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'/>",
  dollar:"<path d='M12 3v18M16 7a4 3 0 0 0-4-2c-2.2 0-4 1.2-4 3s1.8 2.6 4 3 4 1.2 4 3-1.8 3-4 3a4 3 0 0 1-4-2'/>",
  users:"<circle cx='9' cy='8' r='3.2'/><path d='M3 19a6 6 0 0 1 12 0'/><path d='M16 5.5a3.2 3.2 0 0 1 0 6M21 19a6 6 0 0 0-4-5.6'/>",
  clock:"<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3.5 2'/>",
  mail:"<rect x='3' y='5' width='18' height='14' rx='2'/><path d='M3 7l9 6 9-6'/>",
  file:"<path d='M6 3h8l4 4v14H6z'/><path d='M14 3v4h4'/>",
  fileText:"<path d='M6 3h8l4 4v14H6z'/><path d='M14 3v4h4M9 13h6M9 17h6'/>",
  flag:"<path d='M5 21V4h12l-2 4 2 4H5'/>",
  trend:"<path d='M3 17l6-6 4 4 8-9'/><path d='M15 6h6v6'/>",
  send:"<path d='M22 2L11 13M22 2l-7 20-4-9-9-4z'/>",
  filter:"<path d='M3 5h18l-7 8v6l-4-2v-4z'/>",
  more:"<circle cx='5' cy='12' r='1.4' fill='currentColor'/><circle cx='12' cy='12' r='1.4' fill='currentColor'/><circle cx='19' cy='12' r='1.4' fill='currentColor'/>",
  link:"<path d='M9 15l6-6'/><path d='M11 6l1-1a4 4 0 0 1 6 6l-1 1M13 18l-1 1a4 4 0 0 1-6-6l1-1'/>",
  shield:"<path d='M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'/><path d='M9 12l2 2 4-4'/>",
  bolt:"<path d='M13 2L4 14h7l-1 8 9-12h-7z'/>",
  calendar:"<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M3 9h18M8 3v4M16 3v4'/>",
  building:"<path d='M5 21V4h9v17M14 9h5v12'/><path d='M8 8h2M8 12h2M8 16h2'/>",
  target:"<circle cx='12' cy='12' r='8'/><circle cx='12' cy='12' r='4'/><circle cx='12' cy='12' r='1' fill='currentColor'/>",
  inbox:"<path d='M4 13h4l2 3h4l2-3h4'/><path d='M4 13l2-8h12l2 8v6H4z'/>",
  upload:"<path d='M12 16V4M8 8l4-4 4 4'/><path d='M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3'/>",
  play:"<path d='M7 5l11 7-11 7z'/>",
  pause:"<rect x='7' y='5' width='3.5' height='14' rx='1'/><rect x='14' y='5' width='3.5' height='14' rx='1'/>",
  dot:"<circle cx='12' cy='12' r='4' fill='currentColor' stroke='none'/>",
  logout:"<path d='M14 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2'/><path d='M18 12H9M15 9l3 3-3 3'/>",
  external:"<path d='M14 4h6v6M20 4l-9 9'/><path d='M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'/>",
};
NX.icon = (name, cls="icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NX.icons[name]||""}</svg>`;

/* ---------------- STATE ---------------- */
NX.state = Object.assign({
  theme:"light", density:"default", accent:"default",
  role:"Owner / Admin", agentStyle:"named",
  aqVariant:"card", wsVariant:"hub", confDisplay:"on",
  rail:"expanded",
}, JSON.parse(localStorage.getItem("nx-state")||"{}"));
NX.save = () => localStorage.setItem("nx-state", JSON.stringify(NX.state));
NX.applyState = () => {
  const r = document.documentElement;
  r.dataset.theme = NX.state.theme;
  r.dataset.density = NX.state.density;
  r.dataset.accent = NX.state.accent;
  r.dataset.agentStyle = NX.state.agentStyle;
  const app = document.querySelector(".app");
  if (app) app.dataset.rail = NX.state.rail;
};

/* ---------------- COMPONENT HELPERS ---------------- */
NX.agentAvatar = (id, size="", opts={}) => {
  const a = NX.agents[id]; if(!a) return "";
  const cls = ["agent", size, opts.thinking?"thinking":""].filter(Boolean).join(" ");
  return `<div class="${cls}" title="${a.name} · ${a.role}">${NX.icon(a.icon)}${opts.spark?'<span class="spark"></span>':""}</div>`;
};
NX.agentName = (id) => {
  const a = NX.agents[id]; if(!a) return "";
  if (NX.state.agentStyle === "neutral") return `<span class="agent-name"><b>System</b></span>`;
  return `<span class="agent-name"><b>${a.name}</b><span class="role">${a.role}</span></span>`;
};
NX.agentLabel = (id) => NX.state.agentStyle==="neutral" ? "The system" : NX.agents[id].name;

NX.AUT = { auto:{t:"Auto",ic:"checkSmall"}, propose:{t:"Proposed",ic:"sparkle"}, review:{t:"Needs you",ic:"flag"} };
NX.autonomy = (level) => {
  const a = NX.AUT[level]||NX.AUT.propose;
  return `<span class="autonomy ${level}"><span class="ad">${NX.icon(a.ic)}</span>${a.t}</span>`;
};
NX.confidence = (level, val) => {
  if (NX.state.confDisplay === "off") return "";
  return `<span class="conf" data-level="${level}" title="Confidence ${val}%"><span class="bars"><i></i><i></i><i></i><i></i></span><span class="val">${val}%</span></span>`;
};
NX.badge = (cls, txt, dot=true) => `<span class="badge ${cls}">${dot?'<span class="bdot"></span>':""}${txt}</span>`;

NX.clientLogo = (c, size=28) => `<span class="logo" style="width:${size}px;height:${size}px;background:${c.color}">${c.logo}</span>`;
NX.personAv = (id, size=24) => { const p=NX.people[id]; return `<span class="av" style="width:${size}px;height:${size}px;background:${p.color};color:#fff" title="${p.name} · ${p.role}">${p.initials}</span>`; };
NX.avStack = (ids, max=3) => {
  const shown = ids.slice(0,max), extra = ids.length-max;
  return `<span class="av-stack">${shown.map(id=>NX.personAv(id)).join("")}${extra>0?`<span class="av more">+${extra}</span>`:""}</span>`;
};
NX.spark = (data, w=120, h=26) => {
  const max=Math.max(...data), min=Math.min(...data), rng=(max-min)||1;
  const pts=data.map((v,i)=>[ (i/(data.length-1))*w, h-2 - ((v-min)/rng)*(h-4) ]);
  const ln=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
  const area=ln+` L${w} ${h} L0 ${h} Z`;
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:${h}px"><path class="area" d="${area}"/><path class="ln" d="${ln}"/><circle class="dot" cx="${pts[pts.length-1][0].toFixed(1)}" cy="${pts[pts.length-1][1].toFixed(1)}" r="2.4"/></svg>`;
};

/* ---------------- TOAST ---------------- */
NX.toast = (msg, opts={}) => {
  let host = document.querySelector(".toasts");
  if(!host){ host=document.createElement("div"); host.className="toasts"; document.body.appendChild(host); }
  const t=document.createElement("div"); t.className="toast";
  t.innerHTML = `${opts.icon?NX.icon(opts.icon):NX.icon("check")}<span>${msg}</span>${opts.undo?`<a class="undo">Undo</a>`:""}`;
  host.appendChild(t);
  if(opts.undo){ t.querySelector(".undo").onclick=()=>{ opts.undo(); t.remove(); }; }
  setTimeout(()=>{ t.style.transition="opacity .3s, transform .3s"; t.style.opacity="0"; t.style.transform="translateY(8px)"; setTimeout(()=>t.remove(),300); }, opts.dur||3400);
};

/* ---------------- DRAWER ---------------- */
NX.drawer = (title, bodyHTML, footHTML="") => {
  let scrim=document.querySelector(".scrim"), drawer=document.querySelector(".drawer");
  if(!scrim){ scrim=document.createElement("div"); scrim.className="scrim"; document.body.appendChild(scrim); }
  if(!drawer){ drawer=document.createElement("div"); drawer.className="drawer"; document.body.appendChild(drawer); }
  drawer.innerHTML = `<div class="drawer-head"><div style="font-weight:600;font-size:15px;flex:1">${title}</div><button class="icon-btn close">${NX.icon("x")}</button></div><div class="drawer-body">${bodyHTML}</div>${footHTML?`<div class="drawer-foot">${footHTML}</div>`:""}`;
  const close=()=>{ scrim.classList.remove("on"); drawer.classList.remove("on"); };
  scrim.onclick=close; drawer.querySelector(".close").onclick=close;
  requestAnimationFrame(()=>{ scrim.classList.add("on"); drawer.classList.add("on"); });
  return { close, drawer };
};

/* ---------------- SCREENS / ROUTER ---------------- */
NX.screens = {};
NX.registerScreen = (id, def) => { NX.screens[id]=def; };
NX.current = null;

NX.navMeta = {
  command:{ label:"Command Center", icon:"command", group:"main" },
  pipeline:{ label:"Pipeline", icon:"pipeline", group:"main" },
  prospecting:{ label:"Prospecting", icon:"prospecting", group:"main", children:[{v:"prospects",label:"Prospects"},{v:"sequences",label:"Sequences"},{v:"replies",label:"Replies"}] },
  clients:{ label:"Clients", icon:"clients", group:"main" },
  delivery:{ label:"Delivery", icon:"delivery", group:"main", children:[{v:"board",label:"Projects"},{v:"list",label:"Tasks"},{v:"capacity",label:"Team capacity"}] },
  billing:{ label:"Billing", icon:"billing", group:"money", children:[{v:"invoices",label:"Invoices"},{v:"subscriptions",label:"Subscriptions"},{v:"ar",label:"AR & chases"}] },
  accounting:{ label:"Accounting", icon:"accounting", group:"money", children:[{v:"books",label:"Books"},{v:"reports",label:"Reports"}] },
  settings:{ label:"Settings", icon:"settings", group:"system", children:[{v:"autonomy",label:"AI Autonomy"},{v:"team",label:"Team & roles"},{v:"integrations",label:"Integrations"},{v:"audit",label:"Audit log"}] },
  portal:{ label:"Client Portal", icon:"portal", group:"system" },
};

NX.renderRail = () => {
  const role = NX.roles[NX.state.role];
  const allowed = role.nav;
  const open = NX.queue.filter(q=>q.status==="open").length;
  const groups = { main:[], money:[], system:[] };
  Object.keys(NX.navMeta).forEach(id=>{
    if(id!=="portal" && id!=="settings" && !allowed.includes(id)) return;
    groups[NX.navMeta[id].group].push(id);
  });
  const item = (id) => {
    const m=NX.navMeta[id];
    const count = id==="command" && open ? `<span class="nav-count">${open}</span>` : "";
    const isCur = NX.current===id;
    const hasKids = m.children && m.children.length;
    const chev = hasKids ? `<span class="nav-chev">${NX.icon("chevDown")}</span>` : "";
    const sub = hasKids ? `<div class="nav-sub">${m.children.map(c=>`<button class="nav-subitem ${isCur&&NX.subView===c.v?'on':''}" data-nav="${id}" data-sub="${c.v}">${c.label}</button>`).join("")}</div>` : "";
    return `<div class="nav-block ${isCur&&hasKids?'open':''}">
      <button class="nav-item ${isCur?'on':''}" data-nav="${id}">${NX.icon(m.icon,"ic")}<span class="nav-label">${m.label}</span>${count}${chev}</button>
      ${sub}</div>`;
  };
  const grp=(label,ids)=> ids.length? `<div class="nav-group">${label?`<div class="nav-group-label">${label}</div>`:""}${ids.map(item).join("")}</div>`:"";
  const p = NX.people[Object.keys(NX.people).find(k=>NX.people[k].role===NX.state.role)||"nabil"];
  return `
    <div class="rail-head"><a class="rail-logo" data-nav="command">
      <span class="nv-mark"></span><span class="nv-wm">no<span class="x">v</span>rix</span>
    </a></div>
    <div class="rail-scroll">
      ${grp("", groups.main)}
      ${grp("Finance", groups.money)}
      ${grp("System", groups.system)}
    </div>
    <div class="rail-foot">
      <button class="who" id="who-btn">
        <span class="who-av">${p.initials}</span>
        <span class="who-text"><span class="nm">${p.name}</span><span class="rl">${NX.state.role}</span></span>
        ${NX.icon("chevDown","chev")}
      </button>
    </div>`;
};

NX.go = (id, sub) => {
  if(!NX.screens[id]) id = NX.roles[NX.state.role].home;
  const meta = NX.navMeta[id];
  if(meta && meta.children){
    if(sub===undefined && id===NX.current && NX.subView) sub = NX.subView;
    NX.subView = meta.children.some(c=>c.v===sub) ? sub : meta.children[0].v;
  } else { NX.subView = null; }
  NX.current = id;
  location.hash = NX.subView ? id+"/"+NX.subView : id;
  const def = NX.screens[id];
  // topbar crumb
  const subLabel = (meta && meta.children && NX.subView) ? meta.children.find(c=>c.v===NX.subView).label : def.sub;
  const crumb = document.querySelector(".crumb");
  crumb.innerHTML = `<span class="pg">${def.title}</span>${subLabel?`<span class="sep">${NX.icon("chevRight")}</span><span class="sub">${subLabel}</span>`:""}`;
  // rail: re-render so the active module's submenu opens & highlights
  document.querySelector(".rail").innerHTML = NX.renderRail();
  NX.bindRail();
  // render
  const page = document.querySelector(".page");
  page.scrollTop = 0;
  page.innerHTML = `<div class="page-in ${def.wide?'wide':''}"></div>`;
  def.render(page.querySelector(".page-in"));
  page.querySelector(".page-in").classList.add("fade-in");
};

/* ---------------- ROLE SWITCHER ---------------- */
NX.openRoleMenu = (anchor) => {
  const existing=document.querySelector(".role-menu"); if(existing){ existing.remove(); return; }
  const menu=document.createElement("div"); menu.className="role-menu card";
  menu.style.cssText="position:fixed;z-index:80;width:240px;padding:6px;box-shadow:var(--e3)";
  const r=anchor.getBoundingClientRect();
  menu.style.left=Math.min(r.left, window.innerWidth-256)+"px"; menu.style.top=(r.bottom+8)+"px";
  menu.innerHTML = `<div class="eyebrow" style="padding:8px 10px 6px">View as role</div>` +
    Object.keys(NX.roles).map(role=>{
      const p=NX.people[Object.keys(NX.people).find(k=>NX.people[k].role===role)||"nabil"];
      return `<button class="role-opt" data-role="${role}" style="display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border-radius:var(--r-md);${role===NX.state.role?'background:var(--surface-2)':''}">
        <span class="who-av" style="width:26px;height:26px;border-radius:7px;font-size:11px;background:${p.color}">${p.initials}</span>
        <span style="flex:1;text-align:left"><span style="display:block;font-size:13px;font-weight:550">${role}</span><span style="font-size:11px;color:var(--mute)">${p.name}</span></span>
        ${role===NX.state.role?NX.icon("check","",""):""}</button>`;
    }).join("");
  document.body.appendChild(menu);
  menu.querySelectorAll(".role-opt").forEach(b=> b.onclick=()=>{
    NX.state.role=b.dataset.role; NX.save();
    document.querySelector(".rail").innerHTML=NX.renderRail(); NX.bindRail();
    document.querySelector(".role-pill .rl-name").textContent=b.dataset.role.replace(" / Admin","");
    NX.go(NX.roles[NX.state.role].home);
    menu.remove();
    NX.toast(`Now viewing as ${b.dataset.role}`, {icon:"users"});
  });
  setTimeout(()=>document.addEventListener("click", function h(e){ if(!menu.contains(e.target)&&e.target!==anchor){ menu.remove(); document.removeEventListener("click",h);} }),0);
};

/* ---------------- TWEAKS PANEL ---------------- */
NX.tweaksOpen=false;
NX.renderTweaks = () => {
  const seg=(key,opts)=>`<div class="seg">${opts.map(o=>`<button data-tw="${key}" data-val="${o[0]}" class="${NX.state[key]===o[0]?'on':''}">${o[1]}</button>`).join("")}</div>`;
  return `<div class="tw-head"><span class="tw-ttl">Tweaks</span><button class="tw-x" id="tw-close">${NX.icon("x")}</button></div>
   <div class="tw-body">
    <div class="tw-row"><label>Theme</label>${seg("theme",[["light","Light"],["dark","Dark"]])}</div>
    <div class="tw-row"><label>Density</label>${seg("density",[["compact","Compact"],["default","Default"],["spacious","Spacious"]])}</div>
    <div class="tw-row"><label>Accent intensity</label>${seg("accent",[["muted","Muted"],["default","Brand"],["vivid","Vivid"]])}</div>
    <div class="tw-row"><label>Agent presentation</label>${seg("agentStyle",[["named","Named"],["neutral","Neutral"]])}</div>
    <div class="tw-row"><label>Confidence indicator</label>${seg("confDisplay",[["on","Show"],["off","Hide"]])}</div>
    <div class="tw-sep"></div>
    <div class="tw-row"><label>Approval queue layout <span class="tw-hint">Command Center</span></label>${seg("aqVariant",[["card","Card"],["row","Compact"],["split","Split"]])}</div>
    <div class="tw-row"><label>Client Workspace layout</label>${seg("wsVariant",[["hub","Hub"],["focus","Focus"]])}</div>
   </div>
   <div class="tw-foot">Changes apply live · saved to this browser</div>`;
};
NX.bindTweaks = () => {
  const panel=document.querySelector(".tweaks");
  panel.querySelectorAll("[data-tw]").forEach(b=> b.onclick=()=>{
    const k=b.dataset.tw, v=b.dataset.val;
    NX.state[k]=v; NX.save(); NX.applyState();
    panel.querySelectorAll(`[data-tw="${k}"]`).forEach(x=>x.classList.toggle("on",x.dataset.val===v));
    if(["aqVariant","wsVariant","agentStyle","confDisplay"].includes(k)) NX.go(NX.current);
    if(k==="theme") document.querySelector("#theme-toggle")?.replaceChildren();
  });
  panel.querySelector("#tw-close").onclick=()=>NX.toggleTweaks(false);
};
NX.toggleTweaks = (force) => {
  NX.tweaksOpen = force!==undefined?force:!NX.tweaksOpen;
  document.querySelector(".tweaks").classList.toggle("on", NX.tweaksOpen);
};

/* ---------------- RAIL BINDINGS ---------------- */
NX.bindRail = () => {
  document.querySelectorAll(".rail [data-nav]").forEach(n=> n.onclick=()=>NX.go(n.dataset.nav, n.dataset.sub));
  const who=document.querySelector("#who-btn");
  if(who) who.onclick=(e)=>{ e.stopPropagation(); NX.openRoleMenu(who); };
};

/* ---------------- INIT ---------------- */
NX.init = () => {
  const app=document.querySelector(".app");
  if(!app) return; // design-system / standalone pages reuse helpers without the shell
  NX.applyState();
  app.dataset.rail = NX.state.rail;
  document.querySelector(".rail").innerHTML = NX.renderRail();
  // topbar
  document.querySelector(".top-actions").innerHTML = `
    <button class="role-pill" id="role-pill"><span class="rdot"></span><span class="rl-name">${NX.state.role.replace(" / Admin","")}</span>${NX.icon("chevDown")}</button>
    <button class="icon-btn" id="theme-toggle" title="Toggle theme">${NX.icon(NX.state.theme==="dark"?"sun":"moon")}</button>
    <button class="icon-btn" id="tweaks-toggle" title="Tweaks">${NX.icon("sliders")}</button>
    <button class="icon-btn" title="Notifications"><span class="dot"></span>${NX.icon("bell")}</button>
    <button class="btn btn-accent btn-sm" id="new-btn">${NX.icon("plus")}New</button>`;
  // tweaks panel
  const tw=document.createElement("div"); tw.className="tweaks"; tw.innerHTML=NX.renderTweaks(); document.body.appendChild(tw);
  NX.bindTweaks();
  // bindings
  NX.bindRail();
  document.querySelector("#role-pill").onclick=(e)=>{ e.stopPropagation(); NX.openRoleMenu(e.currentTarget); };
  document.querySelector("#tweaks-toggle").onclick=()=>NX.toggleTweaks();
  document.querySelector("#new-btn").onclick=()=>NX.toast("Quick-create — pick a deal, client, invoice…", {icon:"plus"});
  document.querySelector("#rail-toggle").onclick=()=>{
    NX.state.rail = NX.state.rail==="expanded"?"collapsed":"expanded"; NX.save(); app.dataset.rail=NX.state.rail;
  };
  const tt=document.querySelector("#theme-toggle");
  tt.onclick=()=>{ NX.state.theme=NX.state.theme==="dark"?"light":"dark"; NX.save(); NX.applyState(); tt.innerHTML=NX.icon(NX.state.theme==="dark"?"sun":"moon"); };
  // search hint
  document.querySelector(".top-search").onclick=()=>NX.toast("Search across clients, deals, invoices, people…", {icon:"search"});
  // keyboard
  document.addEventListener("keydown",(e)=>{ if(e.key==="t"&&!/input|textarea/i.test(e.target.tagName)){ NX.toggleTweaks(); } });
  // route
  const [start, startSub] = location.hash.slice(1).split("/");
  NX.go(NX.screens[start]?start:NX.roles[NX.state.role].home, startSub);
};
document.addEventListener("DOMContentLoaded", NX.init);
