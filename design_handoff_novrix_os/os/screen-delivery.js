/* =====================================================
   NOVRIX OS — Delivery (projects · tasks · capacity)
   ===================================================== */
(function(){
  const tasks=[
    { t:"Restructure Search campaigns", client:"golime", who:"priya", due:"Today", status:"prog", pr:"high" },
    { t:"6 new video hooks — Q3 sprint", client:"lumen", who:"tom", due:"Tomorrow", status:"prog", pr:"med" },
    { t:"Conversion tracking — GA4 + server-side", client:"maple", who:"priya", due:"Jun 4", status:"todo", pr:"high" },
    { t:"Landing page creative refresh", client:"cedar", who:"diego", due:"Jun 5", status:"todo", pr:"med" },
    { t:"Onboarding audit — North Forge", client:"north", who:"diego", due:"Jun 3", status:"review", pr:"high" },
    { t:"Monthly report — Lumen", client:"lumen", who:"priya", due:"Done", status:"done", pr:"low" },
    { t:"LSA setup — BrightPath", client:"bright", who:"priya", due:"Jun 6", status:"todo", pr:"med" },
    { t:"Creative QA — Cedar batch 4", client:"cedar", who:"diego", due:"Today", status:"review", pr:"med" },
  ];
  const cols=[["todo","To do","#A8A296"],["prog","In progress","#2F6AA3"],["review","Review","#B07A14"],["done","Done","#2E7D55"]];

  function taskCard(t){
    const c=NX.clientById(t.client);
    return `<div class="kcard" draggable="true" data-task="${t.t}">
      <div style="display:flex;align-items:center;gap:7px;margin-bottom:8px">${NX.clientLogo(c,20)}<span style="font-size:11px;color:var(--mute);flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.name}</span>${t.pr==="high"?`<span style="flex:none" title="High priority">${NX.badge("neg","High",false)}</span>`:""}</div>
      <div style="font-weight:550;font-size:13px;line-height:1.35">${t.t}</div>
      <div class="k-foot"><span class="cap">${NX.icon("clock","")} ${t.due}</span>${NX.personAv(t.who,22)}</div>
    </div>`;
  }
  function column(col){
    const list=tasks.filter(t=>t.status===col[0]);
    return `<div class="kcol" data-status="${col[0]}"><div class="kcol-head"><span class="dot" style="background:${col[2]}"></span><span class="nm">${col[1]}</span><span class="ct">${list.length}</span></div><div class="kcol-body">${list.map(taskCard).join("")}</div></div>`;
  }

  function capacityRow(id){
    const p=NX.people[id]; const pct=Math.round(p.cap*100);
    const cls=pct>95?"over":pct>85?"high":"ok";
    return `<div class="cap-row">
      <div class="cap-person">${NX.personAv(id,28)}<div><div style="font-size:12.5px;font-weight:550">${p.name}</div><div style="font-size:10.5px;color:var(--mute)">${p.role}</div></div></div>
      <div class="cap-bar"><i class="${cls}" style="width:${Math.min(pct,100)}%"></i><span class="seg-label">${pct>100?'OVER':''}</span></div>
      <span class="cap-pct" style="${cls==='over'?'color:var(--neg)':cls==='high'?'color:var(--warn)':''}">${pct}%</span>
    </div>`;
  }

  NX.registerScreen("delivery", {
    title:"Delivery", sub:"Projects · tasks · capacity", wide:true,
    render(root){
      const specialists=["priya","diego","tom","elise","amar"];
      const avgCap=Math.round(specialists.reduce((s,id)=>s+NX.people[id].cap,0)/specialists.length*100);
      const view = NX.subView || "board";
      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Delivery</h1><div class="ph-sub">People work across many clients at once. Forge assigns tasks by capacity & category fit — keep an eye on utilization so no one tips over.</div></div>
          <div class="ph-r"><button class="btn btn-ghost" id="dv-filter">${NX.icon("filter")}All clients</button><button class="btn btn-accent">${NX.icon("plus")}New task</button></div>
        </div>

        <div class="stat-strip">
          <div class="mini-stat"><div class="ms-k">Active tasks</div><div class="ms-v">${tasks.filter(t=>t.status!=="done").length}</div></div>
          <div class="mini-stat"><div class="ms-k">Due today</div><div class="ms-v" style="color:var(--warn)">${tasks.filter(t=>t.due==="Today").length}</div></div>
          <div class="mini-stat"><div class="ms-k">Team utilization</div><div class="ms-v" style="${avgCap>85?'color:var(--warn)':''}">${avgCap}%</div></div>
          <div class="mini-stat"><div class="ms-k">Over capacity</div><div class="ms-v" style="color:var(--neg)">${specialists.filter(id=>NX.people[id].cap>0.95).length} <span style="font-size:13px;color:var(--mute)">person</span></div></div>
        </div>

        <div class="view-bar" style="display:none"></div>

        <div id="dv-board" style="display:${view==='board'?'':'none'}"><div class="kanban">${cols.map(column).join("")}</div></div>

        <div id="dv-list" style="display:${view==='list'?'':'none'}">
          <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Task</th><th>Client</th><th>Owner</th><th>Stage</th><th>Due</th></tr></thead><tbody>
            ${tasks.map(t=>{const c=NX.clientById(t.client); const st=cols.find(x=>x[0]===t.status);
              return `<tr><td><div style="display:flex;align-items:center;gap:9px"><span class="health-dot" style="background:${t.pr==='high'?'var(--neg)':t.pr==='med'?'var(--warn)':'var(--faint)'}"></span><span class="c-strong">${t.t}</span></div></td><td><div class="cell-id">${NX.clientLogo(c,22)}<span style="font-size:12.5px">${c.name}</span></div></td><td>${NX.personAv(t.who,24)}</td><td><span class="chip line" style="gap:7px"><span class="cdot" style="background:${st[2]}"></span>${st[1]}</span></td><td class="c-mute">${t.due}</td></tr>`;}).join("")}
          </tbody></table></div>
        </div>

        <div id="dv-capacity" style="display:${view==='capacity'?'':'none'}">
          <div class="two-col">
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("users")}</span><h3>Team capacity — this week</h3><span class="spacer"></span><span class="cap">Billable load vs. available hours</span></div>
              <div class="wb-body"><div class="cap-grid">${specialists.map(capacityRow).join("")}</div></div></div>
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("sparkle")}</span><h3>Forge suggests</h3></div>
              <div class="wb-body grid" style="gap:12px">
                <div class="acard-why" style="margin:0"><span class="wlabel">Rebalance</span><span><b>Priya is at 94%.</b> Move "LSA setup — BrightPath" to next week, or reassign GA4 tracking to Diego (78%).</span></div>
                <button class="btn btn-accent btn-sm" style="align-self:flex-start" id="rebalance">${NX.icon("check")}Apply rebalance</button>
                <div class="hr"></div>
                <div class="acard-why" style="margin:0"><span class="wlabel">Heads-up</span><span>North Forge onboarding adds ~12 hrs next week. Tom (45%) has room for the video workstream.</span></div>
              </div></div>
          </div>
        </div>`;

      bindDnD(root);
      const rb=root.querySelector("#rebalance"); if(rb) rb.onclick=()=>NX.toast("Rebalanced — Priya freed up, Diego picked up GA4 tracking",{icon:"check",undo:()=>{}});
    }
  });

  function bindDnD(root){
    let dragEl=null;
    const rebind=()=>root.querySelectorAll(".kcard").forEach(card=>{
      card.draggable=true;
      card.ondragstart=()=>{ dragEl=card; card.classList.add("drag"); };
      card.ondragend=()=>{ card.classList.remove("drag"); dragEl=null; root.querySelectorAll(".kcol").forEach(c=>c.classList.remove("drop-target")); };
    });
    rebind();
    root.querySelectorAll("#dv-board .kcol").forEach(col=>{
      col.addEventListener("dragover",e=>{ e.preventDefault(); col.classList.add("drop-target"); });
      col.addEventListener("dragleave",e=>{ if(!col.contains(e.relatedTarget)) col.classList.remove("drop-target"); });
      col.addEventListener("drop",e=>{ e.preventDefault(); col.classList.remove("drop-target"); if(!dragEl) return;
        col.querySelector(".kcol-body").appendChild(dragEl);
        const t=tasks.find(x=>x.t===dragEl.dataset.task); if(t) t.status=col.dataset.status;
        root.querySelectorAll("#dv-board .kcol").forEach(c=>c.querySelector(".ct").textContent=c.querySelectorAll(".kcard").length);
      });
    });
  }
})();
