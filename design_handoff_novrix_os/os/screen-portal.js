/* =====================================================
   NOVRIX OS — Client Portal (companion surface)
   what the CLIENT sees: progress · approve · pay
   ===================================================== */
(function(){
  NX.registerScreen("portal", {
    title:"Client Portal", sub:"What your client sees",
    render(root){
      const c=NX.clientById("golime");
      root.innerHTML=`
        <div class="ph"><div class="ph-l"><h1>Client portal</h1><div class="ph-sub">A lightweight, read-mostly companion for clients — progress, work to approve, and invoices to pay. Same Novrix identity, calmer and simpler than the internal app.</div></div>
          <div class="ph-r"><span class="badge mute">${NX.icon("external")} Preview as ${c.name}</span></div></div>

        <div class="portal-wrap">
          <div class="portal-head">
            <div class="ph-logo" style="background:${c.color}">${c.logo}</div>
            <div style="flex:1"><div style="font-family:var(--f-display);font-weight:600;font-size:22px;letter-spacing:-0.02em">Hi, ${c.name} 👋</div><div style="opacity:.7;font-size:13px;margin-top:2px">Your performance engine, run by Novrix.</div></div>
            <div style="display:flex;align-items:center;gap:9px"><span class="nv-mark" style="width:26px;height:26px"></span><span style="font-family:var(--f-display);font-weight:700;font-size:17px;letter-spacing:-0.04em">no<span style="color:var(--accent)">v</span>rix</span></div>
          </div>

          <div class="ws-kpis" style="grid-template-columns:repeat(4,1fr)">
            <div class="ws-kpi"><div class="wk-k">Spend managed</div><div class="wk-v">$207K</div><div class="wk-s">This month</div></div>
            <div class="ws-kpi"><div class="wk-k">Blended CAC</div><div class="wk-v" style="color:var(--accent)">$290</div><div class="wk-s">↓ 76% vs start</div></div>
            <div class="ws-kpi"><div class="wk-k">ROAS</div><div class="wk-v">4.1×</div><div class="wk-s">Trailing 30d</div></div>
            <div class="ws-kpi"><div class="wk-k">Installs / mo</div><div class="wk-v">720</div><div class="wk-s">↑ from 30</div></div>
          </div>

          <div class="portal-approve" style="margin-bottom:var(--gap)">
            ${NX.icon("sparkle")}
            <div style="flex:1"><div style="font-weight:600;font-size:14px">2 creatives ready for your approval</div><div style="font-size:12.5px;color:var(--ink-2)">Q3 video hooks — your team shared them for sign-off before launch.</div></div>
            <button class="btn btn-ghost btn-sm">Review</button><button class="btn btn-accent btn-sm" id="p-approve">${NX.icon("check")}Approve all</button>
          </div>

          <div class="two-col">
            <div class="grid">
              <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("delivery")}</span><h3>What we're working on</h3></div>
                <div class="wb-body">
                  ${[["Always-on performance media",0.72],["Q3 creative sprint",0.45],["Attribution & reporting",0.9]].map(p=>`<div class="proj-row"><div class="pr-name">${p[0]}</div><div class="pr-meter"><div class="meter ${p[1]>.8?'pos':''}"><i style="width:${p[1]*100}%"></i></div></div><span class="cap tnum">${Math.round(p[1]*100)}%</span></div>`).join("")}
                </div></div>
              <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("activity")}</span><h3>Recent updates</h3></div>
                <div class="wb-body"><div class="tl">
                  ${[["Today","acc","Your team shipped 6 new ad creatives for review"],["2d ago","pos","April performance report is ready"],["1w ago","","Search campaigns restructured — CAC down 8%"]].map(e=>`<div class="tl-item"><div class="when">${e[0]}</div><div class="node"><span class="pin ${e[1]}"></span><span class="line"></span></div><div class="what">${e[2]}</div></div>`).join("")}
                </div></div></div>
            </div>

            <div class="grid">
              <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("billing")}</span><h3>Invoices</h3></div>
                <div class="wb-body grid" style="gap:10px">
                  <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--accent-line);background:var(--accent-soft);border-radius:var(--r-md)"><div style="flex:1"><div style="font-weight:600;font-size:13px">May retainer</div><div class="cap">Due Jun 15 · $36,160</div></div><button class="btn btn-accent btn-sm" id="p-pay">${NX.icon("dollar")}Pay</button></div>
                  ${[["Apr retainer","Paid Apr 14","$36,160"],["Mar retainer","Paid Mar 13","$32,000"]].map(r=>`<div style="display:flex;align-items:center;gap:10px;padding:6px 2px"><div style="flex:1"><div style="font-size:12.5px;font-weight:500">${r[0]}</div><div class="cap">${r[1]}</div></div><span class="tnum" style="font-size:12.5px">${r[2]}</span><span class="status-pay paid"><span class="sd"></span></span></div>`).join("")}
                </div></div>
              <div class="ws-block"><div class="wb-head"><span class="k-ic" style="width:26px;height:26px">${NX.icon("users")}</span><h3>Your team at Novrix</h3></div>
                <div class="wb-body list-rows">
                  ${["amar","priya","diego"].map(id=>{const p=NX.people[id];return `<div class="team-row">${NX.personAv(id,32)}<div style="flex:1"><div class="tr-name">${p.name}</div><div class="tr-role">${p.role.replace("Specialist · ","")}</div></div>${NX.icon("mail","")}</div>`;}).join("")}
                </div></div>
            </div>
          </div>
        </div>`;

      root.querySelector("#p-approve").onclick=(e)=>{ e.target.closest(".portal-approve").innerHTML=`<span style="color:var(--pos);display:flex;align-items:center;gap:8px">${NX.icon("check")}</span><div style="flex:1;font-weight:600;font-size:14px">Thanks! Your team has been notified — these are cleared to launch.</div>`; NX.toast("Client approved 2 creatives",{icon:"check"}); };
      root.querySelector("#p-pay").onclick=()=>NX.toast("Opening secure Stripe checkout…",{icon:"dollar"});
    }
  });
})();
