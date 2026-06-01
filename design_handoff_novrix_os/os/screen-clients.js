/* =====================================================
   NOVRIX OS — Clients (list → workspace)
   modern card grid · spark trend · health pills
   ===================================================== */
(function(){
  // a believable spend/CAC trend per client (downward CAC = good)
  const trend = c => { const base=c.cac; return [base*1.9,base*1.6,base*1.4,base*1.25,base*1.1,base].map(Math.round); };

  function card(c){
    return `<div class="cl-card" data-client="${c.id}" style="--cl-color:${c.color}">
      <div class="cl-in">
        <div class="cl-top">${NX.clientLogo(c,42)}<div style="flex:1;min-width:0"><div class="cl-name">${c.name}</div><div class="cl-kind">${c.kind}</div></div>${healthPill(c.health)}</div>
        <div class="cl-spark">
          <div><div class="csk-k">Blended CAC</div><div class="csk-v">$${c.cac}<span style="font-size:11px;color:var(--pos);font-weight:600;margin-left:5px">↓</span></div></div>
          ${NX.spark(trend(c),78,30)}
        </div>
        <div class="cl-stats">
          <div class="cl-stat"><div class="cl-k">Retainer / mo</div><div class="cl-v">${NX.fmtK(c.mrr)}</div></div>
          <div class="cl-stat"><div class="cl-k">Margin</div><div class="cl-v">${Math.round(c.margin*100)}%</div></div>
        </div>
        <div class="cl-foot">${NX.avStack([c.am,...c.team])}<div class="cl-arrow">${NX.icon("chevRight")}</div></div>
      </div>
    </div>`;
  }
  function healthPill(h){ const m={good:["good","Healthy"],watch:["watch","Watch"],risk:["risk","At risk"]}[h]; return `<span class="health-pill ${m[0]}"><span class="hd"></span>${m[1]}</span>`; }

  function mstat(ic,k,v,foot,acc){
    return `<div class="mstat"><div class="ms-top"><span class="ms-k">${k}</span><span class="ms-ic ${acc?'acc':''}">${NX.icon(ic)}</span></div><div class="ms-v">${v}</div><div class="ms-foot">${foot}</div></div>`;
  }

  NX.registerScreen("clients", {
    title:"Clients", sub:`${NX.clients.length} accounts`,
    render(root){
      const totalMRR=NX.clients.reduce((s,c)=>s+c.mrr,0);
      const totalAR=NX.clients.reduce((s,c)=>s+c.ar,0);
      const avgMargin=Math.round(NX.clients.reduce((s,c)=>s+c.margin,0)/NX.clients.length*100);
      root.innerHTML=`
        <div class="ph">
          <div class="ph-l"><h1>Clients</h1><div class="ph-sub">Every account, one connected workspace. The client is the spine — profile, contract, delivery, billing and profitability in one place.</div></div>
          <div class="ph-r"><button class="btn btn-ghost">${NX.icon("filter")}Filter</button><button class="btn btn-accent" id="add-client">${NX.icon("plus")}New client</button></div>
        </div>

        <div class="mstat-strip"></div>`;
      root.querySelector(".mstat-strip").innerHTML =
        mstat("dollar","Recurring revenue", `${NX.fmtK(totalMRR)}<span style="font-size:14px;color:var(--mute)">/mo</span>`, `<span class="up">↑ 14%</span> vs last month`, true) +
        mstat("clients","Active accounts", `${NX.clients.filter(c=>c.status!=="At risk").length}`, `${NX.clients.filter(c=>c.status==="Onboarding").length} onboarding`) +
        mstat("clock","AR outstanding", `<span style="color:var(--neg)">${NX.fmtK(totalAR)}</span>`, `2 accounts overdue`) +
        mstat("trend","Avg gross margin", `${avgMargin}%`, `<span class="up">healthy</span> · 8 accounts`);

      root.insertAdjacentHTML("beforeend", `
        <div class="clients-toolbar">
          <div class="tabs" id="cl-filter"><button class="on" data-f="all">All</button><button data-f="Home Services">Home Services</button><button data-f="DTC">DTC</button><button data-f="risk">Needs attention</button></div>
          <span class="spacer"></span>
          <span class="cap">${NX.clients.length} accounts · ${NX.fmtK(totalMRR)}/mo</span>
        </div>
        <div class="client-grid" id="cl-grid">${NX.clients.map(card).join("")}</div>`);

      const grid=root.querySelector("#cl-grid");
      grid.querySelectorAll(".cl-card").forEach(c=> c.onclick=()=>{ NX.activeClient=c.dataset.client; NX.go("workspace"); });
      root.querySelectorAll("#cl-filter button").forEach(b=> b.onclick=()=>{
        root.querySelectorAll("#cl-filter button").forEach(x=>x.classList.toggle("on",x===b));
        const f=b.dataset.f;
        grid.querySelectorAll(".cl-card").forEach(card=>{ const cl=NX.clientById(card.dataset.client);
          let show = f==="all" || (f==="risk"&&cl.health!=="good") || cl.kind.includes(f);
          card.style.display=show?"":"none"; });
      });
      root.querySelector("#add-client").onclick=()=>NX.toast("New client — Scout can pre-fill from a domain",{icon:"sparkle"});
    }
  });
})();
