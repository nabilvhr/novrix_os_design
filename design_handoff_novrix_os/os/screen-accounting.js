/* =====================================================
   NOVRIX OS — Accounting (books & reports)
   the NorthBooks engine, in Novrix skin
   ===================================================== */
(function(){
  const txns=[
    { date:"May 31", desc:"Stripe payout", cat:"Revenue", who:"ledger", amt:36160, dir:"in", status:"matched" },
    { date:"May 30", desc:"Meta Ads — Go Lime", cat:"Ad spend (pass-through)", who:"ledger", amt:-18200, dir:"out", status:"matched" },
    { date:"May 29", desc:"ADOBE *CREATIVE", cat:"Software & Tools", who:"ledger", amt:-329, dir:"out", status:"proposed" },
    { date:"May 29", desc:"Payroll — May", cat:"Payroll", who:"ledger", amt:-42800, dir:"out", status:"matched" },
    { date:"May 28", desc:"UPWORK *5512", cat:"Contractor — Creative", who:"ledger", amt:-1450, dir:"out", status:"proposed" },
    { date:"May 27", desc:"Lumen Skincare — retainer", cat:"Revenue", who:"ledger", amt:20905, dir:"in", status:"matched" },
    { date:"May 26", desc:"Google Workspace", cat:"Software & Tools", who:"ledger", amt:-186, dir:"out", status:"matched" },
  ];
  // monthly P&L (retainers; media spend netted as pass-through)
  const INCOME=94500;
  const PL=[["Revenue — retainers & fees",94500,"in"],["Payroll & benefits",42800,"out"],["Contractors",8200,"out"],["Software & tools",3500,"out"],["Office & operations",4000,"out"]];
  const EXPENSE=PL.filter(r=>r[2]==="out").reduce((s,r)=>s+r[1],0);
  const NET=INCOME-EXPENSE;

  function txnRow(t){
    return `<tr>
      <td class="c-mute" style="white-space:nowrap">${t.date}</td>
      <td><div style="display:flex;align-items:center;gap:9px"><span class="agent sm" title="Categorized by Ledger">${NX.icon("book")}</span><span class="c-strong">${t.desc}</span></div></td>
      <td>${t.status==="proposed"?`<span class="chip" style="height:22px;border:1px dashed var(--accent-line);color:var(--accent);background:var(--accent-soft)">${t.cat} <span style="opacity:.7">· proposed</span></span>`:`<span class="chip">${t.cat}</span>`}</td>
      <td class="num tnum c-strong" style="${t.dir==='in'?'color:var(--pos)':''}">${t.dir==='in'?'+':''}${NX.fmt(Math.abs(t.amt))}</td>
      <td>${t.status==="proposed"?`<button class="btn btn-accent btn-sm" data-cat>${NX.icon("check")}Confirm</button>`:`<span class="status-pay paid"><span class="sd"></span>Matched</span>`}</td>
    </tr>`;
  }
  const fin=(l,v,cls="")=>`<div class="fin-row"><span class="fin-l">${l}</span><span class="fin-v tnum ${cls}">${v}</span></div>`;

  NX.registerScreen("accounting", {
    title:"Accounting", sub:"Books & reports", wide:true,
    render(root){
      const open=txns.filter(t=>t.status==="proposed").length;
      const view = NX.subView || "books";
      const stat=`<div class="stat-strip">
          <div class="mini-stat"><div class="ms-k">Cash on hand</div><div class="ms-v">$284,300</div></div>
          <div class="mini-stat"><div class="ms-k">Income (MTD)</div><div class="ms-v" style="color:var(--pos)">${NX.fmtK(INCOME)}</div></div>
          <div class="mini-stat"><div class="ms-k">Expenses (MTD)</div><div class="ms-v">${NX.fmtK(EXPENSE)}</div></div>
          <div class="mini-stat"><div class="ms-k">Net profit</div><div class="ms-v" style="color:var(--pos)">${NX.fmtK(NET)}</div></div>
        </div>`;

      const booksView=`
        <div class="two-col">
          <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("book")}</span><h3>Transactions — May</h3><span class="spacer"></span>${open?NX.badge("acc",open+" to confirm"):NX.badge("pos","All matched")}</div>
            <div class="wb-body" style="padding:0"><div class="tbl-wrap" style="border:0;border-radius:0;box-shadow:none"><table class="tbl"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th>Status</th></tr></thead><tbody id="tx-body">${txns.map(txnRow).join("")}</tbody></table></div></div></div>
          <div class="grid">
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("sparkle")}</span><h3>Month-end close</h3></div>
              <div class="wb-body grid" style="gap:14px">
                <div class="acard-why" style="margin:0"><span class="wlabel">Ledger</span><span>May is <b>98% reconciled</b>. ${open} transactions need a category from you, then I'll post the close and generate the P&L.</span></div>
                <div><div class="between" style="margin-bottom:7px"><span class="cap">Reconciled</span><span class="cap tnum">98%</span></div><div class="meter pos"><i style="width:98%"></i></div></div>
                <button class="btn btn-accent btn-sm" style="align-self:flex-start" id="close-2">${NX.icon("check")}Confirm ${open} & close</button>
              </div></div>
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("trend")}</span><h3>Profitability by client</h3></div>
              <div class="wb-body grid" style="gap:13px">${NX.clients.slice(0,5).map(c=>`<div style="display:flex;align-items:center;gap:12px"><span style="font-size:12.5px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.name}</span><div class="meter ${c.margin>.5?'pos':c.margin>.4?'':'warn'}" style="width:96px"><i style="width:${c.margin*100}%"></i></div><span class="cap tnum" style="width:36px;text-align:right">${Math.round(c.margin*100)}%</span></div>`).join("")}</div></div>
          </div>
        </div>`;

      const reportsView=`
        <div class="two-col">
          <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("fileText")}</span><h3>Profit &amp; Loss — May 2026</h3><span class="spacer"></span><button class="btn btn-ghost btn-sm">${NX.icon("file")}Export</button></div>
            <div class="wb-body">
              <div class="fin-list">
                ${PL.map(r=>fin(r[0], (r[2]==='in'?'':'−')+NX.fmt(r[1]), r[2]==='in'?'pos':'')).join("")}
              </div>
              <div class="net-hero">
                <div><div class="cap" style="color:var(--mute)">Net profit · May</div><div class="net-val">${NX.fmt(NET)}</div></div>
                <div style="text-align:right"><span class="badge pos"><span class="bdot"></span>${Math.round(NET/INCOME*100)}% margin</span><div class="cap" style="margin-top:7px">+12% vs Apr</div></div>
              </div>
              <div class="cap" style="margin-top:14px;display:flex;gap:7px;align-items:center">${NX.icon("shield")} Generated by Ledger from reconciled May transactions.</div>
            </div></div>
          <div class="grid">
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("billing")}</span><h3>Balance snapshot</h3></div>
              <div class="wb-body"><div class="fin-list compact">
                ${fin("Cash","$284,300")}
                ${fin("Accounts receivable","$21,000")}
                ${fin("Accounts payable","−$12,400")}
              </div><div class="net-hero sm"><span style="font-weight:600">Net position</span><span class="tnum" style="font-weight:600;font-size:17px">$292,900</span></div></div></div>
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("trend")}</span><h3>Cash flow — 6 mo</h3><span class="spacer"></span>${NX.badge("pos","+18%")}</div>
              <div class="wb-body">${NX.spark([42,38,51,47,58,62],400,64)}<div class="cap" style="margin-top:10px">Operating cash trending up vs December.</div></div></div>
          </div>
        </div>`;

      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Accounting</h1><div class="ph-sub">The NorthBooks engine, kept current by Ledger. Bank & Stripe feeds reconcile automatically; you confirm the handful Ledger isn't sure about, then close the month.</div></div>
          <div class="ph-r"><button class="btn btn-accent" id="close-month">${NX.icon("check")}Close May</button></div>
        </div>
        ${stat}
        <div id="acc-host">${view==="reports"?reportsView:booksView}</div>`;

      root.querySelectorAll("[data-cat]").forEach(b=> b.onclick=()=>{ const tr=b.closest("tr"); tr.querySelector("td:nth-child(3)").innerHTML=`<span class="chip">${tr.querySelector(".chip").textContent.replace(" · proposed","")}</span>`; b.outerHTML=`<span class="status-pay paid"><span class="sd"></span>Matched</span>`; NX.toast("Category confirmed · Ledger learned this vendor",{icon:"check"}); });
      const close=()=>NX.toast("May closed · Ledger generated the P&L and balance sheet",{icon:"check"});
      root.querySelector("#close-month").onclick=close;
      const c2=root.querySelector("#close-2"); if(c2) c2.onclick=close;
    }
  });
})();
