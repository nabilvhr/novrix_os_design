/* =====================================================
   NOVRIX OS — Pipeline (deals)
   views: Board (kanban) · List (table) · Forecast
   drag to Won → automated close-to-onboard flow
   ===================================================== */
(function(){
  const PROB={ lead:0.1, qualified:0.3, proposal:0.55, negotiation:0.75, won:1 };

  /* ---------- BOARD ---------- */
  function dealCard(d){
    return `<div class="kcard" draggable="true" data-deal="${d.id}">
      <div class="k-co">${NX.clientLogo({color:d.color,logo:d.logo},26)}<div style="flex:1;min-width:0"><div class="nm">${d.co}</div><div class="sub">${d.kind}</div></div></div>
      <div class="k-val tnum">${NX.fmtK(d.val)}<span style="font-size:11px;color:var(--mute);font-weight:400">/yr</span></div>
      <div style="font-size:11.5px;color:var(--mute);margin-top:6px">${d.note}</div>
      <div class="k-tags">${d.tags.map(t=>`<span class="chip" style="height:20px;font-size:10.5px">${t}</span>`).join("")}</div>
      <div class="k-foot"><span class="cap">${NX.icon("clock","")} ${d.age}</span>${NX.personAv(d.owner,22)}</div>
    </div>`;
  }
  function column(stage){
    const deals=NX.pipeline.deals.filter(d=>d.stage===stage.id);
    const sum=deals.reduce((s,d)=>s+d.val,0);
    return `<div class="kcol ${stage.id==='won'?'won':''}" data-stage="${stage.id}">
      <div class="kcol-head"><span class="dot" style="background:${stage.color}"></span><span class="nm">${stage.name}</span><span class="ct">${deals.length}</span><span class="sum">${NX.fmtK(sum)}</span></div>
      <div class="kcol-body">${deals.map(dealCard).join("")}</div>
    </div>`;
  }
  function boardView(){
    return `<div class="kanban" id="board" style="max-height:calc(100vh - 340px)">${NX.pipeline.stages.map(column).join("")}</div>`;
  }

  /* ---------- LIST ---------- */
  function listView(){
    const order=["negotiation","proposal","qualified","lead","won"];
    const deals=[...NX.pipeline.deals].sort((a,b)=> order.indexOf(a.stage)-order.indexOf(b.stage) || b.val-a.val);
    return `<div class="tbl-wrap"><table class="tbl"><thead><tr>
      <th>Deal</th><th>Stage</th><th>Owner</th><th class="num">Value /yr</th><th class="num">Weighted</th><th>Age</th><th></th></tr></thead><tbody>
      ${deals.map(d=>{ const st=NX.pipeline.stages.find(s=>s.id===d.stage);
        return `<tr data-deal="${d.id}">
          <td><div class="cell-id">${NX.clientLogo({color:d.color,logo:d.logo},26)}<div><div class="nm">${d.co}</div><div class="sub">${d.kind} · ${d.note}</div></div></div></td>
          <td><span class="chip line" style="gap:7px"><span class="cdot" style="background:${st.color}"></span>${st.name}</span></td>
          <td><div style="display:flex;align-items:center;gap:8px">${NX.personAv(d.owner,24)}<span style="font-size:12.5px">${NX.people[d.owner].name.split(" ")[0]}</span></div></td>
          <td class="num tnum c-strong">${NX.fmt(d.val)}</td>
          <td class="num tnum c-mute">${NX.fmt(Math.round(d.val*PROB[d.stage]))}</td>
          <td class="c-mute">${d.age}</td>
          <td class="num"><button class="btn btn-ghost btn-sm" data-open="${d.id}">Open</button></td>
        </tr>`;}).join("")}
    </tbody></table></div>`;
  }

  /* ---------- FORECAST ---------- */
  function forecastView(){
    const stages=NX.pipeline.stages.filter(s=>s.id!=="won");
    const maxSum=Math.max(...stages.map(s=>NX.pipeline.deals.filter(d=>d.stage===s.id).reduce((a,d)=>a+d.val,0)),1);
    const weightedTotal=NX.pipeline.deals.filter(d=>d.stage!=="won").reduce((a,d)=>a+d.val*PROB[d.stage],0);
    // owner leaderboard
    const owners={};
    NX.pipeline.deals.filter(d=>d.stage!=="won").forEach(d=>{ owners[d.owner]=(owners[d.owner]||0)+d.val*PROB[d.stage]; });
    const ownerRows=Object.entries(owners).sort((a,b)=>b[1]-a[1]);
    const ownerMax=Math.max(...ownerRows.map(o=>o[1]),1);
    return `<div class="two-col">
      <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("trend")}</span><h3>Weighted forecast by stage</h3><span class="spacer"></span><span class="cap">probability-adjusted</span></div>
        <div class="wb-body">
          ${stages.map(s=>{ const ds=NX.pipeline.deals.filter(d=>d.stage===s.id); const sum=ds.reduce((a,d)=>a+d.val,0); const w=Math.round(sum*PROB[s.id]);
            return `<div style="padding:13px 0;border-bottom:1px solid var(--hair-2)">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px"><span class="cdot" style="width:8px;height:8px;border-radius:50%;background:${s.color}"></span><span style="font-weight:550;font-size:13px;flex:1">${s.name}</span><span class="cap">${ds.length} deals · ${Math.round(PROB[s.id]*100)}%</span><span class="tnum" style="font-weight:600;font-size:13px;width:80px;text-align:right">${NX.fmt(w)}</span></div>
              <div class="cap-bar" style="height:10px"><i class="ok" style="background:${s.color};width:${Math.max(sum/maxSum*100,3)}%"></i></div>
            </div>`;}).join("")}
          <div style="display:flex;justify-content:space-between;align-items:baseline;padding-top:16px"><span style="font-weight:600">Weighted pipeline</span><span class="display" style="font-size:26px;color:var(--accent)">${NX.fmt(Math.round(weightedTotal))}</span></div>
        </div></div>
      <div class="grid">
        <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("users")}</span><h3>By owner</h3></div>
          <div class="wb-body grid" style="gap:13px">${ownerRows.map(([id,v])=>`<div><div style="display:flex;align-items:center;gap:9px;margin-bottom:7px">${NX.personAv(id,24)}<span style="font-size:12.5px;flex:1">${NX.people[id].name}</span><span class="tnum cap">${NX.fmtK(Math.round(v))}</span></div><div class="meter"><i style="width:${v/ownerMax*100}%"></i></div></div>`).join("")}</div></div>
        <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("sparkle")}</span><h3>Scout's read</h3></div>
          <div class="wb-body"><div class="acard-why" style="margin:0"><span class="wlabel">Forecast</span><span><b>Summit HVAC</b> and <b>Brightside Solar</b> carry 64% of weighted value — both in late stages. Nudge them this week to land the quarter ahead of target.</span></div></div></div>
      </div>
    </div>`;
  }

  const VIEWS={ board:boardView, list:listView, forecast:forecastView };

  NX.registerScreen("pipeline", {
    title:"Pipeline", sub:"Deals", wide:true,
    render(root){
      const deals=NX.pipeline.deals;
      const open=deals.filter(d=>d.stage!=="won").reduce((s,d)=>s+d.val,0);
      const won=deals.filter(d=>d.stage==="won").reduce((s,d)=>s+d.val,0);
      const view = NX.subView || "board";
      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Pipeline</h1><div class="ph-sub">Drag a deal to <b>Won</b> and Forge, Quill & Tally kick off the close-to-onboard flow — contract, project and first invoice, all queued for your approval.</div></div>
          <div class="ph-r"><button class="btn btn-ghost" id="pipe-filter">${NX.icon("filter")}This quarter</button><button class="btn btn-accent" id="new-deal">${NX.icon("plus")}New deal</button></div>
        </div>
        <div class="stat-strip">
          <div class="mini-stat"><div class="ms-k">Open pipeline</div><div class="ms-v">${NX.fmtK(open)}</div></div>
          <div class="mini-stat"><div class="ms-k">Weighted</div><div class="ms-v">${NX.fmtK(Math.round(deals.filter(d=>d.stage!=='won').reduce((a,d)=>a+d.val*PROB[d.stage],0)))}</div></div>
          <div class="mini-stat"><div class="ms-k">Won (QTD)</div><div class="ms-v" style="color:var(--pos)">${NX.fmtK(won)}</div></div>
          <div class="mini-stat"><div class="ms-k">Avg deal</div><div class="ms-v">${NX.fmtK(Math.round(open/deals.filter(d=>d.stage!=='won').length))}</div></div>
        </div>
        <div id="pipe-host">${VIEWS[view]()}</div>`;

      if(view==="board") bindBoard(root);
      if(view==="list") root.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openDeal(b.dataset.open));
      root.querySelector("#new-deal").onclick=()=>NX.toast("New deal — Scout can enrich from a domain or LinkedIn URL",{icon:"sparkle"});
    }
  });

  function bindBoard(root){
    let dragEl=null;
    root.querySelectorAll(".kcard").forEach(card=>{
      card.addEventListener("dblclick",()=>openDeal(card.dataset.deal));
      card.addEventListener("dragstart",()=>{ dragEl=card; card.classList.add("drag"); });
      card.addEventListener("dragend",()=>{ card.classList.remove("drag"); dragEl=null; root.querySelectorAll(".kcol").forEach(c=>c.classList.remove("drop-target")); });
    });
    root.querySelectorAll(".kcol").forEach(col=>{
      const body=col.querySelector(".kcol-body");
      col.addEventListener("dragover",e=>{ e.preventDefault(); col.classList.add("drop-target"); });
      col.addEventListener("dragleave",e=>{ if(!col.contains(e.relatedTarget)) col.classList.remove("drop-target"); });
      col.addEventListener("drop",e=>{ e.preventDefault(); col.classList.remove("drop-target"); if(!dragEl) return;
        const dealId=dragEl.dataset.deal, newStage=col.dataset.stage;
        const deal=NX.pipeline.deals.find(d=>d.id===dealId); const oldStage=deal.stage;
        body.appendChild(dragEl); deal.stage=newStage;
        recount(root);
        if(newStage==="won" && oldStage!=="won"){ wonFlow(deal); }
        else NX.toast(`${deal.co} → ${NX.pipeline.stages.find(s=>s.id===newStage).name}`,{icon:"pipeline"});
      });
    });
  }

  function recount(root){
    NX.pipeline.stages.forEach(stage=>{
      const col=root.querySelector(`.kcol[data-stage="${stage.id}"]`); if(!col) return;
      const deals=NX.pipeline.deals.filter(d=>d.stage===stage.id);
      col.querySelector(".ct").textContent=deals.length;
      col.querySelector(".sum").textContent=NX.fmtK(deals.reduce((s,d)=>s+d.val,0));
    });
  }

  function wonFlow(deal){
    const steps=[
      ["quill","Drafting the contract from your master template…"],
      ["forge","Spinning up the onboarding project + tasks…"],
      ["tally","Queuing the first invoice for approval…"],
      ["pulse","Creating the client workspace…"],
    ];
    NX.drawer(
      `<span style="display:flex;align-items:center;gap:10px">${NX.icon("bolt")} ${deal.co} — Won 🎉</span>`,
      `<div style="font-size:13.5px;color:var(--ink-2);line-height:1.55;margin-bottom:18px">Closing a deal kicks off the automated <b>close-to-onboard</b> flow. Agents are preparing everything — each step lands in your review queue, nothing is sent without your approval.</div>
       <div class="grid" id="flow-steps" style="gap:10px">${steps.map((s,i)=>`<div class="flow-step" data-i="${i}" style="display:flex;gap:11px;align-items:center;padding:12px;border:1px solid var(--hair);border-radius:var(--r-md);opacity:.5;transition:opacity .3s">${NX.agentAvatar(s[0],"")}<div style="flex:1"><div style="font-weight:550;font-size:13px">${NX.agents[s[0]].name}</div><div style="font-size:12px;color:var(--mute)">${s[1]}</div></div><span class="fs-ic cap">queued</span></div>`).join("")}</div>`,
      `<button class="btn btn-ghost" id="flow-close">Close</button><span style="flex:1"></span><button class="btn btn-accent" id="flow-review">${NX.icon("check")}Go to review queue</button>`
    );
    document.querySelector("#flow-close").onclick=()=>document.querySelector(".scrim").click();
    document.querySelector("#flow-review").onclick=()=>{ document.querySelector(".scrim").click(); NX.go("command"); };
    const els=[...document.querySelectorAll(".flow-step")];
    els.forEach((el,i)=> setTimeout(()=>{ el.style.opacity="1"; el.querySelector(".agent").classList.add("thinking");
      setTimeout(()=>{ el.querySelector(".agent").classList.remove("thinking"); el.querySelector(".fs-ic").innerHTML=`<span style="color:var(--pos)">${NX.icon("check")} ready</span>`; },700);
    }, 400+i*820));
  }

  function openDeal(id){
    const d=NX.pipeline.deals.find(x=>x.id===id);
    NX.drawer(`<span style="display:flex;align-items:center;gap:10px">${NX.clientLogo({color:d.color,logo:d.logo},26)} ${d.co}</span>`,
      `<div class="grid" style="gap:14px">
        <div class="ws-kpis" style="grid-template-columns:1fr 1fr;margin:0"><div class="ws-kpi"><div class="wk-k">Deal value</div><div class="wk-v">${NX.fmtK(d.val)}/yr</div></div><div class="ws-kpi"><div class="wk-k">Owner</div><div class="wk-v" style="font-size:15px;display:flex;align-items:center;gap:8px;margin-top:8px">${NX.personAv(d.owner,22)}${NX.people[d.owner].name.split(" ")[0]}</div></div></div>
        <div class="acard-why" style="margin:0"><span class="wlabel">Scout</span><span>${d.note}. Matched the capital-backed ${d.kind} ICP at 88%. Two stakeholders identified; last touch 2 days ago.</span></div>
      </div>`,
      `<button class="btn btn-ghost">${NX.icon("mail")}Log activity</button><span style="flex:1"></span><button class="btn btn-accent">${NX.icon("fileText")}Build proposal</button>`);
  }
})();
