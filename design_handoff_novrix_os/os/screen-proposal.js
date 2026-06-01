/* =====================================================
   NOVRIX OS — Proposal & Contract builder
   line items · live preview · send for signature
   ===================================================== */
(function(){
  let items=[
    { name:"Performance media retainer", desc:"Google, Meta, TikTok — build, manage, optimize", qty:1, price:8500 },
    { name:"Creative production", desc:"12 static + 6 video concepts / mo", qty:1, price:3500 },
    { name:"Attribution & reporting", desc:"Tracking setup + weekly dashboards", qty:1, price:1500 },
    { name:"Onboarding & audit", desc:"One-time account audit & setup", qty:1, price:2500 },
  ];

  function liRow(it,i){
    return `<div class="li-row" data-i="${i}">
      <div><div class="li-name" contenteditable="true">${it.name}</div><div class="li-desc" contenteditable="true">${it.desc}</div></div>
      <input class="input" type="text" value="${it.qty}" data-f="qty" />
      <input class="input" type="text" value="$${it.price.toLocaleString()}" data-f="price" />
      <button class="icon-btn" data-del="${i}" title="Remove">${NX.icon("x")}</button>
    </div>`;
  }

  function totals(){
    const sub=items.reduce((s,it)=>s+it.qty*it.price,0);
    const tax=Math.round(sub*0.13), tot=sub+tax;
    return {sub,tax,tot};
  }

  function renderDoc(){
    const {sub,tax,tot}=totals();
    return `<div class="doc" id="doc">
      <div class="doc-head">
        <div><div style="display:flex;align-items:center;gap:9px;margin-bottom:10px"><span class="nv-mark" style="width:26px;height:26px"></span><span style="font-family:var(--f-display);font-weight:700;font-size:18px;letter-spacing:-0.04em">no<span style="color:var(--accent)">v</span>rix</span></div>
          <h2>Statement of Work</h2><div style="color:var(--mute);font-size:12px;margin-top:4px">Performance Media & AI Systems</div></div>
        <div class="doc-meta">SOW-2026-031<br/>PREPARED FOR<br/><b style="color:var(--ink)">Summit HVAC Group</b><br/>VALID 30 DAYS<br/>${new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</div>
      </div>
      <p style="color:var(--ink-2);margin-bottom:6px">This agreement covers a senior, operator-built media engagement. Same hands, same stack — scope below.</p>
      <table><thead><tr><th>Service</th><th class="num">Qty</th><th class="num">Monthly</th></tr></thead>
        <tbody>${items.map(it=>`<tr><td><b>${it.name}</b><div style="font-size:11px;color:var(--mute)">${it.desc}</div></td><td class="num">${it.qty}</td><td class="num tnum">$${it.price.toLocaleString()}</td></tr>`).join("")}</tbody></table>
      <div class="doc-total"><div style="text-align:right;color:var(--mute);font-size:12px;line-height:2"><div>Subtotal</div><div>GST/HST (13%)</div><div style="color:var(--ink);font-weight:600">Total / month</div></div>
        <div style="text-align:right;line-height:2;font-weight:500" class="tnum"><div>$${sub.toLocaleString()}</div><div>$${tax.toLocaleString()}</div><div class="big">$${tot.toLocaleString()}</div></div></div>
      <div style="margin-top:24px;padding-top:16px;border-top:1px solid var(--hair);display:flex;justify-content:space-between;align-items:flex-end">
        <div style="font-size:11px;color:var(--mute)">Term: 6 months, auto-renew · Net 15 · Cancel w/ 30 days notice</div>
        <div style="text-align:center"><div style="width:140px;border-bottom:1.5px solid var(--ink);height:34px"></div><div class="cap" style="margin-top:5px">Authorized signature</div></div>
      </div>
    </div>`;
  }

  NX.registerScreen("proposal", {
    title:"Proposal & Contract", sub:"Builder",
    render(root){
      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Proposal builder</h1><div class="ph-sub">Quill drafted this from your master template for <b>Summit HVAC Group</b>. Add line items, tune pricing & terms — the document preview updates live, then send for e-signature.</div></div>
          <div class="ph-r"><button class="btn btn-ghost" id="ai-redraft">${NX.icon("sparkle")}Ask Quill to redraft</button><button class="btn btn-accent" id="send-sign">${NX.icon("send")}Send for signature</button></div>
        </div>
        <div class="prop-grid">
          <div class="prop-build">
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("layers")}</span><h3>Line items</h3><span class="spacer"></span><span class="cap" id="li-total"></span></div>
              <div class="wb-body"><div id="li-list">${items.map(liRow).join("")}</div>
                <div class="li-add"><button class="btn btn-ghost btn-sm" id="add-li">${NX.icon("plus")}Add custom service</button><button class="btn btn-quiet btn-sm" id="add-from">${NX.icon("sparkle")}Suggest from scope</button></div>
              </div></div>
            <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("fileText")}</span><h3>Terms</h3></div>
              <div class="wb-body grid" style="grid-template-columns:1fr 1fr;gap:14px">
                <div class="field"><label>Term length</label><select class="select"><option>6 months, auto-renew</option><option>Month-to-month</option><option>12 months</option></select></div>
                <div class="field"><label>Payment terms</label><select class="select"><option>Net 15</option><option>Net 30</option><option>Due on receipt</option></select></div>
                <div class="field" style="grid-column:1/-1"><label>Cancellation</label><input class="input" value="30 days written notice" /></div>
              </div></div>
          </div>
          <div id="doc-host">${renderDoc()}</div>
        </div>`;

      bind(root);
    }
  });

  function bind(root){
    const refresh=()=>{ root.querySelector("#doc-host").innerHTML=renderDoc(); const {tot}=totals(); root.querySelector("#li-total").textContent=`$${tot.toLocaleString()}/mo total`; };
    const rebindList=()=>{
      root.querySelectorAll(".li-row input").forEach(inp=> inp.oninput=()=>{ const r=inp.closest(".li-row"); const i=+r.dataset.i; const f=inp.dataset.f;
        if(f==="qty") items[i].qty=parseInt(inp.value)||1; else items[i].price=parseInt(inp.value.replace(/[^0-9]/g,""))||0; refresh(); });
      root.querySelectorAll(".li-name,.li-desc").forEach(c=> c.onblur=()=>{ const r=c.closest(".li-row"); const i=+r.dataset.i; items[i][c.classList.contains("li-name")?"name":"desc"]=c.textContent; refresh(); });
      root.querySelectorAll("[data-del]").forEach(b=> b.onclick=()=>{ items.splice(+b.dataset.del,1); root.querySelector("#li-list").innerHTML=items.map(liRow).join(""); rebindList(); refresh(); });
    };
    rebindList(); refresh();
    root.querySelector("#add-li").onclick=()=>{ items.push({name:"New service",desc:"Describe the deliverable",qty:1,price:1000}); root.querySelector("#li-list").innerHTML=items.map(liRow).join(""); rebindList(); refresh(); };
    root.querySelector("#add-from").onclick=()=>{ items.push({name:"Email & Lifecycle",desc:"Klaviyo flows · 4 campaigns/mo",qty:1,price:1500}); root.querySelector("#li-list").innerHTML=items.map(liRow).join(""); rebindList(); refresh(); NX.toast("Quill suggested a line item from the scope",{icon:"sparkle"}); };
    root.querySelector("#ai-redraft").onclick=()=>NX.toast("Quill is redrafting the narrative…",{icon:"sparkle"});
    root.querySelector("#send-sign").onclick=()=>{
      NX.drawer(`<span style="display:flex;align-items:center;gap:10px">${NX.icon("send")}Send for signature</span>`,
        `<div class="grid" style="gap:14px"><div class="field"><label>To</label><input class="input" value="ops@summithvac.com" /></div>
         <div class="field"><label>Message</label><textarea class="input" rows="3">Hi — attached is the SOW we discussed. Happy to walk through it. Ready when you are.</textarea></div>
         <div class="acard-why" style="margin:0"><span class="wlabel">Quill</span><span>I'll send via e-signature, track opens, and log the signed copy to the client workspace automatically.</span></div></div>`,
        `<button class="btn btn-ghost" onclick="document.querySelector('.scrim').click()">Cancel</button><span style="flex:1"></span><button class="btn btn-accent" id="do-send">${NX.icon("send")}Send</button>`);
      document.querySelector("#do-send").onclick=()=>{ document.querySelector(".scrim").click(); NX.toast("Sent to Summit HVAC for signature · Quill is tracking it",{icon:"check"}); };
    };
  }
})();
