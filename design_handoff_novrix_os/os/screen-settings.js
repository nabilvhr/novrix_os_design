/* =====================================================
   NOVRIX OS — Settings (AI Autonomy · Team · Audit)
   ===================================================== */
(function(){
  const autonomy=[
    { agent:"ledger", action:"Categorize transactions", level:"auto", note:"Match & categorize bank/Stripe feeds." },
    { agent:"ledger", action:"Post month-end close", level:"review", note:"Always needs sign-off — affects reporting." },
    { agent:"tally",  action:"Generate invoices", level:"propose", note:"Draft from delivered work & retainer terms." },
    { agent:"tally",  action:"Send AR chase emails", level:"review", note:"Money-tone messages — human approval required." },
    { agent:"quill",  action:"Draft proposals & SOWs", level:"propose", note:"From master template; you tune & send." },
    { agent:"quill",  action:"Send contracts for signature", level:"review", note:"Legal documents — never auto-sent." },
    { agent:"scout",  action:"Enrich & score prospects", level:"auto", note:"Research, no outbound action." },
    { agent:"scout",  action:"Send outreach sequence steps", level:"propose", note:"You approve batches before they go." },
    { agent:"pulse",  action:"Log calls & set next steps", level:"auto", note:"Activity logging from connected tools." },
    { agent:"forge",  action:"Create projects & assign tasks", level:"propose", note:"On deal-won; you confirm assignments." },
  ];
  const tabs=[["autonomy","AI Autonomy"],["team","Team & roles"],["integrations","Integrations"],["audit","Audit log"]];

  function autRow(a,i){
    return `<div class="aut-row" data-i="${i}">
      <div><div class="ar-name">${NX.agentAvatar(a.agent,"sm")} ${a.action} <span class="cap" style="color:var(--mute)">· ${NX.agents[a.agent].name}</span></div><div class="ar-desc">${a.note}</div></div>
      <div class="aut-toggle">
        <button data-v="auto" class="${a.level==='auto'?'on':''}"><span class="ad"></span>Auto</button>
        <button data-v="propose" class="${a.level==='propose'?'on':''}"><span class="ad"></span>Propose</button>
        <button data-v="review" class="${a.level==='review'?'on':''}"><span class="ad"></span>Approve</button>
      </div>
    </div>`;
  }

  function teamPanel(){
    return `<div class="ws-block"><div class="wb-head"><h3>Team & roles</h3><span class="spacer"></span><button class="btn btn-accent btn-sm">${NX.icon("plus")}Invite</button></div>
      <div class="wb-body" style="padding:0"><div class="tbl-wrap" style="border:0;box-shadow:none;border-radius:0"><table class="tbl"><thead><tr><th>Person</th><th>Role</th><th>Clients</th><th>Visibility</th></tr></thead><tbody>
      ${Object.keys(NX.people).map(id=>{const p=NX.people[id];const cl=NX.clients.filter(c=>c.am===id||c.team.includes(id)).length;
        const vis=p.role.includes("Specialist")?"Assigned only":p.role.includes("Owner")?"Everything":p.role.includes("Account")?"Their accounts":p.role.includes("Sales")?"Pipeline + clients":"Financials";
        return `<tr><td><div class="cell-id">${NX.personAv(id,28)}<span class="nm">${p.name}</span></div></td><td class="c-mute">${p.role}</td><td class="num">${cl||"—"}</td><td>${NX.badge(p.role.includes("Specialist")?"mute":"info",vis)}</td></tr>`;}).join("")}
      </tbody></table></div></div></div>`;
  }

  function integrationsPanel(){
    const ints=[["Stripe","Payments & payouts","billing","pos"],["QuickBooks","Bookkeeping sync","accounting","pos"],["Google Ads","Spend & performance","trend","pos"],["Meta","Spend & performance","trend","pos"],["Gmail","Outreach & replies","mail","pos"],["LinkedIn","Prospect signals","prospecting","warn"]];
    return `<div class="client-grid">${ints.map(it=>`<div class="ws-block"><div class="wb-body" style="display:flex;align-items:center;gap:12px"><span class="k-ic" style="width:38px;height:38px">${NX.icon(it[2])}</span><div style="flex:1"><div style="font-weight:600;font-size:14px">${it[0]}</div><div style="font-size:11.5px;color:var(--mute)">${it[1]}</div></div>${it[3]==="pos"?NX.badge("pos","Connected"):NX.badge("warn","Reauth")}</div></div>`).join("")}</div>`;
  }

  function auditPanel(){
    return `<div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("shield")}</span><h3>Audit log</h3><span class="spacer"></span><span class="cap">Every agent action is logged & reversible</span></div>
      <div class="wb-body"><div class="feed">${NX.feed.concat(NX.feed.slice(0,4)).map((f,i)=>`<div class="feed-item"><div class="feed-rail">${NX.agentAvatar(f.agent,"sm")}<span class="line"></span></div><div class="feed-body"><div class="ftext"><b>${NX.agents[f.agent].name}</b> ${f.text}</div><div class="fmeta"><span class="t">${f.time}</span><span class="t">${NX.icon("shield")} logged${f.undo?' · reversible':''}</span>${f.undo?`<a class="undo">${NX.icon("undo")}Undo</a>`:""}</div></div></div>`).join("")}</div></div></div>`;
  }

  NX.registerScreen("settings", {
    title:"Settings", sub:"AI autonomy & team",
    render(root){
      root.innerHTML=`
        <div class="ph"><div class="ph-l"><h1>Settings</h1><div class="ph-sub">Decide how much each agent does on its own. Trust is the whole product — dial autonomy up where you're confident, keep humans in the loop where it matters.</div></div></div>
        <div id="set-panel"></div>`;
      const panel=root.querySelector("#set-panel");
      const renderPanel=(t)=>{
        if(t==="autonomy"){
          panel.innerHTML=`
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("shield")}</span><h3>Per-action autonomy</h3><span class="spacer"></span>
              <span class="autonomy auto"><span class="ad">${NX.icon("checkSmall")}</span>Auto</span><span class="autonomy propose"><span class="ad">${NX.icon("sparkle")}</span>Propose</span><span class="autonomy review"><span class="ad">${NX.icon("flag")}</span>Approve</span></div>
              <div class="wb-body">${autonomy.map(autRow).join("")}</div></div>
            <div class="ws-block" style="margin-top:var(--gap)"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("sliders")}</span><h3>Confidence threshold</h3></div>
              <div class="wb-body"><div style="font-size:13px;color:var(--ink-2);line-height:1.55;margin-bottom:16px">For <b>Propose</b> actions, only auto-apply when the agent's confidence is above this bar. Lower-confidence items always route to your review queue.</div>
                <div style="display:flex;align-items:center;gap:16px"><input type="range" min="50" max="99" value="85" id="conf-slider" style="flex:1;accent-color:var(--accent)"/><span class="conf" data-level="high"><span class="bars"><i></i><i></i><i></i><i></i></span><span class="val" id="conf-val">85%</span></span></div>
              </div></div>`;
          panel.querySelectorAll(".aut-toggle").forEach(tg=> tg.querySelectorAll("button").forEach(b=> b.onclick=()=>{
            tg.querySelectorAll("button").forEach(x=>x.classList.remove("on")); b.classList.add("on");
            const i=+b.closest(".aut-row").dataset.i; autonomy[i].level=b.dataset.v;
            NX.toast(`${autonomy[i].action} → ${b.textContent.trim()}`,{icon:"shield"});
          }));
          const sl=panel.querySelector("#conf-slider"); sl.oninput=()=>{ panel.querySelector("#conf-val").textContent=sl.value+"%"; const lv=sl.value>80?"high":sl.value>65?"med":"low"; panel.querySelector(".conf").dataset.level=lv; };
        }
        else if(t==="team") panel.innerHTML=teamPanel();
        else if(t==="integrations") panel.innerHTML=integrationsPanel();
        else if(t==="audit") panel.innerHTML=auditPanel();
      };
      renderPanel(NX.subView || "autonomy");
    }
  });
})();
