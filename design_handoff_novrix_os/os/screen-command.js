/* =====================================================
   NOVRIX OS — Command Center (flagship)
   review queue + KPIs + agent activity feed
   approval-card with 3 variants (card / row / split)
   ===================================================== */
(function(){

  /* ----- preview block per artifact type ----- */
  function preview(item){
    const p=item.preview; if(!p) return "";
    let body="";
    if(p.type==="invoice"){
      body=`<table style="width:100%;font-size:12.5px" class="tnum">${p.rows.map((r,i)=>`<tr style="${i>=p.rows.length-1?'font-weight:600;border-top:1px solid var(--hair)':''}"><td style="padding:4px 0;color:var(--ink-2)">${r[0]}</td><td style="padding:4px 0;text-align:right">${r[1]}</td></tr>`).join("")}</table>`;
    } else if(p.type==="diff"){
      body=`<div class="diff">${p.diff.map(d=>`<div class="d-row ${d[0]}"><span class="k">${d[1]}</span><span>${d[2]}</span></div>`).join("")}</div>`;
    } else if(p.type==="list"){
      body=`<ul style="list-style:none;display:flex;flex-direction:column;gap:6px;font-size:12.5px">${p.items.map(t=>`<li style="display:flex;gap:8px;align-items:flex-start"><span style="color:var(--accent);line-height:1.3">▪</span><span>${t}</span></li>`).join("")}</ul>`;
    } else if(p.type==="email"){
      body=`<div style="font-size:12.5px;line-height:1.55;color:var(--ink-2);white-space:pre-wrap">${p.body}</div>`;
    }
    const ic={invoice:"receipt",diff:"fileText",list:"layers",email:"mail"}[p.type]||"file";
    return `<div class="acard-preview"><div class="pv-head">${NX.icon(ic)}${p.title}</div><div class="pv-body">${body}</div></div>`;
  }

  function meta(item){
    return `<div class="acard-meta">${NX.autonomy(item.level)}${NX.confidence(item.conf,item.confVal)}<span class="t">${item.time}</span></div>`;
  }

  function actions(item){
    const editLabel = item.level==="auto" ? "Adjust" : "Edit";
    return `<div class="acard-actions">
      <button class="why-toggle" data-act="why">${NX.icon("chevDown")}Why & details</button>
      <span class="spacer"></span>
      <button class="btn btn-ghost btn-sm" data-act="reject">${NX.icon("x")}Reject</button>
      <button class="btn btn-ghost btn-sm" data-act="edit">${NX.icon("edit")}${editLabel}</button>
      <button class="btn btn-accent btn-sm" data-act="approve">${NX.icon("check")}${item.level==="auto"?"Keep":"Approve"}</button>
    </div>`;
  }

  function stamp(){
    return `<div class="acard-stamp"><span class="st"></span></div>`;
  }

  function renderCard(item){
    const v=NX.state.aqVariant;
    if(v==="split"){
      return `<div class="acard ${item.level!=='auto'?'needs':''}" data-id="${item.id}">
        <div class="acard-l">
          <div class="acard-top"><div class="who">${NX.agentAvatar(item.agent,"",{spark:item.level!=='auto'})}<div class="acard-head-text"><div class="acard-line">${item.line}</div>${meta(item)}</div></div></div>
          <div class="acard-why"><span class="wlabel">Why</span><span>${item.why}</span></div>
          ${actions(item)}
        </div>
        <div class="acard-r">${item.preview?preview(item):`<div class="empty" style="padding:32px"><div class="cap">No preview</div></div>`}</div>
        ${stamp()}</div>`;
    }
    return `<div class="acard ${item.level!=='auto'?'needs':''}" data-id="${item.id}">
      <div class="acard-top">
        <div class="who">${NX.agentAvatar(item.agent,"",{spark:item.level!=='auto'})}<div class="acard-head-text"><div class="acard-line">${item.line}</div>${meta(item)}</div></div>
      </div>
      <div class="acard-why"><span class="wlabel">Why</span><span>${item.why}</span></div>
      ${preview(item)}
      ${actions(item)}
      ${stamp()}</div>`;
  }

  function resolve(card, kind){
    const id=card.dataset.id; const item=NX.queue.find(q=>q.id===id);
    const labels={approve:["approved","Approved"],edit:["edited","Edited & approved"],reject:["rejected","Rejected"],keep:["approved","Kept"]};
    const [cls,txt]=labels[kind]||labels.approve;
    item.status="resolved";
    const st=card.querySelector(".acard-stamp .st");
    st.className="st "+cls;
    st.innerHTML=`${NX.icon(cls==="rejected"?"x":"check")}${txt}<a class="undo">Undo</a>`;
    card.classList.add("done");
    st.querySelector(".undo").onclick=()=>{ item.status="open"; card.classList.remove("done"); updateCount(); };
    updateCount();
    const verb = kind==="reject" ? `Rejected — ${NX.agentLabel(item.agent)}'s action was discarded` : `${txt} · ${NX.agentLabel(item.agent)}'s work applied`;
    NX.toast(verb, { icon: kind==="reject"?"x":"check", undo:()=>{ item.status="open"; card.classList.remove("done"); updateCount(); } });
  }

  function updateCount(){
    const open=NX.queue.filter(q=>q.status==="open").length;
    const c=document.querySelector('.nav-item[data-nav="command"] .nav-count');
    if(c){ c.textContent=open; c.style.display=open?"":"none"; }
    const h=document.querySelector("#aq-count"); if(h) h.textContent=open;
    const batch=document.querySelector(".aq-batch"); if(batch) batch.style.display=open?"":"none";
  }

  function bindCard(card){
    card.querySelectorAll("[data-act]").forEach(b=> b.onclick=()=>{
      const act=b.dataset.act;
      if(act==="why"){ card.classList.toggle("expanded"); b.querySelector("svg").style.transform=card.classList.contains("expanded")?"rotate(180deg)":""; return; }
      if(act==="edit"){ openEdit(card); return; }
      resolve(card, act);
    });
  }

  function openEdit(card){
    const item=NX.queue.find(q=>q.id===card.dataset.id);
    NX.drawer(
      `<span style="display:flex;align-items:center;gap:10px">${NX.agentAvatar(item.agent,"sm")} Edit before approving</span>`,
      `<div class="grid" style="gap:16px">
         <div style="font-size:13px;color:var(--ink-2);line-height:1.5">${item.line}</div>
         <div class="acard-why" style="margin:0"><span class="wlabel">Why</span><span>${item.why}</span></div>
         ${item.preview?preview(item):""}
         <div class="field"><label>Your note to ${NX.agentLabel(item.agent)}</label><textarea class="input" rows="3" placeholder="e.g. lower the retainer to $4,000, keep month-to-month…"></textarea></div>
         <div class="cap">${NX.icon("shield")} Edits are logged to the audit trail and teach ${NX.agentLabel(item.agent)} for next time.</div>
       </div>`,
      `<button class="btn btn-ghost" id="dr-cancel">Cancel</button><span style="flex:1"></span><button class="btn btn-accent" id="dr-save">${NX.icon("check")}Save & approve</button>`
    );
    document.querySelector("#dr-cancel").onclick=()=>document.querySelector(".scrim").click();
    document.querySelector("#dr-save").onclick=()=>{ document.querySelector(".scrim").click(); resolve(card,"edit"); };
  }

  NX.renderQueue = (host) => {
    const items=NX.queue.filter(q=>q.status==="open"||true);
    host.innerHTML=`<div class="aq" data-variant="${NX.state.aqVariant}">${NX.queue.map(renderCard).join("")}</div>`;
    host.querySelectorAll(".acard").forEach(c=>{ bindCard(c); const it=NX.queue.find(q=>q.id===c.dataset.id); if(it.status==="resolved") c.classList.add("done"); });
  };

  /* ----- KPIs ----- */
  function kpiTile(k){
    const dirCls = (k.dir==="up"?"up":"down")+(k.inverse?" inverse":"");
    const arrow = k.dir==="up"?NX.icon("arrowUpRight"):NX.icon("arrowDown");
    return `<div class="kpi">
      <div class="k-top"><span class="k-label">${k.label}</span><span class="k-ic">${NX.icon(k.label.includes("Cash")?"dollar":k.label.includes("Pipeline")?"trend":k.label.includes("AR")?"clock":"users")}</span></div>
      <div class="k-val">${k.cur?`<span class="cur">${k.cur}</span>`:""}${k.val}${k.suffix||""}</div>
      <div class="k-foot"><span class="k-delta ${dirCls}">${arrow}${k.delta}</span><span>${k.foot}</span></div>
      ${NX.spark(k.spark)}
    </div>`;
  }

  /* ----- activity feed ----- */
  function feedItem(f){
    return `<div class="feed-item"><div class="feed-rail">${NX.agentAvatar(f.agent,"sm")}<span class="line"></span></div>
      <div class="feed-body"><div class="ftext">${NX.state.agentStyle==="neutral"?f.text:`<b>${NX.agents[f.agent].name}</b> ${f.text}`}</div>
      <div class="fmeta"><span class="t">${f.time}</span>${f.undo?`<a class="undo">${NX.icon("undo")}Undo</a>`:`<span class="t">${NX.icon("check")} applied</span>`}</div></div></div>`;
  }

  NX.registerScreen("command", {
    title:"Command Center", sub:"What needs you, right now",
    render(root){
      const open=NX.queue.filter(q=>q.status==="open").length;
      root.innerHTML = `
        <div class="working">
          ${NX.agentAvatar("scout","",{thinking:true})}
          <div class="wtext"><b>Scout</b> is enriching 12 new prospects from this morning's import…</div>
          <span class="wdots"><i></i><i></i><i></i></span>
          <button class="btn btn-quiet btn-sm" id="view-prospect">View</button>
        </div>

        <div class="kpis" style="margin-bottom:var(--gap)">${NX.kpis.map(kpiTile).join("")}</div>

        <div class="cmd-grid">
          <section class="cmd-queue">
            <div class="sec-h">
              <h2>Review queue</h2>
              <span class="badge acc"><span class="bdot"></span><span id="aq-count">${open}</span> need you</span>
              <span class="spacer"></span>
              <div class="tabs" id="aq-filter">
                <button class="on" data-f="all">All</button>
                <button data-f="review">Needs you</button>
                <button data-f="propose">Proposed</button>
              </div>
            </div>
            <div class="aq-batch">
              ${NX.icon("sparkle")}
              <span><b id="hc-count">${NX.queue.filter(q=>q.status==="open"&&q.conf==="high"&&q.level!=="review").length}</b> high-confidence items can be approved together</span>
              <span class="spacer"></span>
              <button class="btn btn-sm" style="background:rgba(255,255,255,.16);color:#fff" id="approve-hc">Approve all high-confidence</button>
            </div>
            <div id="queue-host"></div>
          </section>

          <aside class="cmd-side">
            <div class="panel card-pad">
              <div class="sec-h"><h2>Agent activity</h2><span class="spacer"></span><a class="cap" style="color:var(--accent)" data-nav="settings">Audit log →</a></div>
              <div class="feed">${NX.feed.map(feedItem).join("")}</div>
            </div>
            <div class="panel card-pad" style="margin-top:var(--gap)">
              <div class="sec-h"><h2>Today's agenda</h2></div>
              ${agenda()}
            </div>
          </aside>
        </div>`;

      NX.renderQueue(root.querySelector("#queue-host"));
      // filters
      root.querySelectorAll("#aq-filter button").forEach(b=> b.onclick=()=>{
        root.querySelectorAll("#aq-filter button").forEach(x=>x.classList.toggle("on",x===b));
        const f=b.dataset.f;
        root.querySelectorAll(".acard").forEach(c=>{ const it=NX.queue.find(q=>q.id===c.dataset.id);
          c.style.display = f==="all"||it.level===f||(f==="review"&&it.level==="review") ? "" : "none"; });
      });
      // batch approve
      root.querySelector("#approve-hc").onclick=()=>{
        const cards=[...root.querySelectorAll(".acard")].filter(c=>{ const it=NX.queue.find(q=>q.id===c.dataset.id); return it.status==="open"&&it.conf==="high"&&it.level!=="review"; });
        cards.forEach((c,i)=> setTimeout(()=>resolve(c,"approve"), i*90));
        NX.toast(`Approved ${cards.length} high-confidence items`, {icon:"check"});
      };
      root.querySelector("#view-prospect").onclick=()=>NX.go("prospecting");
      root.querySelectorAll("[data-nav]").forEach(n=>n.onclick=()=>NX.go(n.dataset.nav));
      updateCount();
    }
  });

  function agenda(){
    const rows=[
      { ic:"calendar", t:"QBR — Lumen Skincare", s:"2:00 PM · Quill prepped the deck", acc:true },
      { ic:"clock", t:"Harbour Plumbing — AR follow-up", s:"$7,200 · 32 days overdue", acc:false },
      { ic:"users", t:"North Forge onboarding kickoff", s:"Forge created 14 tasks", acc:false },
    ];
    return `<div class="grid" style="gap:10px">${rows.map(r=>`<div style="display:flex;gap:11px;align-items:center"><span class="k-ic" style="width:30px;height:30px">${NX.icon(r.ic)}</span><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:550">${r.t}</div><div style="font-size:11.5px;color:var(--mute)">${r.s}</div></div>${r.acc?NX.badge("acc","Soon"):""}</div>`).join("")}</div>`;
  }

})();
