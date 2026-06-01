/* =====================================================
   NOVRIX OS — Client Workspace (flagship)
   the connected hub · variants: hub / focus
   ===================================================== */
(function(){

  function block(title, body, opts={}){
    return `<div class="ws-block ${opts.span?'span2':''}">
      <div class="wb-head">${opts.icon?`<span class="k-ic" style="width:26px;height:26px">${NX.icon(opts.icon)}</span>`:""}<h3>${title}</h3><span class="spacer"></span>${opts.action||""}</div>
      <div class="wb-body ${opts.flush?'flush':''}">${body}</div></div>`;
  }

  function scopeBlock(c){
    const inSvc = c.tags;
    const out = ["Web development","SEO / organic","PR & comms"];
    return `<div class="scope-list">
      ${inSvc.map(s=>`<div class="scope-row in">${NX.icon("checkSmall")}<span>${s}</span></div>`).join("")}
      ${out.map(s=>`<div class="scope-row out">${NX.icon("x")}<span>${s}</span></div>`).join("")}
    </div>
    <div class="hr" style="margin:14px 0"></div>
    <div style="display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--mute)">${NX.icon("fileText","")} <span>Master Services Agreement · signed ${c.since}-15 · 6-month term</span></div>`;
  }

  function projectsBlock(c){
    const projs = c.status==="Onboarding"
      ? [["Account & tracking setup",0.4,"priya"],["Creative kickoff",0.15,"diego"],["Channel launch plan",0.0,"priya"]]
      : [["Always-on performance media",0.72,"priya"],["Q3 creative sprint",0.45,"diego"],["Attribution & reporting",0.9,"priya"]];
    return `<div>${projs.map(p=>`<div class="proj-row"><div class="pr-name">${p[0]}</div><div class="pr-meter"><div class="meter ${p[1]>.8?'pos':''}"><i style="width:${p[1]*100}%"></i></div></div><span class="cap tnum">${Math.round(p[1]*100)}%</span>${NX.personAv(p[2])}</div>`).join("")}</div>`;
  }

  function teamBlock(c){
    const am=NX.people[c.am];
    return `<div class="list-rows">
      <div class="team-row">${NX.personAv(c.am,32)}<div style="flex:1"><div class="tr-name">${am.name}</div><div class="tr-role">Account Manager · owns this account</div></div>${NX.badge("acc","Lead",false)}</div>
      ${c.team.map(id=>{const p=NX.people[id];return `<div class="team-row">${NX.personAv(id,32)}<div style="flex:1"><div class="tr-name">${p.name}</div><div class="tr-role">${p.role}</div></div></div>`;}).join("")}
    </div>`;
  }

  function billingBlock(c){
    const rows = [
      ["INV-2026-0"+(c.id==="golime"?"11":"09"), "Apr "+(c.id==="golime"?"retainer":"services"), NX.fmt(c.mrr), c.ar>0?"over":"paid"],
      ["INV-2026-0"+(c.id==="golime"?"08":"05"), "Mar retainer", NX.fmt(c.mrr), "paid"],
    ];
    const map={paid:"Paid",over:"Overdue",due:"Due"};
    return `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px">
        <div><div class="cap">Subscription</div><div style="font-family:var(--f-display);font-weight:600;font-size:22px;margin-top:3px">${NX.fmt(c.mrr)}<span style="font-size:13px;color:var(--mute)">/mo</span></div></div>
        <div style="text-align:right"><div class="cap">Next invoice</div><div style="font-size:13px;font-weight:550;margin-top:5px">Jun 1</div></div>
      </div>
      <div class="hr" style="margin-bottom:8px"></div>
      ${rows.map(r=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 0;font-size:12.5px"><span class="mono" style="color:var(--mute);font-size:11px">${r[0]}</span><span style="flex:1">${r[1]}</span><span class="tnum">${r[2]}</span><span class="status-pay ${r[3]}"><span class="sd"></span>${map[r[3]]}</span></div>`).join("")}`;
  }

  function profitBlock(c){
    const rev=c.mrr, cost=Math.round(rev*(1-c.margin)), profit=rev-cost;
    return `<div style="display:flex;gap:18px;align-items:center">
      <div class="donut" style="--p:${Math.round(c.margin*100)}"><span class="dv">${Math.round(c.margin*100)}%</span></div>
      <div style="flex:1;display:flex;flex-direction:column;gap:9px">
        <div style="display:flex;justify-content:space-between;font-size:12.5px"><span class="muted">Revenue / mo</span><b class="tnum">${NX.fmt(rev)}</b></div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px"><span class="muted">Delivery cost</span><span class="tnum">${NX.fmt(cost)}</span></div>
        <div class="hr"></div>
        <div style="display:flex;justify-content:space-between;font-size:13px"><b>Gross profit</b><b class="tnum" style="color:var(--pos)">${NX.fmt(profit)}</b></div>
      </div>
    </div>`;
  }

  function timelineBlock(c){
    const ev=[
      ["pulse","2h ago","acc",'<b>Pulse</b> logged a strategy call · 3 action items'],
      ["tally","Yesterday","pos",'<b>Tally</b> sent the April invoice · '+NX.fmt(c.mrr)],
      ["priya","2d ago","",NX.people[c.team[0]]?.name+' shipped 6 new ad creatives'],
      ["quill","4d ago","",'<b>Quill</b> generated the Q1 performance report'],
      ["forge","1w ago","",'<b>Forge</b> closed the onboarding checklist'],
    ];
    return `<div class="tl">${ev.map(e=>`<div class="tl-item"><div class="when">${e[1]}</div><div class="node"><span class="pin ${e[2]}"></span><span class="line"></span></div><div class="what">${e[3]}</div></div>`).join("")}</div>`;
  }

  function agentSuggest(c){
    const q = NX.queue.find(x=>x.client===c.id&&x.status==="open");
    if(!q) return `<div class="cap" style="padding:6px 0">No open agent actions for this client.</div>`;
    return `<div style="display:flex;gap:11px;align-items:flex-start">${NX.agentAvatar(q.agent,"",{spark:true})}
      <div style="flex:1;min-width:0"><div style="font-size:13px;line-height:1.45">${q.line}</div>
      <div style="display:flex;gap:8px;margin-top:10px">${NX.autonomy(q.level)}<button class="btn btn-accent btn-sm" id="ws-approve">${NX.icon("check")}Approve</button><button class="btn btn-ghost btn-sm" id="ws-view">Review</button></div></div></div>`;
  }

  NX.registerScreen("workspace", {
    title:"Clients", sub:"Workspace", wide:true,
    render(root){
      const c = NX.clientById(NX.activeClient||"golime");
      NX.go && (NX.screens.workspace.sub = c.name);
      document.querySelector(".crumb .sub").textContent = c.name;
      const am=NX.people[c.am];
      const ltv = c.mrr*1*(c.id==="golime"?28:14);

      const kpis=`<div class="ws-kpis">
        <div class="ws-kpi"><div class="wk-k">Retainer / mo</div><div class="wk-v">${NX.fmtK(c.mrr)}</div><div class="wk-s">Recurring</div></div>
        <div class="ws-kpi"><div class="wk-k">Lifetime value</div><div class="wk-v">${NX.fmtK(ltv)}</div><div class="wk-s">Since ${c.since}</div></div>
        <div class="ws-kpi"><div class="wk-k">Gross margin</div><div class="wk-v">${Math.round(c.margin*100)}%</div><div class="wk-s">${c.margin>.5?'Strong':'Watch'}</div></div>
        <div class="ws-kpi"><div class="wk-k">Blended CAC</div><div class="wk-v">$${c.cac}</div><div class="wk-s">ROAS ${c.roas}×</div></div>
        <div class="ws-kpi"><div class="wk-k">AR</div><div class="wk-v" style="${c.ar>0?'color:var(--neg)':''}">${c.ar>0?NX.fmtK(c.ar):'$0'}</div><div class="wk-s">${c.ar>0?'Overdue':'Current'}</div></div>
      </div>`;

      const hero=`<div class="ws-hero">
        <div class="ws-logo" style="background:${c.color}">${c.logo}</div>
        <div class="ws-id">
          <div style="display:flex;align-items:center;gap:10px"><h1>${c.name}</h1><span class="health-dot ${c.health}" title="Health"></span></div>
          <div class="ws-sub">
            <span>${c.kind}</span><span class="sep">·</span>
            <span>Client since ${c.since}</span><span class="sep">·</span>
            <span style="display:inline-flex;align-items:center;gap:6px">${NX.personAv(c.am,18)} ${am.name}</span>
            ${NX.badge(c.status==="Active"?"pos":c.status==="Onboarding"?"info":"neg",c.status)}
          </div>
        </div>
        <div class="ws-actions">
          <button class="btn btn-ghost btn-sm" id="back-cl">${NX.icon("chevLeft")}All clients</button>
          <button class="btn btn-ghost btn-sm">${NX.icon("mail")}Message</button>
          <button class="btn btn-pri btn-sm">${NX.icon("external")}Open portal</button>
        </div>
      </div>`;

      let bodyHTML;
      if(NX.state.wsVariant==="focus"){
        bodyHTML=`<div class="ws-focus">
          <div class="grid">
            ${block("Agent suggestions", agentSuggest(c), {icon:"sparkle"})}
            ${block("Projects & deliverables", projectsBlock(c), {icon:"delivery", action:`<button class="btn btn-quiet btn-sm" data-nav="delivery">Open board</button>`})}
            ${block("Activity timeline", timelineBlock(c), {icon:"activity"})}
          </div>
          <div class="grid">
            ${block("Contract & scope", scopeBlock(c), {icon:"fileText"})}
            ${block("Team & roles", teamBlock(c), {icon:"users"})}
            ${block("Profitability", profitBlock(c), {icon:"trend"})}
            ${block("Invoices & subscription", billingBlock(c), {icon:"billing", action:`<button class="btn btn-quiet btn-sm" data-nav="billing">All</button>`})}
          </div>
        </div>`;
      } else {
        bodyHTML=`<div class="ws-hub">
          ${block("Agent suggestions for this client", agentSuggest(c), {icon:"sparkle", span:true})}
          ${block("Contract & scope — what we do / don't", scopeBlock(c), {icon:"fileText"})}
          ${block("Projects & deliverables", projectsBlock(c), {icon:"delivery", action:`<button class="btn btn-quiet btn-sm" data-nav="delivery">Open board</button>`})}
          ${block("Assigned team & roles", teamBlock(c), {icon:"users"})}
          ${block("Profitability", profitBlock(c), {icon:"trend"})}
          ${block("Invoices & subscription", billingBlock(c), {icon:"billing", action:`<button class="btn btn-quiet btn-sm" data-nav="billing">All invoices</button>`})}
          ${block("Activity timeline", timelineBlock(c), {icon:"activity"})}
        </div>`;
      }

      root.innerHTML = hero + kpis + bodyHTML;
      root.querySelector("#back-cl").onclick=()=>NX.go("clients");
      root.querySelectorAll("[data-nav]").forEach(n=>n.onclick=()=>NX.go(n.dataset.nav));
      const ap=root.querySelector("#ws-approve"); if(ap) ap.onclick=()=>{ NX.toast("Approved · agent's work applied",{icon:"check"}); ap.closest(".wb-body").innerHTML=`<div class="cap" style="padding:6px 0;color:var(--pos)">${NX.icon("check")} All caught up — no pending agent actions.</div>`; };
      const vw=root.querySelector("#ws-view"); if(vw) vw.onclick=()=>NX.go("command");
    }
  });
})();
