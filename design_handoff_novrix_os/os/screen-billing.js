/* =====================================================
   NOVRIX OS — Billing (invoices · subscriptions · AR)
   ===================================================== */
(function(){
  const invoices=[
    { id:"INV-2026-014", client:"maple",  amt:5085,  date:"Jun 1",  due:"Jun 15", status:"draft" },
    { id:"INV-2026-013", client:"lumen",  amt:20905, date:"May 1",  due:"May 15", status:"paid" },
    { id:"INV-2026-012", client:"golime", amt:36160, date:"May 1",  due:"May 15", status:"paid" },
    { id:"INV-2026-011", client:"cedar",  amt:16385, date:"May 1",  due:"May 15", status:"due" },
    { id:"INV-2026-008", client:"harbour",amt:7200,  date:"Apr 1",  due:"Apr 15", status:"over" },
    { id:"INV-2026-007", client:"verde",  amt:5876,  date:"Apr 1",  due:"Apr 15", status:"over" },
    { id:"INV-2026-006", client:"bright", amt:7006,  date:"May 1",  due:"May 15", status:"paid" },
    { id:"INV-2026-005", client:"north",  amt:0,     date:"—",      due:"On setup",status:"draft" },
  ];
  const stMap={paid:["paid","Paid"],due:["due","Due"],over:["over","Overdue"],draft:["draft","Draft"]};

  function invRow(iv){
    const c=NX.clientById(iv.client);
    return `<tr data-inv="${iv.id}">
      <td><span class="mono" style="font-size:11.5px;color:var(--mute)">${iv.id}</span></td>
      <td><div class="cell-id">${NX.clientLogo(c,24)}<span class="nm" style="font-size:13px">${c.name}</span></div></td>
      <td class="num tnum c-strong">${iv.amt?NX.fmt(iv.amt):"—"}</td>
      <td class="c-mute">${iv.date}</td>
      <td class="c-mute">${iv.due}</td>
      <td><span class="status-pay ${stMap[iv.status][0]}"><span class="sd"></span>${stMap[iv.status][1]}</span></td>
      <td class="num">${iv.status==="over"?`<button class="btn btn-ghost btn-sm" data-chase="${iv.id}">${NX.icon("send")}Chase</button>`:iv.status==="draft"&&iv.amt?`<button class="btn btn-accent btn-sm" data-sendinv="${iv.id}">Send</button>`:`<button class="icon-btn" data-inv-more>${NX.icon("more")}</button>`}</td>
    </tr>`;
  }

  NX.registerScreen("billing", {
    title:"Billing", sub:"Invoices · subscriptions · AR", wide:true,
    render(root){
      const ar=invoices.filter(i=>i.status==="over").reduce((s,i)=>s+i.amt,0);
      const due=invoices.filter(i=>i.status==="due").reduce((s,i)=>s+i.amt,0);
      const mrr=NX.clients.reduce((s,c)=>s+c.mrr,0);
      const view = NX.subView || "invoices";

      const stat=`<div class="stat-strip">
          <div class="mini-stat"><div class="ms-k">MRR</div><div class="ms-v">${NX.fmtK(mrr)}</div></div>
          <div class="mini-stat"><div class="ms-k">Collected (MTD)</div><div class="ms-v" style="color:var(--pos)">${NX.fmtK(invoices.filter(i=>i.status==="paid").reduce((s,i)=>s+i.amt,0))}</div></div>
          <div class="mini-stat"><div class="ms-k">Due soon</div><div class="ms-v" style="color:var(--warn)">${NX.fmtK(due)}</div></div>
          <div class="mini-stat"><div class="ms-k">Overdue (AR)</div><div class="ms-v" style="color:var(--neg)">${NX.fmtK(ar)}</div></div>
        </div>`;

      const invoicesView=`
        <div class="working" style="margin-bottom:var(--gap)">${NX.agentAvatar("tally","",{spark:true})}<div class="wtext"><b>Tally</b> generated <b>1 new retainer invoice</b> — waiting on you to send.</div><button class="btn btn-quiet btn-sm" id="to-queue">Review</button></div>
        <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("billing")}</span><h3>Invoices</h3><span class="spacer"></span>
          <div class="tabs" id="inv-filter"><button class="on" data-f="all">All</button><button data-f="over">Overdue</button><button data-f="due">Due</button><button data-f="draft">Drafts</button></div></div>
          <div class="wb-body" style="padding:0"><div class="tbl-wrap" style="border:0;border-radius:0;box-shadow:none"><table class="tbl"><thead><tr><th>Invoice</th><th>Client</th><th class="num">Amount</th><th>Issued</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody id="inv-body">${invoices.map(invRow).join("")}</tbody></table></div></div></div>`;

      const subsView=`
        <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("receipt")}</span><h3>Active subscriptions</h3><span class="spacer"></span><span class="cap">${NX.clients.length} retainers · ${NX.fmtK(mrr)}/mo</span></div>
          <div class="wb-body" style="padding:0"><div class="tbl-wrap" style="border:0;border-radius:0;box-shadow:none"><table class="tbl"><thead><tr><th>Client</th><th>Plan</th><th class="num">Monthly</th><th>Billing</th><th>Renews</th><th>Status</th></tr></thead><tbody>
            ${NX.clients.map(c=>`<tr><td><div class="cell-id">${NX.clientLogo(c,24)}<span class="nm" style="font-size:13px">${c.name}</span></div></td><td class="c-mute">${c.tags[0]} retainer</td><td class="num tnum c-strong">${NX.fmt(c.mrr)}</td><td class="c-mute">Monthly · 1st</td><td class="c-mute">${c.since.replace('20','')}+6mo</td><td><span class="status-pay ${c.status==='Active'?'paid':c.status==='Onboarding'?'due':'over'}"><span class="sd"></span>${c.status}</span></td></tr>`).join("")}
          </tbody></table></div></div></div>`;

      const overdue=invoices.filter(i=>i.status==="over");
      const arView=`
        <div class="working" style="margin-bottom:var(--gap)">${NX.agentAvatar("tally","",{spark:true})}<div class="wtext"><b>Tally</b> drafted <b>${overdue.length} AR chases</b> for overdue accounts — money-tone messages need your approval before they send.</div></div>
        <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("clock")}</span><h3>Overdue — ${NX.fmtK(ar)} across ${overdue.length} accounts</h3></div>
          <div class="wb-body grid" style="gap:14px">
            ${overdue.map(iv=>{const c=NX.clientById(iv.client);return `<div style="display:flex;align-items:center;gap:14px;padding:14px;border:1px solid var(--accent-line);background:var(--accent-soft);border-radius:var(--r-md)">
              ${NX.clientLogo(c,34)}
              <div style="flex:1"><div style="font-weight:600;font-size:13.5px">${c.name}</div><div class="cap">${iv.id} · ${NX.fmt(iv.amt)} · 32 days overdue</div></div>
              <button class="btn btn-ghost btn-sm" data-chase="${iv.id}">${NX.icon("edit")}Review draft</button>
              <button class="btn btn-accent btn-sm" data-send="${iv.id}">${NX.icon("send")}Approve & send</button>
            </div>`;}).join("")}
          </div></div>`;

      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Billing</h1><div class="ph-sub">Tally runs subscriptions, generates invoices the moment work is delivered, and chases AR — every money-tone message waits for your approval.</div></div>
          <div class="ph-r"><button class="btn btn-ghost">${NX.icon("file")}Export</button><button class="btn btn-accent" id="new-inv">${NX.icon("plus")}New invoice</button></div>
        </div>
        ${stat}
        <div id="bill-host">${view==="subscriptions"?subsView:view==="ar"?arView:invoicesView}</div>`;

      root.querySelector("#new-inv").onclick=()=>NX.toast("New invoice — Tally pre-fills from the retainer",{icon:"sparkle"});
      const tq=root.querySelector("#to-queue"); if(tq) tq.onclick=()=>NX.go("command");
      root.querySelectorAll("#inv-filter button").forEach(b=> b.onclick=()=>{
        root.querySelectorAll("#inv-filter button").forEach(x=>x.classList.toggle("on",x===b));
        root.querySelectorAll("#inv-body tr").forEach(tr=>{ const iv=invoices.find(i=>i.id===tr.dataset.inv); tr.style.display=b.dataset.f==="all"||iv.status===b.dataset.f?"":"none"; });
      });
      root.querySelectorAll("[data-chase]").forEach(b=> b.onclick=()=>openChase(invoices.find(i=>i.id===b.dataset.chase)));
      root.querySelectorAll("[data-send]").forEach(b=> b.onclick=()=>{ const c=NX.clientById(invoices.find(i=>i.id===b.dataset.send).client); NX.toast("AR chase sent to "+c.name,{icon:"send"}); b.closest("div").style.opacity=".5"; b.outerHTML=`<span class="status-pay due"><span class="sd"></span>Sent</span>`; });
      root.querySelectorAll("[data-sendinv]").forEach(b=> b.onclick=()=>{ NX.toast("Invoice sent · Tally is tracking payment",{icon:"send"}); b.outerHTML=`<span class="status-pay due"><span class="sd"></span>Sent</span>`; });
    }
  });

  function openChase(iv){
    const c=NX.clientById(iv.client);
    NX.drawer(`<span style="display:flex;align-items:center;gap:10px">${NX.agentAvatar("tally","sm")} AR chase — ${c.name}</span>`,
      `<div class="grid" style="gap:14px">
        <div class="ws-kpis" style="grid-template-columns:1fr 1fr;margin:0"><div class="ws-kpi"><div class="wk-k">Outstanding</div><div class="wk-v" style="color:var(--neg)">${NX.fmt(iv.amt)}</div></div><div class="ws-kpi"><div class="wk-k">Days overdue</div><div class="wk-v">32</div></div></div>
        <div class="acard-preview" style="margin:0"><div class="pv-head">${NX.icon("mail")}To: accounts@${c.id}.ca</div><div class="pv-body" style="white-space:pre-wrap">Hi — following up on ${iv.id} (${NX.fmt(iv.amt)}), now 32 days past due. We'd like to keep things on track — would a 2-instalment plan over June help? Happy to set it up today.</div></div>
        <div class="acard-why" style="margin:0"><span class="wlabel">Why</span><span>Second reminder already sent. Account is flagged at-risk, so Tally proposes a payment-plan option to protect the relationship rather than a hard demand.</span></div>
      </div>`,
      `<button class="btn btn-ghost">${NX.icon("edit")}Edit tone</button><span style="flex:1"></span><button class="btn btn-ghost">Reject</button><button class="btn btn-accent" id="send-chase">${NX.icon("send")}Approve & send</button>`);
    document.querySelector("#send-chase").onclick=()=>{ document.querySelector(".scrim").click(); NX.toast("AR chase sent to "+c.name,{icon:"send"}); };
  }
})();
