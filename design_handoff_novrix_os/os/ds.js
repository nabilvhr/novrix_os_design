/* =====================================================
   NOVRIX OS — Design System page renderer
   ===================================================== */
(function(){
  const $ = s => document.querySelector(`[data-render="${s}"]`);

  /* ---- theme toggle ---- */
  const tt=document.querySelector("#theme-toggle");
  tt.querySelectorAll("button").forEach(b=> b.onclick=()=>{
    tt.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
    document.documentElement.dataset.theme = b.dataset.t;
    setTimeout(fillHex,30);
  });

  /* ---- color hex readout ---- */
  function fillHex(){
    const r=getComputedStyle(document.documentElement);
    const map={canvas:"--canvas",surface:"--surface",surface2:"--surface-2",rail:"--rail",ink:"--ink",mute:"--mute",hair:"--hair",accent:"--accent"};
    Object.keys(map).forEach(k=>{ const el=document.querySelector("#hx-"+k); if(el) el.textContent=r.getPropertyValue(map[k]).trim().toUpperCase(); });
  }
  fillHex();

  /* ---- icons ---- */
  $("icons").innerHTML = Object.keys(NX.icons).map(n=>`<div class="ic-cell" title="${n}">${NX.icon(n)}</div>`).join("");

  /* ---- agents ---- */
  $("agents").innerHTML = Object.values(NX.agents).map(a=>`
    <div class="agent-card">${NX.agentAvatar(a.id,"lg",{spark:a.id==='tally'||a.id==='quill'})}
      <div><div class="ac-name">${a.name}</div><div class="ac-role">${a.role}</div><p>${a.blurb}</p></div>
    </div>`).join("");

  /* ---- autonomy ---- */
  $("autonomy").innerHTML = `${NX.autonomy("auto")}${NX.autonomy("propose")}${NX.autonomy("review")}
    <span class="spec" style="margin:0 0 0 10px">Auto = done · Proposed = drafted, awaiting you · Needs you = required</span>`;
  $("autToggle").innerHTML = `<div class="aut-toggle">
    <button data-v="auto"><span class="ad"></span>Auto</button>
    <button data-v="propose" class="on"><span class="ad"></span>Propose</button>
    <button data-v="review"><span class="ad"></span>Approve</button></div>`;
  const at=$("autToggle").querySelector(".aut-toggle");
  at.querySelectorAll("button").forEach(b=> b.onclick=()=>{ at.querySelectorAll("button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); });

  /* ---- confidence ---- */
  $("confidence").innerHTML = `
    <span style="display:flex;align-items:center;gap:8px">${NX.confidence("high",96)}<span class="spec" style="margin:0">High</span></span>
    <span style="display:flex;align-items:center;gap:8px;margin-left:24px">${NX.confidence("med",74)}<span class="spec" style="margin:0">Medium</span></span>
    <span style="display:flex;align-items:center;gap:8px;margin-left:24px">${NX.confidence("low",48)}<span class="spec" style="margin:0">Low → routes to you</span></span>`;

  /* ---- approval card (3 variants) ---- */
  const sample = NX.queue[0]; // Tally · Maple invoice
  function pv(item){
    const p=item.preview;
    const body=`<table style="width:100%;font-size:12.5px" class="tnum">${p.rows.map((r,i)=>`<tr style="${i>=p.rows.length-1?'font-weight:600;border-top:1px solid var(--hair)':''}"><td style="padding:4px 0;color:var(--ink-2)">${r[0]}</td><td style="padding:4px 0;text-align:right">${r[1]}</td></tr>`).join("")}</table>`;
    return `<div class="acard-preview"><div class="pv-head">${NX.icon("receipt")}${p.title}</div><div class="pv-body">${body}</div></div>`;
  }
  const metaRow = `<div class="acard-meta">${NX.autonomy(sample.level)}${NX.confidence(sample.conf,sample.confVal)}<span class="t">${sample.time}</span></div>`;
  const acts = `<div class="acard-actions"><button class="why-toggle">${NX.icon("chevDown")}Why &amp; details</button><span class="spacer"></span><button class="btn btn-ghost btn-sm">${NX.icon("x")}Reject</button><button class="btn btn-ghost btn-sm">${NX.icon("edit")}Edit</button><button class="btn btn-accent btn-sm">${NX.icon("check")}Approve</button></div>`;
  const whyRow = `<div class="acard-why"><span class="wlabel">Why</span><span>${sample.why}</span></div>`;
  const head = `<div class="acard-top"><div class="who">${NX.agentAvatar(sample.agent,"",{spark:true})}<div class="acard-head-text"><div class="acard-line">${sample.line}</div>${metaRow}</div></div></div>`;

  $("acard-card").innerHTML = `<div class="aq" data-variant="card"><div class="acard needs">${head}${whyRow}${pv(sample)}${acts}</div></div>`;
  $("acard-row").innerHTML = `<div class="aq" data-variant="row"><div class="acard needs">${head}${whyRow}${pv(sample)}${acts}</div></div>`;
  $("acard-split").innerHTML = `<div class="aq" data-variant="split"><div class="acard needs"><div class="acard-l">${head}${whyRow}${acts}</div><div class="acard-r">${pv(sample)}</div></div></div>`;
  // wire compact expand
  $("acard-row").querySelector(".why-toggle").onclick=function(){ this.closest(".acard").classList.toggle("expanded"); };

  /* ---- KPIs ---- */
  $("kpis").innerHTML = NX.kpis.slice(0,2).map(k=>`<div class="kpi">
    <div class="k-top"><span class="k-label">${k.label}</span><span class="k-ic">${NX.icon(k.label.includes("Cash")?"dollar":"trend")}</span></div>
    <div class="k-val">${k.cur?`<span class="cur">${k.cur}</span>`:""}${k.val}${k.suffix||""}</div>
    <div class="k-foot"><span class="k-delta ${k.dir==='up'?'up':'down'}">${NX.icon(k.dir==='up'?'arrowUpRight':'arrowDown')}${k.delta}</span><span>${k.foot}</span></div>
    ${NX.spark(k.spark)}</div>`).join("");

  /* ---- feed ---- */
  $("feed").innerHTML = `<div class="sec-h"><h2>Agent activity</h2></div><div class="feed">${NX.feed.slice(0,4).map(f=>`<div class="feed-item"><div class="feed-rail">${NX.agentAvatar(f.agent,"sm")}<span class="line"></span></div><div class="feed-body"><div class="ftext"><b>${NX.agents[f.agent].name}</b> ${f.text}</div><div class="fmeta"><span class="t">${f.time}</span>${f.undo?`<a class="undo">${NX.icon("undo")}Undo</a>`:`<span class="t">${NX.icon("check")} applied</span>`}</div></div></div>`).join("")}</div>`;

  /* ---- table ---- */
  $("table").innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Client</th><th class="num">Retainer</th><th>Health</th><th>Status</th></tr></thead><tbody>
    ${NX.clients.slice(0,4).map(c=>`<tr><td><div class="cell-id">${NX.clientLogo(c,24)}<span class="nm">${c.name}</span></div></td><td class="num tnum c-strong">${NX.fmt(c.mrr)}</td><td><span class="status-pay ${c.health==='good'?'paid':c.health==='watch'?'due':'over'}"><span class="sd"></span>${c.health}</span></td><td>${NX.badge(c.status==='Active'?'pos':c.status==='Onboarding'?'info':'neg',c.status)}</td></tr>`).join("")}
  </tbody></table></div>`;

  /* ---- kanban card ---- */
  const d=NX.pipeline.deals[1];
  $("kcard").innerHTML = `<div style="width:280px"><div class="kcard"><div class="k-co">${NX.clientLogo({color:d.color,logo:d.logo},26)}<div style="flex:1"><div style="font-weight:600;font-size:13px">${d.co}</div><div style="font-size:11px;color:var(--mute)">${d.kind}</div></div></div><div class="k-val tnum">${NX.fmtK(d.val)}<span style="font-size:11px;color:var(--mute);font-weight:400">/yr</span></div><div style="font-size:11.5px;color:var(--mute);margin-top:6px">${d.note}</div><div class="k-tags">${d.tags.map(t=>`<span class="chip" style="height:20px;font-size:10.5px">${t}</span>`).join("")}</div><div class="k-foot"><span class="cap">${NX.icon("clock")} ${d.age}</span>${NX.personAv(d.owner,22)}</div></div></div>`;

  /* ---- meters / donut / switch ---- */
  $("meters").innerHTML = `
    <div style="flex:1;min-width:200px;display:flex;flex-direction:column;gap:12px">
      <div><div class="cap" style="margin-bottom:5px">Project progress · 72%</div><div class="meter"><i style="width:72%"></i></div></div>
      <div><div class="cap" style="margin-bottom:5px">Capacity · over</div><div class="meter neg"><i style="width:100%"></i></div></div>
      <div><div class="cap" style="margin-bottom:5px">Reconciled · 98%</div><div class="meter pos"><i style="width:98%"></i></div></div>
    </div>
    <div class="donut" style="--p:58"><span class="dv">58%</span></div>
    <div style="display:flex;flex-direction:column;gap:8px;align-items:center"><span class="switch on"></span><span class="cap">switch</span></div>`;

})();
