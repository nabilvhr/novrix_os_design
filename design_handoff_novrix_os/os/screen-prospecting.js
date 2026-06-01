/* =====================================================
   NOVRIX OS — Prospecting / Outreach console
   import · enriched profiles · sequences · replies
   ===================================================== */
(function(){
  const prospects=[
    { co:"Atlas Garage Doors", logo:"AG", color:"#56607A", contact:"Jordan Ellis", title:"VP Marketing", score:92, signal:"Series A · new CMO 60d ago", stage:"sequence", step:2 },
    { co:"Rivet Roofing", logo:"RR", color:"#C0492F", contact:"Dana Whitfield", title:"Head of Growth", score:88, signal:"PE-backed · hiring 3 growth roles", stage:"replied", step:2 },
    { co:"ClearFlow Plumbing", logo:"CF", color:"#2F6AA3", contact:"Sam Ortega", title:"Owner", score:81, signal:"4 locations · scaling ads", stage:"sequence", step:1 },
    { co:"Brightline Electric", logo:"BE", color:"#B07A14", contact:"Riya Kapoor", title:"Marketing Dir.", score:77, signal:"New website · ramping spend", stage:"new", step:0 },
    { co:"Summit Movers", logo:"SM", color:"#1F8A7A", contact:"Leo Park", title:"COO", score:74, signal:"Franchise · multi-market", stage:"sequence", step:3 },
    { co:"Greenline Pest", logo:"GP", color:"#2E7D55", contact:"Mona Reed", title:"GM", score:69, signal:"Seasonal demand spike", stage:"new", step:0 },
  ];
  const replies=[
    { co:"Rivet Roofing", who:"Dana Whitfield", time:"22m ago", text:"This is timely — we're unhappy with our current agency. Can you share pricing and a couple of home-services case studies?", unread:true },
    { co:"Summit Movers", who:"Leo Park", time:"3h ago", text:"Not right now, but check back in Q3 when we open the Austin market.", unread:false },
  ];

  function prospectRow(p){
    const map={new:["mute","New"],sequence:["info","In sequence"],replied:["acc","Replied"]};
    return `<tr data-co="${p.co}">
      <td><div class="cell-id">${NX.clientLogo({color:p.color,logo:p.logo},28)}<div><div class="nm">${p.co}</div><div class="sub">${p.contact} · ${p.title}</div></div></div></td>
      <td><span style="font-size:12px;color:var(--ink-2)">${p.signal}</span></td>
      <td class="num"><span class="conf" data-level="${p.score>85?'high':p.score>72?'med':'low'}"><span class="bars"><i></i><i></i><i></i><i></i></span><span class="val">${p.score}</span></span></td>
      <td>${NX.badge(map[p.stage][0],map[p.stage][1])}</td>
      <td class="num"><button class="btn btn-ghost btn-sm" data-view="${p.co}">View</button></td>
    </tr>`;
  }

  NX.registerScreen("prospecting", {
    title:"Prospecting", sub:"Outreach console", wide:true,
    render(root){
      const view = NX.subView || "prospects";
      const stat=`<div class="stat-strip">
          <div class="mini-stat"><div class="ms-k">In sequences</div><div class="ms-v">142</div></div>
          <div class="mini-stat"><div class="ms-k">Open rate</div><div class="ms-v">61%</div></div>
          <div class="mini-stat"><div class="ms-k">Reply rate</div><div class="ms-v" style="color:var(--pos)">14%</div></div>
          <div class="mini-stat"><div class="ms-k">Meetings booked</div><div class="ms-v">7 <span style="font-size:13px;color:var(--mute)">/ mo</span></div></div>
        </div>`;

      const prospectsView=`
        <div class="working" style="margin-bottom:var(--gap)">${NX.agentAvatar("scout","",{thinking:true})}<div class="wtext"><b>Scout</b> enriched <b>38 prospects</b> this morning · 20 ready to push into "Operator outreach"</div><button class="btn btn-quiet btn-sm" id="review-enrich">Review in queue</button></div>
        ${stat}
        <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("target")}</span><h3>Enriched prospects</h3><span class="spacer"></span><span class="cap">${prospects.length} matched · scored vs ICP</span></div>
          <div class="wb-body" style="padding:0"><div class="tbl-wrap" style="border:0;border-radius:0;box-shadow:none"><table class="tbl"><thead><tr><th>Company</th><th>Signal</th><th class="num">ICP</th><th>Stage</th><th></th></tr></thead><tbody>${prospects.map(prospectRow).join("")}</tbody></table></div></div></div>`;

      const sequencesView=`
        ${stat}
        <div class="two-col">
          <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("pipeline")}</span><h3>Operator outreach</h3><span class="spacer"></span>${NX.badge("info","142 active")}</div>
            <div class="wb-body">
              <div class="seq-step done"><div class="ss-num">1</div><div><div style="font-weight:550;font-size:12.5px">Intro — the operator angle</div><div style="font-size:11px;color:var(--mute)">Day 0 · sent · 64% open</div></div></div>
              <div class="seq-step done"><div class="ss-num">2</div><div><div style="font-weight:550;font-size:12.5px">Case study — Go Lime</div><div style="font-size:11px;color:var(--mute)">Day 3 · sent · 58% open</div></div></div>
              <div class="seq-step active"><div class="ss-num">3</div><div><div style="font-weight:550;font-size:12.5px">The numbers + soft CTA</div><div style="font-size:11px;color:var(--accent)">Day 6 · 20 queued — needs approval</div></div></div>
              <div class="seq-step"><div class="ss-num">4</div><div><div style="font-weight:550;font-size:12.5px">Break-up note</div><div style="font-size:11px;color:var(--mute)">Day 12 · scheduled</div></div></div>
              <button class="btn btn-accent btn-sm" style="margin-top:14px" id="approve-step">${NX.icon("check")}Approve 20 sends</button>
            </div></div>
          <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("inbox")}</span><h3>All sequences</h3></div>
            <div class="wb-body list-rows">
              ${[["Operator outreach","142 active · 14% reply","info"],["DTC founders Q3","68 active · 11% reply","info"],["Re-engage cold","running · paused","mute"]].map(s=>`<div class="lr"><div class="lr-main"><div class="lr-t">${s[0]}</div><div class="lr-s">${s[1]}</div></div>${NX.badge(s[2],s[2]==='mute'?'Paused':'Live')}</div>`).join("")}
            </div></div>
        </div>`;

      const repliesView=`
        ${stat}
        <div class="ws-block" style="max-width:760px"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("inbox")}</span><h3>Reply inbox</h3><span class="spacer"></span>${NX.badge("acc",replies.filter(r=>r.unread).length+" new")}</div>
          <div class="wb-body grid" style="gap:10px">${replies.map(r=>`<div class="reply-row ${r.unread?'unread':''}" data-reply="${r.co}"><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><b style="font-size:13px">${r.who}</b><span class="cap">${r.co}</span><span class="cap" style="margin-left:auto">${r.time}</span></div><div style="font-size:12.5px;color:var(--ink-2);line-height:1.45">${r.text}</div></div></div>`).join("")}</div></div>`;

      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Prospecting</h1><div class="ph-sub">Scout imports lists, enriches & scores against your ICP, and runs outreach sequences. You step in only to approve sends that need a human touch — and to handle replies.</div></div>
          <div class="ph-r"><button class="btn btn-ghost" id="import-btn">${NX.icon("upload")}Import list</button><button class="btn btn-accent" id="new-seq">${NX.icon("plus")}New sequence</button></div>
        </div>
        <div id="pros-host">${view==="sequences"?sequencesView:view==="replies"?repliesView:prospectsView}</div>`;

      root.querySelector("#import-btn").onclick=()=>NX.toast("Drop a CSV — Scout enriches & scores each row",{icon:"upload"});
      root.querySelector("#new-seq").onclick=()=>NX.toast("New sequence — Scout drafts the copy, you approve the sends",{icon:"sparkle"});
      const re=root.querySelector("#review-enrich"); if(re) re.onclick=()=>NX.go("command");
      const as=root.querySelector("#approve-step"); if(as) as.onclick=(e)=>{ e.target.closest("button").outerHTML=`<div class="cap" style="margin-top:14px;color:var(--pos)">${NX.icon("check")} 20 sends approved · Scout is sending now</div>`; NX.toast("Approved 20 sends in Operator outreach",{icon:"check"}); };
      root.querySelectorAll("[data-reply]").forEach(r=> r.onclick=()=>openReply(r.dataset.reply, replies.find(x=>x.co===r.dataset.reply)));
      root.querySelectorAll("[data-view]").forEach(b=> b.onclick=()=>openProspect(prospects.find(p=>p.co===b.dataset.view)));
    }
  });

  function openProspect(p){
    NX.drawer(`<span style="display:flex;align-items:center;gap:10px">${NX.clientLogo({color:p.color,logo:p.logo},26)} ${p.co}</span>`,
      `<div class="grid" style="gap:14px">
        <div class="ws-kpis" style="grid-template-columns:1fr 1fr;margin:0"><div class="ws-kpi"><div class="wk-k">ICP score</div><div class="wk-v">${p.score}</div></div><div class="ws-kpi"><div class="wk-k">Contact</div><div class="wk-v" style="font-size:14px;margin-top:8px">${p.contact}</div><div class="wk-s">${p.title}</div></div></div>
        <div class="acard-why" style="margin:0"><span class="wlabel">Scout</span><span>${p.signal}. Matches the capital-backed home-services ICP. I drafted a personalized intro referencing their recent expansion — ready in the sequence.</span></div>
      </div>`,
      `<button class="btn btn-ghost">${NX.icon("mail")}View drafts</button><span style="flex:1"></span><button class="btn btn-accent">${NX.icon("pipeline")}Push to pipeline</button>`);
  }
  function openReply(co,r){
    NX.drawer(`<span style="display:flex;align-items:center;gap:10px">${NX.icon("inbox")} ${r.who} · ${co}</span>`,
      `<div class="grid" style="gap:14px"><div style="padding:13px;background:var(--surface-2);border-radius:var(--r-md);font-size:13px;line-height:1.5">${r.text}</div>
        <div class="acard-why" style="margin:0"><span class="wlabel">Scout drafted</span><span>Thanks Dana — glad it landed. We work almost entirely with capital-backed home-services brands; Go Lime is a good comp. Pricing depends on spend, but most start at $4.5K/mo. Want a 30-min walkthrough Thursday?</span></div>
        <div class="cap">${NX.icon("flag")} This reply mentions pricing — Scout flagged it for your approval before sending.</div></div>`,
      `<button class="btn btn-ghost">${NX.icon("edit")}Edit</button><span style="flex:1"></span><button class="btn btn-accent" id="send-reply">${NX.icon("send")}Approve & send</button>`);
    document.querySelector("#send-reply").onclick=()=>{ document.querySelector(".scrim").click(); NX.toast("Reply approved & sent to "+r.who,{icon:"send"}); };
  }
})();
