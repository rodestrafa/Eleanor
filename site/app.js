(function(){
"use strict";
const D = window.OFFERING, E = D.e2e;
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const domById = id => D.domains.find(d => d.id === id);
const agById = id => D.agencies.find(a => a.id === id);
const vidById = id => D.videos.find(v => v.id === id);
const st = a => D.statuses[a.status] || Object.values(D.statuses)[0];
const hasVideo = a => !!(a.video && vidById(a.video) && vidById(a.video).file);
function store(k, v){ try{ if(v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); }catch{ return null; } }
/* Only http(s) links are rendered as href (defence in depth for URLs coming from data.js) */
const safeUrl = u => { const t = String(u ?? "").trim(); return /^https?:\/\//i.test(t) ? t : ""; };
const EXT = 'target="_blank" rel="noopener noreferrer"';
const ICON = t => { const fr = {concept:0, build:0.5, beta:0.75, ok:1}[t] ?? 0, r = 7, c = 9, a = fr*2*Math.PI - Math.PI/2;
  const arc = fr >= 1 ? `<circle cx="${c}" cy="${c}" r="${r}" fill="var(--sc)"/><path d="M5.6 9.2l2.3 2.3 4.5-4.6" fill="none" stroke="var(--panel)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    : fr > 0 ? `<path d="M${c} ${c} L${c} ${c-r} A${r} ${r} 0 ${fr>0.5?1:0} 1 ${(c+r*Math.cos(a)).toFixed(2)} ${(c+r*Math.sin(a)).toFixed(2)} Z" fill="var(--sc)"/>` : "";
  return `<svg class="sicon" viewBox="0 0 18 18" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--sc)" stroke-width="2" ${fr===0?'stroke-dasharray="3 2.4"':''}/>${arc}</svg>`; };
const spill = a => { const s = st(a); return `<span class="spill st-${s.tone}">${ICON(s.tone)}${esc(s.label)}</span>`; };
const domColor = { tm:"#4f9dff", eng:"#00DFED", ena:"#3ddc97", opt:"#b69cff" };
const G = D.governanceModel;
const LVC = ["#7aa7ff","#4fc3e8","#00DFED","#3ddc97","#ffb547"];
/* Tool icons (assets/icons.js) */
const IC = window.QS_ICONS || [], ICG = window.QS_ICON_GROUPS || [];
const icById = id => IC.find(i => i.id === id);
const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.299*((n>>16)&255) + 0.587*((n>>8)&255) + 0.114*(n&255))/255; };
const icFg = i => lum(i.color) > .62 ? "#111111" : "#ffffff";
function icoHTML(id){ const i = icById(id); if(!i) return "";
  if(i.kind === "line") return `<span class="ico line" role="img" aria-label="${esc(i.label)}" title="${esc(i.label)}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${i.path}"/></svg></span>`;
  const style = `background:${i.color};color:${icFg(i)}`;
  if(i.kind === "mono") return `<span class="ico" style="${style}" role="img" aria-label="${esc(i.label)}" title="${esc(i.label)}"><b aria-hidden="true">${esc(i.text)}</b></span>`;
  return `<span class="ico" style="${style}" role="img" aria-label="${esc(i.label)}" title="${esc(i.label)}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="${i.path}"/></svg></span>`; }

/* ---------- Theme (dark by default, like the recruiting site) ---------- */
function setModo(m){ document.documentElement.setAttribute("data-modo", m); store("qs-modo", m); document.querySelectorAll("[data-modo-toggle]").forEach(b => b.textContent = m === "claro" ? "Dark theme" : "Light theme"); }
setModo(store("qs-modo") === "claro" ? "claro" : "oscuro");
document.querySelectorAll("[data-modo-toggle]").forEach(b => b.addEventListener("click", () => setModo(document.documentElement.getAttribute("data-modo") === "claro" ? "oscuro" : "claro")));

/* ---------- Hero ---------- */
$("#appname").innerHTML = esc(D.meta.title) + `<span>${esc(D.meta.subtitle)}</span>`;
$("#ver").textContent = D.meta.version + " · " + D.meta.updated;
$("#f-meta").textContent = D.meta.owner + " · " + D.meta.version + " · " + D.meta.updated;
$("#h-eyebrow").textContent = D.hero.eyebrow;
$("#h-version").textContent = D.meta.version;
$("#h-title").textContent = D.hero.title;
$("#h-lead").textContent = D.hero.lead;
$("#h-quote").textContent = D.hero.quote;
const prod = D.agencies.filter(a => a.status === "productiva").length;
$("#kpis").innerHTML = [["k-br", D.domains.length, "QSE domains"], ["", D.agencies.length, "agencies on the map"], ["k-ok", prod, "productive agencies"], ["k-br", D.videos.filter(v => v.file).length, "videos available"]]
  .map(([c,n,l]) => `<div class="panel kpi ${c}"><b>${n}</b><span>${esc(l)}</span></div>`).join("");
$("#mm-gov").innerHTML = `<a href="#governance">${esc(D.governance.name)} ›</a>`;
$("#mm-cols").innerHTML = D.domains.map(d => { const ags = D.agencies.filter(a => a.domain === d.id);
  return `<button class="mm-col" style="--dc:${domColor[d.id]||'var(--brand)'}" data-dom="${d.id}"><b>${esc(d.name)}</b><i>${esc(d.purpose)}</i><span class="mm-dots">${ags.map(a => `<span class="st-${st(a).tone}" title="${esc(a.name)} · ${esc(st(a).label)}"></span>`).join("")}</span></button>`; }).join("");
$("#mm-cols").addEventListener("click", e => { const b = e.target.closest("[data-dom]"); if(b){ selectDomain(b.dataset.dom); $("#ecosystem").scrollIntoView(); } });

/* ---------- Mindset shift ---------- */
{ const S = D.shift;
  $("#sh-eyebrow").textContent = S.eyebrow; $("#sh-title").textContent = S.title; $("#sh-intro").textContent = S.intro;
  $("#sh-rows").innerHTML = `<div class="shift-row head"><span>Traditional QA</span><span></span><span>Agent-based QA</span></div>` +
    S.rows.map(([a,b]) => `<div class="shift-row"><span class="from">${esc(a)}</span><span class="arrow" aria-hidden="true">→</span><span class="to">${esc(b)}</span></div>`).join("");
  $("#sh-trust").innerHTML = `<span class="eyebrow">Our differentiator</span><h3>${esc(S.trust.name)}</h3><p>${esc(S.trust.text)}</p><div class="trust-pillars">${S.trust.pillars.map(p => `<div class="trust-p">${icoHTML(p.icon)}<div><b>${esc(p.name)}</b><span>${esc(p.text)}</span></div></div>`).join("")}</div>`;
  $("#sh-stats").innerHTML = S.stats.map(x => `<div class="panel stat"><b>${esc(x.n)}</b><p>${esc(x.text)}</p>${safeUrl(x.url) ? `<a href="${esc(safeUrl(x.url))}" ${EXT}>Source: ${esc(x.source)}</a>` : `<span class="small muted">Source: ${esc(x.source)}</span>`}</div>`).join("");
}

/* ---------- Concepts ---------- */
$("#concepts-list").innerHTML = D.concepts.map((c,i) => `<div class="panel concept"><span class="num">${i+1} of ${D.concepts.length}</span><h3>${esc(c.name)}</h3><span class="tag">${esc(c.tag)}</span><p>${esc(c.text)}</p><ul>${c.examples.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");

/* ---------- Ecosystem ---------- */
let filter = store("qs-filter") || "all"; if(!(filter in D.statuses) && filter !== "video") filter = "all";
let selDom = store("qs-dom") || D.domains[0].id; if(!domById(selDom)) selDom = D.domains[0].id;
const passes = a => filter === "all" || filter === a.status || (filter === "video" && hasVideo(a));
function renderLegend(){
  const any = filter in D.statuses;
  $("#stlegend").innerHTML = Object.entries(D.statuses).map(([k,s]) => `<button class="stl st-${s.tone} ${any && filter!==k ? 'fade':''}" data-f="${k}" aria-pressed="${filter===k}"><span class="h">${ICON(s.tone)}${esc(s.label)}<b>${D.agencies.filter(a=>a.status===k).length}</b></span><span class="d">${esc(s.text||'')}</span></button>`).join("");
  $("#legend").innerHTML = `<span class="small muted">Maturity legend: click a status to filter the agencies.</span><div class="filters" role="group" aria-label="Filter agencies">${[["all","All"],["video","With video"]].map(([k,l]) => `<button class="chipbtn" data-f="${k}" aria-pressed="${filter===k}">${l}</button>`).join("")}</div>`;
}
const onFilter = e => { const b = e.target.closest("[data-f]"); if(!b) return; filter = (filter === b.dataset.f && b.dataset.f !== "all") ? "all" : b.dataset.f; store("qs-filter", filter); renderEco(); };
$("#legend").addEventListener("click", onFilter); $("#stlegend").addEventListener("click", onFilter);
const agBtn = a => { const s = st(a); return `<li><button class="ag-btn st-${s.tone} ${passes(a)?'':'dim'}" data-ag="${a.id}" title="${esc(s.label)}">${ICON(s.tone)}<span>${esc(a.name)}</span>${hasVideo(a)?'<span class="v">video</span>':''}</button></li>`; };
function renderEco(){
  renderLegend();
  $("#gov").innerHTML = G ? `<div class="gov-top"><b>${esc(D.governance.name)}</b><span class="t">${esc(G.title)}</span><a class="btn sm primary" href="#governance">Explore the governance model →</a></div>
    <p class="small muted" style="margin-top:6px;max-width:95ch">${esc(G.what)}</p>
    <div class="gov-f">${G.foundations.map(f => `<span class="chip" title="${esc(f.text)}">${esc(f.name)}</span>`).join("")}</div>
    <div class="gov-lv"><span class="small muted">Maturity levels</span>${G.levels.map(l => `<span class="lvpill" title="${esc(l.focus)}"><span class="lvn" style="background:${LVC[l.n-1]}">${l.n}</span>${esc(l.name)}</span>`).join("")}</div>`
    : `<b>${esc(D.governance.name)}</b><span class="small muted">${esc(D.governance.text)}</span>`;
  $("#eco").innerHTML = D.domains.map(d => { const ags = D.agencies.filter(a => a.domain === d.id);
    return `<div class="panel dom ${d.id===selDom?'sel':''}" style="--dc:${domColor[d.id]||'var(--brand)'}">
    <button class="dom-head" data-dom="${d.id}" aria-pressed="${d.id===selDom}"><h3>${esc(d.name)}</h3><span class="q">${esc(d.purpose)}</span></button>
    <div class="dombar" aria-hidden="true">${ags.slice().sort((x,y)=>st(y).step-st(x).step).map(a=>`<span class="st-${st(a).tone}" style="flex:1"></span>`).join("")}</div>
    <div class="dom-hitl"><span class="muted">HitL</span><span class="who">${esc(d.hitl)}</span><span class="small muted" style="margin-left:auto">${ags.filter(a=>a.status==="productiva").length}/${ags.length} productive</span></div>
    <ul class="ag-list">${ags.map(agBtn).join("")}</ul></div>`; }).join("");
  renderJourney();
}
function selectDomain(id){ selDom = id; store("qs-dom", id); renderEco(); }
$("#eco").addEventListener("click", e => { const h = e.target.closest("[data-dom]"); if(h){ selectDomain(h.dataset.dom); $("#journey").scrollIntoView({block:"start"}); return; } const b = e.target.closest("[data-ag]"); if(b) location.hash = "#agency/" + b.dataset.ag; });
const progHTML = a => { const s = st(a); return `<div><div class="prog st-${s.tone}">${D.stages.map((_,i)=>`<span class="${i < s.step ? 'f':''}"></span>`).join("")}</div><div class="prog-l"><span>${esc(D.stages[0])}</span><span>${esc(D.stages[D.stages.length-1])}</span></div></div>`; };
function renderJourney(){
  const i = D.domains.findIndex(d => d.id === selDom), d = D.domains[i];
  const ags = D.agencies.filter(a => a.domain === d.id && passes(a));
  const prev = D.domains[(i-1+D.domains.length)%D.domains.length], next = D.domains[(i+1)%D.domains.length];
  $("#journey").innerHTML = `<div class="j-head"><div><div class="j-step">Domain ${i+1} of ${D.domains.length} · HitL: ${esc(d.hitl)}</div><h3>${esc(d.name)}: ${esc(d.purpose)}</h3><p class="muted" style="margin-top:6px">${esc(d.intro)}</p></div>
    <div class="j-nav"><button class="btn sm" data-go="${prev.id}">← ${esc(prev.name)}</button><button class="btn sm primary" data-go="${next.id}">${esc(next.name)} →</button></div></div>
    <div class="cards">${ags.length ? ags.map(a => `<article class="panel card st-${st(a).tone}">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><h4>${esc(a.name)}</h4>${spill(a)}</div>
      <p>${esc(a.summary)}</p>${progHTML(a)}
      <div class="foot"><span class="small muted">${hasVideo(a)?'Includes video':''}</span><span style="display:flex;gap:6px">${a.configurable?'<a class="btn sm primary" href="#e2e">Design</a>':''}<a class="btn sm" href="#agency/${a.id}">View agency</a></span></div></article>`).join("") : '<p class="muted">No agency in this domain matches the filter.</p>'}</div>`;
}
$("#journey").addEventListener("click", e => { const g = e.target.closest("[data-go]"); if(g){ selectDomain(g.dataset.go); return; } });

/* Agency, governance and example pages: see PAGES below */

/* ---------- Videos ---------- */
$("#vids").innerHTML = D.videos.map(v => { const ag = D.agencies.find(a => a.video === v.id);
  return `<article class="panel vcard">${v.file ? `<video class="vid" controls preload="metadata" src="${esc(v.file)}" aria-label="${esc(v.title)}"></video>` : `<div class="vpend">${esc(v.pendingText||'Pending')}</div>`}
  <div class="meta"><h3>${esc(v.title)}</h3><div class="row"><span class="small muted">${v.file ? esc([v.lang, v.duration, v.version].filter(Boolean).join(' · ')) : 'Pending'}</span>
  <span style="display:flex;gap:6px">${ag?`<a class="btn sm" href="#agency/${ag.id}">Agency</a>`:''}${v.file?`<a class="btn sm primary" href="${esc(v.file)}" download>Download</a>`:''}</span></div></div></article>`; }).join("");

/* ---------- Market trends ---------- */
(function(){ const M = D.marketTrends, sec = $("#trends"); if(!M){ if(sec) sec.remove(); return; }
  const SC = {Strong:"var(--ok)", Medium:"var(--warn)", Emerging:"var(--build)"};
  $("#mt-eyebrow").textContent = M.eyebrow; $("#mt-title").textContent = M.title; $("#mt-intro").textContent = M.intro;
  $("#mt-grid").innerHTML = M.trends.map(t => `<article class="panel mt" style="--mc:${SC[t.strength] || "var(--brand)"}"><div class="mt-top"><span class="mt-n">Trend ${t.n}</span><span class="mt-s" title="Evidence strength">${esc(t.strength)} evidence</span></div><h3>${esc(t.title)}</h3><p class="msg">${esc(t.message)}</p>`
    + (t.stat ? `<div class="fig"><b>${esc(t.stat.n)}</b><span>${esc(t.stat.text)}</span></div><span class="src">Source: ${esc(t.stat.source)}</span>` : `<p class="fact">${esc(t.fact || "")}</p>`)
    + `<p class="qs"><b>WHAT IT MEANS FOR QS</b>${esc(t.qs)}</p></article>`).join("");
  $("#mt-quotes").innerHTML = (M.quotes || []).map(q => `<div class="panel mt-q"><q>${esc(q.text)}</q><span>${esc(q.context)}</span></div>`).join("");
  $("#mt-qsrc").textContent = M.quotesSource || "";
  $("#mt-close").innerHTML = M.closing ? `<h3>${esc(M.closing.title)}</h3><div class="mt-acts">${M.closing.actions.map(a => `<div><b>${esc(a.name)}</b><span>${esc(a.text)}</span></div>`).join("")}</div>` : "";
})();

/* ---------- Nav highlight ---------- */
const navLinks = [...document.querySelectorAll(".nav a")];
if("IntersectionObserver" in window){
  const io = new IntersectionObserver(es => es.forEach(en => { if(en.isIntersecting) navLinks.forEach(l => l.classList.toggle("on", l.getAttribute("href") === "#" + en.target.id)); }), {rootMargin:"-45% 0px -50% 0px"});
  ["home","trends","concepts","ecosystem","e2e","videos"].filter(id => document.getElementById(id)).forEach(id => io.observe(document.getElementById(id)));
}
renderEco();

/* =================== ASSISTANT (quick configuration) =================== */
const DEFAULT = Object.assign({repo:"github", docTools:[], ragStages:["plan","gherkin"]}, JSON.parse(JSON.stringify(E.presets[0].config)));
const CFG_ARRAYS = ["docTools","ragStages","reporting","addons","mcps","ragSources"];
/* Keeps only known keys with the expected types (array of strings, boolean or string) */
function sanitizeCfg(c){
  const out = JSON.parse(JSON.stringify(DEFAULT)); if(!c || typeof c !== "object") return out;
  Object.keys(DEFAULT).forEach(k => { const v = c[k], d = DEFAULT[k];
    if(Array.isArray(d)){ if(Array.isArray(v)) out[k] = v.filter(x => typeof x === "string").map(x => x.slice(0, 80)); }
    else if(typeof d === "boolean"){ if(typeof v === "boolean") out[k] = v; }
    else if(typeof v === "string") out[k] = v.slice(0, 80); });
  CFG_ARRAYS.forEach(k => { if(!Array.isArray(out[k])) out[k] = []; });
  return out;
}
let cfg = sanitizeCfg(store("qs-e2e-v4"));
if(!E.platforms.some(x => x.id === cfg.platform)) cfg.platform = DEFAULT.platform;
const techById = id => E.technologies.find(t => t.id === id);
const lbl = (arr, id) => (arr.find(o => o.id === id) || {}).label || id;
const star = o => o && o.proposal ? "*" : "";
const STAGES = [{key:"source", title:"Knowledge source"},{key:"plan", title:"Test plan"},{key:"gherkin", title:"Gherkin scenarios"},{key:"scripts", title:"Automated scripts"},{key:"data", title:"Environment and data"},{key:"exec", title:"Execution and reporting"}];
function chips(name, options, type, checkedFn){ return `<div class="opts">${options.map(o => { const id = o.id ?? o, l = o.label ?? o; return `<label class="opt"><input type="${type}" name="${name}" value="${esc(id)}" ${checkedFn(id)?'checked':''}><span>${esc(l)}${o.proposal?'*':''}${o.note?` (${esc(o.note)})`:''}</span></label>`; }).join("")}</div>`; }
const yn = (key, label) => `<div class="yn"><span>${esc(label)}</span><span class="seg" role="group" aria-label="${esc(label)}"><button type="button" data-yn="${key}" data-v="1" aria-pressed="${!!cfg[key]}">Yes</button><button type="button" data-yn="${key}" data-v="0" aria-pressed="${!cfg[key]}">No</button></span></div>`;
function dataDecision(c){
  if(!c.dataNeeded) return {text:"No specific data needed", agency:null};
  if(c.dataAvailable) return {text:"Test data available", agency:null};
  if(c.dataTool) return {text:"Query to the existing TDM tool", agency:"Test Data"};
  return {text:"Synthetic data generation", agency:"TDM Agency", highlight:true};
}
const uniq = a => [...new Set(a.filter(Boolean))];
function pipeline(c){
  const tech = techById(c.tech) || E.technologies[0];
  const kind = E.source.kinds.find(k => k.id === c.sourceKind) || E.source.kinds[0];
  const srcItems = c.sourceKind === "code" ? [E.source.repos.find(r => r.id === c.repo)].filter(Boolean) : E.source.docTools.filter(t => c.docTools.includes(t.id));
  const tm = E.testMgmt.find(t => t.id === c.testMgmt) || E.testMgmt[0];
  const rep = E.reporting.filter(r => c.reporting.includes(r.id));
  const ex = E.execution.find(o => o.id === c.execution);
  const dd = dataDecision(c);
  const relevant = { source: uniq(srcItems.map(o => o.mcp)), plan: uniq([tm.mcp]), gherkin: [],
    scripts: uniq([c.tech === "web" ? "browser" : null, c.sourceKind === "code" ? "git" : null]), data: c.dataNeeded ? ["db"] : [],
    exec: uniq([tm.mcp, ...rep.map(r => r.id === "tms" ? tm.mcp : r.mcp)]) };
  const S = {
    source: { agency: "", icons: uniq(srcItems.map(o => o.icon)), lines: [kind.label + ":", ...(srcItems.length ? srcItems.map(o => o.label + star(o)) : ["[choose a source]"])] },
    plan: { agency: kind.agency, icons: uniq([tm.icon]), lines: ["Target: " + tm.label + star(tm)] },
    gherkin: { agency: "STLC Runner", icons: ["cucumber"], lines: ["Language: " + lbl(E.gherkinLangs, c.gherkinLang), "Given / When / Then"] },
    scripts: { agency: "STLC Runner", icons: uniq([tech.icon, (E.frameworkIcons||{})[c.framework], (E.languageIcons||{})[c.language]]), lines: ["Technology: " + tech.label, "Framework: " + c.framework, "Language: " + c.language] },
    data: { agency: dd.agency || "", icons: ["database"], lines: [c.envReady ? "Test environment available" : "⚠ Test environment to be enabled", dd.text] },
    exec: { agency: "", icons: uniq([ex && ex.icon, ...rep.map(r => r.icon)]), lines: ["Execution: " + lbl(E.execution, c.execution) + star(ex), ...rep.map(r => r.label + star(r))] }
  };
  return STAGES.map(s => Object.assign({}, s, S[s.key], { addons: E.addons.filter(a => a.stage === s.key && c.addons.includes(a.id)).map(a => a.agency), rag: c.rag && c.ragStages.includes(s.key), suggested: relevant[s.key], hitl: c.hitlOn ? E.hitl.filter(h => h.stage === s.key) : [] }));
}
const suggestedMcps = c => [...new Set(pipeline(c).flatMap(s => s.suggested))];

function renderControls(){
  const tech = techById(cfg.tech) || E.technologies[0];
  if(!tech.frameworks.includes(cfg.framework)) cfg.framework = tech.frameworks[0];
  const dd = dataDecision(cfg), plat = E.platforms.find(x => x.id === cfg.platform);
  const missing = suggestedMcps(cfg).filter(m => !cfg.mcps.includes(m));
  const openSet = store("qs-e2e-open") || ["platform"];
  const step = (id, n, title, sum, body) => `<details class="step" data-step="${id}" ${openSet.includes(id)?'open':''}><summary><span class="n">${n}</span><span>${esc(title)}</span><span class="s">${esc(sum)}</span></summary><div class="step-body">${body}</div></details>`;
  const addonChips = stg => chips("addons", E.addons.filter(a=>a.stage===stg).map(a=>({id:a.id,label:a.label+" · "+a.agency})), "checkbox", id => cfg.addons.includes(id));
  let h = `<div class="field"><span class="lbl">Start from an example</span><div class="opts">${E.presets.map(pr => `<button type="button" class="chipbtn" data-preset="${pr.id}">${esc(pr.label)}</button>`).join("")}</div></div>`;
  h += step("platform","AI","AI platform", plat ? plat.label : "", chips("platform", E.platforms, "radio", id => cfg.platform === id) + `<span class="hint">Transversal input: every agency can run on any of these platforms.</span>`);
  h += step("source",1,"Source", lbl(E.source.kinds, cfg.sourceKind), chips("sourceKind", E.source.kinds, "radio", id => cfg.sourceKind === id) +
    (cfg.sourceKind === "code" ? `<div class="field"><span class="lbl">Repository</span>${chips("repo", E.source.repos, "radio", id => cfg.repo === id)}<span class="hint">Plan from the code with Code to Test Plan (Coverage).</span></div>`
      : `<div class="field"><span class="lbl">Format or tool</span>${chips("docTools", E.source.docTools, "checkbox", id => cfg.docTools.includes(id))}</div>`));
  h += step("plan",2,"Test plan", lbl(E.testMgmt, cfg.testMgmt), chips("testMgmt", E.testMgmt, "radio", id => cfg.testMgmt === id) + addonChips("plan"));
  h += step("gherkin",3,"Gherkin", lbl(E.gherkinLangs, cfg.gherkinLang), chips("gherkinLang", E.gherkinLangs, "radio", id => cfg.gherkinLang === id));
  h += step("scripts",4,"Scripts", tech.label + " · " + cfg.framework, chips("tech", E.technologies, "radio", id => cfg.tech === id) +
    `<div class="two" style="gap:8px"><div class="field"><label for="framework">Framework*</label><select id="framework" name="framework">${tech.frameworks.map(f=>`<option ${f===cfg.framework?'selected':''}>${esc(f)}</option>`).join("")}</select></div><div class="field"><label for="language">Language*</label><select id="language" name="language">${E.languages.map(f=>`<option ${f===cfg.language?'selected':''}>${esc(f)}</option>`).join("")}</select></div></div>` + addonChips("scripts"));
  h += step("data",5,"Environment and data", dd.agency || dd.text, yn("envReady","Test environment available?") + yn("dataNeeded","Is test data needed?") +
    (cfg.dataNeeded ? yn("dataAvailable","Do we have that data?") : "") + (cfg.dataNeeded && !cfg.dataAvailable ? yn("dataTool","Mass data generation tool?") : "") +
    `<span class="hint ${dd.highlight?'tdm':''}">${dd.highlight ? "The TDM Agency is added to generate synthetic data." : dd.agency ? "Test Data defines the query to the existing TDM tool." : esc(dd.text)}</span>`);
  h += step("exec",6,"Execution and reporting", lbl(E.execution, cfg.execution), chips("execution", E.execution, "radio", id => cfg.execution === id) + `<div class="field"><span class="lbl">Reporting</span>${chips("reporting", E.reporting, "checkbox", id => cfg.reporting.includes(id))}</div>` + addonChips("exec"));
  h += step("integr","+","MCP, RAG and HitL", cfg.mcps.length + " MCP" + (cfg.rag ? " · RAG" : ""), chips("mcps", E.mcps, "checkbox", id => cfg.mcps.includes(id)) +
    (missing.length ? `<span class="hint">Suggested: ${missing.map(m=>esc(lbl(E.mcps,m))).join(", ")}. <button type="button" class="chipbtn" data-addsug>Add</button></span>` : "") +
    yn("rag","RAG to give the agents context?") + (cfg.rag ? `<div class="field"><span class="lbl">RAG sources</span>${chips("ragSources", E.ragSources, "checkbox", id => cfg.ragSources.includes(id))}</div><div class="field"><span class="lbl">Stages it gives context to</span>${chips("ragStages", STAGES.map(s=>({id:s.key,label:s.title})), "checkbox", id => cfg.ragStages.includes(id))}</div>` : "") +
    yn("hitlOn","Include HitL checkpoints?"));
  $("#cfg").innerHTML = h;
}
function readForm(){
  const f = $("#cfg"), one = n => { const x = f.querySelector(`input[name="${n}"]:checked`); return x ? x.value : cfg[n]; }, many = n => [...f.querySelectorAll(`input[name="${n}"]:checked`)].map(x => x.value);
  cfg.platform = one("platform"); cfg.sourceKind = one("sourceKind");
  if(f.querySelector('input[name="repo"]')) cfg.repo = one("repo");
  if(f.querySelector('input[name="docTools"]')) cfg.docTools = many("docTools");
  cfg.testMgmt = one("testMgmt"); cfg.gherkinLang = one("gherkinLang");
  const oldTech = cfg.tech; cfg.tech = one("tech");
  const newTech = techById(cfg.tech) || E.technologies[0];
  if(f.framework) cfg.framework = cfg.tech !== oldTech ? newTech.frameworks[0] : f.framework.value;
  if(f.language) cfg.language = f.language.value;
  cfg.execution = one("execution"); cfg.reporting = many("reporting"); cfg.addons = many("addons"); cfg.mcps = many("mcps");
  if(f.querySelector('input[name="ragSources"]')){ cfg.ragSources = many("ragSources"); cfg.ragStages = many("ragStages"); }
}
function cfgChanged(){ store("qs-e2e-v4", cfg); const y = $(".asist").scrollTop; renderControls(); $(".asist").scrollTop = y; }
$("#cfg").addEventListener("change", () => { readForm(); cfgChanged(); });
$("#cfg").addEventListener("toggle", () => store("qs-e2e-open", [...document.querySelectorAll("details.step[open]")].map(d => d.dataset.step)), true);
$("#cfg").addEventListener("click", e => {
  const y = e.target.closest("[data-yn]"); if(y){ cfg[y.dataset.yn] = y.dataset.v === "1"; cfgChanged(); return; }
  const p = e.target.closest("[data-preset]"); if(p){ const pr = E.presets.find(x => x.id === p.dataset.preset); cfg = sanitizeCfg(pr.config); cfgChanged(); toast("Example loaded in the assistant: click Generate canvas"); return; }
  if(e.target.closest("[data-addsug]")){ cfg.mcps = [...new Set([...cfg.mcps, ...suggestedMcps(cfg)])]; cfgChanged(); }
});
$("#cfg").addEventListener("submit", e => e.preventDefault());
$("#tg-asist").addEventListener("click", e => { const off = $("#lz").classList.toggle("noasist"); e.currentTarget.setAttribute("aria-pressed", String(!off)); store("qs-asist", !off); });
if(store("qs-asist") === true){ $("#lz").classList.remove("noasist"); $("#tg-asist").setAttribute("aria-pressed","true"); }

/* =================== CANVAS =================== */
const TYPES = {
  stage:    { label:"Stage",       color:"var(--brand)",  hex:["#00DFED","#00808a"], hideLabel:true },
  agency:   { label:"Agency",      color:"var(--ok)",     hex:["#3ddc97","#0b7a4d"] },
  platform: { label:"AI platform", color:"var(--build)",  hex:["#7aa7ff","#2a5bd7"] },
  mcp:      { label:"MCP",         color:"var(--violet)", hex:["#b69cff","#6a46c9"] },
  rag:      { label:"RAG",         color:"var(--violet)", hex:["#b69cff","#6a46c9"] },
  hitl:     { label:"HitL",        color:"var(--warn)",   hex:["#ffb547","#8f5800"] },
  note:     { label:"Note",        color:"var(--concept)",hex:["#8d94a8","#575f73"] }
};
const FLOW = new Set(["stage","agency"]);
const BOARD_KEY = "qs-board-v4";
let board = null, zoom = 1, selEdge = null, uid = Date.now() % 100000;
const sel = new Set();
const nid = p => p + "-" + (uid++).toString(36);
const nodeEls = new Map();
const SIDES = new Set(["t","r","b","l"]);
const safeId = (v, fb) => { const t = String(v ?? ""); return /^[\w-]{1,80}$/.test(t) ? t : fb; };
const num = (v, fb, min = -1e5, max = 1e5) => { const n = Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fb; };
const txt = (v, max = 2000) => String(v ?? "").slice(0, max);
/* Normalises a board read from localStorage, a JSON file or data.js: ids, numbers and enums are coerced,
   so nothing from the file can reach innerHTML or SVG attributes unescaped. Returns null if unusable. */
function sanitizeBoard(b){
  if(!b || typeof b !== "object" || !Array.isArray(b.nodes)) return null;
  const ids = new Set();
  const nodes = b.nodes.filter(n => n && typeof n === "object").slice(0, 500).map((n, i) => {
    let id = safeId(n.id, "n-imp" + i); while(ids.has(id)) id += "x"; ids.add(id);
    return { id, type: n.type in TYPES ? n.type : "note", x: num(n.x, 40, 0), y: num(n.y, 40, 0), w: num(n.w, 240, 120, 4000),
      title: txt(n.title, 300), tag: txt(n.tag, 300), body: txt(n.body),
      icons: Array.isArray(n.icons) ? n.icons.filter(id => typeof id === "string" && icById(id)) : [] };
  });
  const edges = (Array.isArray(b.edges) ? b.edges : []).filter(e => e && ids.has(String(e.from)) && ids.has(String(e.to))).slice(0, 2000).map((e, i) => ({
    id: safeId(e.id, "e-imp" + i), from: String(e.from), to: String(e.to),
    fs: SIDES.has(e.fs) ? e.fs : undefined, ts: SIDES.has(e.ts) ? e.ts : undefined, dir: e.dir === "both" ? "both" : "one" }));
  return { title: txt(b.title, 60), nodes, edges };
}


function boardFromConfig(c){
  const p = pipeline(c), plat = E.platforms.find(x => x.id === c.platform), nodes = [], edges = [];
  const W = 250, GX = 300, X0 = 40, YS = 190;
  nodes.push({id:"plat", type:"platform", x:X0, y:30, w: GX*5 + W, title:"AI platform: " + (plat ? plat.label : ""), tag:"", body:"Transversal input to every stage", icons: plat && plat.icon ? [plat.icon] : []});
  p.forEach((s, i) => {
    const body = [...s.lines, ...s.addons.map(a => "+ " + a)].join("\n").replace(/:\n/g, ": ");
    nodes.push({id:"st-"+s.key, type:"stage", x:X0 + i*GX, y:YS, w:W, title:(i+1) + ". " + s.title, tag:s.agency || "", body, icons:s.icons || []});
    if(i) edges.push({id:"e-"+i, from:"st-"+p[i-1].key, to:"st-"+s.key, fs:"r", ts:"l", dir:"one"});
  });
  p.forEach((s, i) => s.hitl.forEach((hh, k) => { const id = "h-"+s.key+k; nodes.push({id, type:"hitl", x:X0 + i*GX + k*130 - (s.hitl.length>1?60:0), y:470 + k*110, w:200, title:"HitL · " + hh.role, tag:"", body:hh.text, icons:["person"]}); edges.push({id:"eh-"+id, from:"st-"+s.key, to:id, fs:"b", ts:"t", dir:"one"}); }));
  const integ = [];
  c.mcps.forEach(m => { const mo = E.mcps.find(x => x.id === m) || {}; const targets = p.filter(s => s.suggested.includes(m)).map(s => s.key); integ.push({id:"m-"+m, type:"mcp", title:"MCP · " + lbl(E.mcps, m), body:"", icons: mo.icon ? [mo.icon] : ["plug"], targets}); });
  if(c.rag) integ.push({id:"rag", type:"rag", title:"Context RAG", body:c.ragSources.join("\n"), icons:["rag"], targets:c.ragStages});
  integ.forEach(n => { const xs = n.targets.map(k => X0 + STAGES.findIndex(s => s.key === k)*GX); n.ax = xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : X0; });
  integ.sort((a,b) => a.ax - b.ax); let lastX = -1e9;
  integ.forEach(n => { const x = Math.max(n.ax, lastX + 240); lastX = x; nodes.push({id:n.id, type:n.type, x, y:720, w:220, title:n.title, tag:"", body:n.body, icons:n.icons}); n.targets.forEach(k => edges.push({id:"ei-"+n.id+k, from:n.id, to:"st-"+k, fs:"t", ts:"b", dir:"one"})); });
  return {nodes, edges, title: (board && board.title) || ""};
}
board = sanitizeBoard(store(BOARD_KEY)) || boardFromConfig(cfg);
$("#projectName").value = board.title || "";

const saveBoard = () => store(BOARD_KEY, board);
const nodeById = id => board.nodes.find(n => n.id === id);
const tcolor = t => (TYPES[t] || TYPES.note).color;
function agencyFor(text){ const t = String(text||"").toLowerCase(); if(!t) return null;
  const hits = D.agencies.filter(a => t.includes(a.name.toLowerCase().split(/ · | \(/)[0]));
  if(!hits.length) return t.includes("tdm") ? agById("test-data") : null;
  return hits.sort((a, b) => st(b).step - st(a).step)[0]; }

/* Undo */
const undoStack = [];
function pushUndo(snap){ undoStack.push(snap || JSON.stringify(board)); if(undoStack.length > 60) undoStack.shift(); $("#undo").disabled = false; }
function undo(){ const s = undoStack.pop(); if(!s) return; const title = board.title; board = JSON.parse(s); board.title = title; sel.clear(); selEdge = null; saveBoard(); renderNodes(); $("#undo").disabled = !undoStack.length; toast("Undone"); }
$("#undo").addEventListener("click", undo);

const ICO_BTN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/></svg>`;
function headHTML(n){ const ty = TYPES[n.type] || TYPES.note, ag = agencyFor(n.tag);
  return (ty.hideLabel ? "" : `<span class="n-type">${esc(ty.label)}</span>`) + (ag ? `<span class="n-st st-${st(ag).tone}" title="${esc(ag.name)}: ${esc(st(ag).label)}">${ICON(st(ag).tone)}</span>` : ""); }
function nodeHTML(n){
  return `<div class="n-head">${headHTML(n)}</div>
    <span class="n-tools"><button class="n-icon" type="button" aria-label="Tool icons" title="Tool icons">${ICO_BTN}</button><button class="n-del" type="button" aria-label="Delete box" title="Delete box">×</button></span>
    <div class="n-title" contenteditable="plaintext-only" spellcheck="false" data-k="title" data-ph="Title">${esc(n.title)}</div>
    <div class="n-icons" title="Edit icons">${(n.icons||[]).map(icoHTML).join("")}</div>
    <div class="n-tag" contenteditable="plaintext-only" spellcheck="false" data-k="tag" data-ph="+ agency">${esc(n.tag)}</div>
    <div class="n-body" contenteditable="plaintext-only" spellcheck="false" data-k="body" data-ph="Details">${esc(n.body)}</div>
    ${["t","r","b","l"].map(s => `<span class="port" data-side="${s}" title="Drag to another box to connect"></span>`).join("")}`;
}
function renderNodes(){
  const wrap = $("#nodos"); wrap.innerHTML = ""; nodeEls.clear();
  [...sel].forEach(id => { if(!nodeById(id)) sel.delete(id); });
  board.nodes.forEach(n => { const el = document.createElement("div"); el.className = "nodo" + (sel.has(n.id) ? " sel" : ""); el.dataset.id = n.id;
    el.style.cssText = `left:${n.x}px;top:${n.y}px;width:${n.w||240}px;--tc:${tcolor(n.type)}`; el.innerHTML = nodeHTML(n); wrap.appendChild(el); nodeEls.set(n.id, el); });
  sizeBoard(); renderEdges(); renderSel();
}
function sizeBoard(){
  let W = 1900, H = 980; board.nodes.forEach(n => { const el = nodeEls.get(n.id); W = Math.max(W, n.x + (n.w||240) + 300); H = Math.max(H, n.y + (el ? el.offsetHeight : 120) + 200); });
  const layer = $("#layer"), svg = $("#flechas");
  layer.style.width = W + "px"; layer.style.height = H + "px"; layer.style.transform = `scale(${zoom})`;
  svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  $("#sizer").style.width = W*zoom + "px"; $("#sizer").style.height = H*zoom + "px";
  $("#z-val").textContent = Math.round(zoom*100) + " %";
  placeEbar();
}

/* Geometry shared by the screen and the export */
const NORM = {t:{x:0,y:-1}, r:{x:1,y:0}, b:{x:0,y:1}, l:{x:-1,y:0}};
const sidePt = (b, s) => s === "t" ? {x:b.x + b.w/2, y:b.y} : s === "b" ? {x:b.x + b.w/2, y:b.y + b.h} : s === "l" ? {x:b.x, y:b.y + b.h/2} : {x:b.x + b.w, y:b.y + b.h/2};
function autoSides(a, b){
  const ac = {x:a.x + a.w/2, y:a.y + a.h/2}, bc = {x:b.x + b.w/2, y:b.y + b.h/2}, dx = bc.x - ac.x, dy = bc.y - ac.y;
  const horiz = Math.abs(dx) - (a.w + b.w)/2 > -40 && Math.abs(dx) >= Math.abs(dy) * 0.6;
  return horiz ? (dx >= 0 ? ["r","l"] : ["l","r"]) : (dy >= 0 ? ["b","t"] : ["t","b"]);
}
function curveFor(e, a, b){
  const au = autoSides(a, b), fs = e.fs || au[0], ts = e.ts || au[1], p1 = sidePt(a, fs), p2 = sidePt(b, ts);
  const d = Math.max(40, Math.hypot(p2.x - p1.x, p2.y - p1.y) * .4), n1 = NORM[fs], n2 = NORM[ts];
  return {p1, c1:{x:p1.x + n1.x*d, y:p1.y + n1.y*d}, c2:{x:p2.x + n2.x*d, y:p2.y + n2.y*d}, p2};
}
const boxOf = n => { const el = nodeEls.get(n.id); return {x:n.x, y:n.y, w:n.w||240, h: el ? el.offsetHeight : 100}; };
function headAt(tip, from, size){ const ang = Math.atan2(tip.y - from.y, tip.x - from.x), a1 = ang + Math.PI - .45, a2 = ang + Math.PI + .45;
  return [tip, {x:tip.x + size*Math.cos(a1), y:tip.y + size*Math.sin(a1)}, {x:tip.x + size*Math.cos(a2), y:tip.y + size*Math.sin(a2)}]; }
const triD = h => `M${h[0].x},${h[0].y} L${h[1].x},${h[1].y} L${h[2].x},${h[2].y} Z`;
const pathD = c => `M${c.p1.x},${c.p1.y} C${c.c1.x},${c.c1.y} ${c.c2.x},${c.c2.y} ${c.p2.x},${c.p2.y}`;
const edgeColor = (b, light) => light ? (TYPES[b.type] || TYPES.note).hex[1] : tcolor(b.type);
function renderEdges(newId){
  const svg = $("#flechas"); let h = "";
  board.edges.forEach(e => { const a = nodeById(e.from), b = nodeById(e.to); if(!a || !b) return;
    const c = curveFor(e, boxOf(a), boxOf(b)), col = edgeColor(b), ctx = !(FLOW.has(a.type) && FLOW.has(b.type));
    h += `<g data-e="${e.id}" class="${selEdge===e.id?'sel':''}"><path class="hit" d="${pathD(c)}"/><path class="ln ${ctx?'ctx':''} ${e.id===newId?'new':''}" d="${pathD(c)}" stroke="${col}"/><path d="${triD(headAt(c.p2, c.c2, 9))}" style="fill:${col}"/>${e.dir === "both" ? `<path d="${triD(headAt(c.p1, c.c1, 9))}" style="fill:${col}"/>` : ""}</g>`; });
  svg.innerHTML = h + `<path class="tmp" id="tmp" d="" style="display:none"/>`;
  placeEbar();
}
/* Floating bar for the selected connection: direction, reverse, delete */
function placeEbar(){
  const old = $("#ebar"); const e = selEdge && board.edges.find(x => x.id === selEdge);
  if(!e){ if(old) old.remove(); return; }
  const a = nodeById(e.from), b = nodeById(e.to); if(!a || !b){ if(old) old.remove(); return; }
  const c = curveFor(e, boxOf(a), boxOf(b)), mx = (c.p1.x + 3*c.c1.x + 3*c.c2.x + c.p2.x)/8, my = (c.p1.y + 3*c.c1.y + 3*c.c2.y + c.p2.y)/8;
  let bar = old; if(!bar){ bar = document.createElement("div"); bar.id = "ebar"; bar.className = "ebar"; $("#sizer").appendChild(bar); }
  bar.innerHTML = `<button class="btn sm" type="button" data-ea="one" aria-pressed="${e.dir !== 'both'}" title="One-way arrow">→ One-way</button><button class="btn sm" type="button" data-ea="both" aria-pressed="${e.dir === 'both'}" title="Two-way arrow">↔ Two-way</button><button class="btn sm" type="button" data-ea="rev" title="Reverse direction">⇄ Reverse</button><button class="btn sm danger" type="button" data-ea="del">Delete</button>`;
  bar.style.left = mx*zoom + "px"; bar.style.top = my*zoom + "px";
}
function deleteEdge(id){ pushUndo(); board.edges = board.edges.filter(e => e.id !== id); selEdge = null; saveBoard(); renderEdges(); toast("Connection deleted"); }
$("#flechas").addEventListener("click", e => { const g = e.target.closest("[data-e]"); if(g){ selEdge = g.dataset.e; setSel([]); renderEdges(); } });
$("#sizer").addEventListener("click", ev => { const b = ev.target.closest("[data-ea]"); if(!b) return; const e = board.edges.find(x => x.id === selEdge); if(!e) return;
  const a = b.dataset.ea; if(a === "del"){ deleteEdge(e.id); return; }
  pushUndo();
  if(a === "one") e.dir = "one"; else if(a === "both") e.dir = "both"; else { [e.from, e.to] = [e.to, e.from]; [e.fs, e.ts] = [e.ts, e.fs]; }
  saveBoard(); renderEdges(); });

/* Selection */
function renderSel(){
  nodeEls.forEach((el, id) => el.classList.toggle("sel", sel.has(id)));
  const n = sel.size; $("#selcount").textContent = n ? n + (n === 1 ? " box selected" : " boxes selected") : "No selection";
  document.querySelectorAll("#arrange [data-ar]").forEach(b => { const k = b.dataset.ar; b.disabled = k === "all" ? false : k.startsWith("dist") ? n < 3 : n < 2; });
}
function setSel(ids){ sel.clear(); ids.forEach(i => sel.add(i)); renderSel(); }

/* Inline editing */
let editSnap = null, editPushed = false;
$("#nodos").addEventListener("focusin", e => { if(e.target.closest("[data-k]")){ editSnap = JSON.stringify(board); editPushed = false; } });
$("#nodos").addEventListener("input", e => { const f = e.target.closest("[data-k]"); if(!f) return; if(!editPushed && editSnap){ pushUndo(editSnap); editPushed = true; }
  const n = nodeById(f.closest(".nodo").dataset.id); n[f.dataset.k] = f.innerText.replace(/\n$/, ""); saveBoard(); renderEdges();
  if(f.dataset.k === "tag") f.closest(".nodo").querySelector(".n-head").innerHTML = headHTML(n); });
$("#nodos").addEventListener("paste", e => { const f = e.target.closest("[data-k]"); if(!f) return; e.preventDefault(); document.execCommand("insertText", false, (e.clipboardData || window.clipboardData).getData("text/plain")); });
$("#nodos").addEventListener("keydown", e => { const f = e.target.closest("[data-k]"); if(!f) return; if(e.key === "Escape"){ f.blur(); } if(e.key === "Enter" && f.dataset.k !== "body"){ e.preventDefault(); f.blur(); } });
function deleteNodes(ids){ if(!ids.length) return; pushUndo(); const s = new Set(ids); board.nodes = board.nodes.filter(n => !s.has(n.id)); board.edges = board.edges.filter(x => !s.has(x.from) && !s.has(x.to)); ids.forEach(i => sel.delete(i)); saveBoard(); renderNodes(); toast(ids.length > 1 ? ids.length + " boxes deleted" : "Box deleted"); }
$("#nodos").addEventListener("click", e => {
  const d = e.target.closest(".n-del"); if(d){ deleteNodes([d.closest(".nodo").dataset.id]); return; }
  const ib = e.target.closest(".n-icon, .n-icons"); if(ib){ openPicker(ib.closest(".nodo").dataset.id, ib); }
});

/* Icon picker */
let picker = null;
function closePicker(){ if(picker){ picker.remove(); picker = null; } }
function openPicker(id, anchor){
  closePicker(); const n = nodeById(id); if(!n) return; n.icons = n.icons || [];
  picker = document.createElement("div"); picker.className = "panel picker"; picker.setAttribute("role", "dialog"); picker.setAttribute("aria-label", "Tool icons");
  const grid = q => ICG.map(g => { const items = IC.filter(i => i.group === g.id && (!q || i.label.toLowerCase().includes(q))); if(!items.length) return "";
    return `<div class="pk-grp"><b>${esc(g.label)}</b><div class="pk-grid">${items.map(i => `<button type="button" data-ic="${i.id}" aria-pressed="${n.icons.includes(i.id)}" style="--tc:${tcolor(n.type)}">${icoHTML(i.id)}${esc(i.label)}</button>`).join("")}</div></div>`; }).join("") || `<p class="hint">No icon matches.</p>`;
  picker.innerHTML = `<input type="search" placeholder="Search icons (Jira, Copilot…)" aria-label="Search icons"><div class="pk-list">${grid("")}</div><div class="pk-foot"><span class="hint">Click to add or remove. Brand marks belong to their owners.</span><button class="btn sm" type="button" data-pk-close>Done</button></div>`;
  document.body.appendChild(picker);
  const r = anchor.getBoundingClientRect(), pw = picker.offsetWidth, ph = picker.offsetHeight;
  picker.style.left = Math.max(12, Math.min(window.innerWidth - pw - 12, r.left)) + "px";
  picker.style.top = (r.bottom + 6 + ph < window.innerHeight ? r.bottom + 6 : Math.max(12, r.top - ph - 6)) + "px";
  const input = picker.querySelector("input"); input.focus();
  input.addEventListener("input", () => { picker.querySelector(".pk-list").innerHTML = grid(input.value.trim().toLowerCase()); });
  picker.addEventListener("click", e => { if(e.target.closest("[data-pk-close]")){ closePicker(); return; }
    const b = e.target.closest("[data-ic]"); if(!b) return; pushUndo(); const ic = b.dataset.ic;
    n.icons = n.icons.includes(ic) ? n.icons.filter(x => x !== ic) : [...n.icons, ic]; b.setAttribute("aria-pressed", String(n.icons.includes(ic)));
    const el = nodeEls.get(n.id); if(el) el.querySelector(".n-icons").innerHTML = n.icons.map(icoHTML).join(""); saveBoard(); renderEdges(); });
}
document.addEventListener("pointerdown", e => { if(picker && !e.target.closest(".picker, .n-icon, .n-icons")) closePicker(); });

/* Pointer interaction: drag (one or several boxes), connect from any edge, frame selection */
const toBoard = (cx, cy) => { const r = $("#layer").getBoundingClientRect(); return {x:(cx - r.left)/zoom, y:(cy - r.top)/zoom}; };
function sideAt(n, p, tol){ const b = boxOf(n), d = {l:p.x - b.x, r:b.x + b.w - p.x, t:p.y - b.y, b:b.y + b.h - p.y}; let s = null, m = tol; for(const k in d) if(d[k] < m){ m = d[k]; s = k; } return s; }
const EDGE_TOL = 8;
let act = null, canvasActive = false;
const mapa = $("#mapa");
document.addEventListener("pointerdown", e => { canvasActive = !!e.target.closest("#mapa"); }, true);
mapa.addEventListener("pointerdown", e => {
  if(e.button !== 0) return;
  const r = mapa.getBoundingClientRect(); if(e.clientX - r.left > mapa.clientWidth || e.clientY - r.top > mapa.clientHeight) return; // scrollbars
  if(e.target.closest("#ebar") || e.target.closest("#flechas g")) return;
  const el = e.target.closest(".nodo"), p = toBoard(e.clientX, e.clientY);
  if(el && e.target.closest("[contenteditable],button")) return;
  if(selEdge){ selEdge = null; renderEdges(); }
  const started = el ? startOnNode(e, el, p) : startMarquee(e, p);
  if(started){ mapa.setPointerCapture(e.pointerId); e.preventDefault(); }
});
const multiKey = e => e.shiftKey || e.metaKey || e.ctrlKey;
/* Empty canvas: frame selection (touch scrolls instead). Returns true when an action started. */
function startMarquee(e, p){
  if(e.pointerType === "touch") return false;
  if(!multiKey(e)) setSel([]);
  act = {mode:"marquee", x0:p.x, y0:p.y, base:new Set(sel)};
  const m = $("#marquee"); m.style.display = "block"; m.style.left = p.x + "px"; m.style.top = p.y + "px"; m.style.width = m.style.height = "0px";
  return true;
}
/* On a box: an edge or port starts a connection, the body starts a drag of the selection */
function startOnNode(e, el, p){
  const n = nodeById(el.dataset.id), port = e.target.closest(".port");
  const side = port ? port.dataset.side : sideAt(n, p, EDGE_TOL/zoom);
  if(side){ act = {mode:"link", from:n.id, side}; mapa.classList.add("linking"); return true; }
  if(multiKey(e)){ if(sel.has(n.id)){ sel.delete(n.id); renderSel(); return false; } sel.add(n.id); renderSel(); }
  else if(!sel.has(n.id)) setSel([n.id]);
  act = {mode:"drag", p0:p, snap:JSON.stringify(board), moved:false, items:[...sel].map(id => { const k = nodeById(id); return {k, x:k.x, y:k.y, el:nodeEls.get(id)}; }).filter(i => i.k && i.el)};
  act.items.forEach(i => i.el.classList.add("drag"));
  return true;
}
mapa.addEventListener("pointermove", e => {
  const p = toBoard(e.clientX, e.clientY);
  if(!act){ // hover: crosshair near an edge of a box
    const el = e.target.closest && e.target.closest(".nodo"); document.querySelectorAll(".nodo.edge-hot").forEach(x => { if(x !== el) x.classList.remove("edge-hot"); });
    if(el && !e.target.closest("[contenteditable],button")) el.classList.toggle("edge-hot", !!sideAt(nodeById(el.dataset.id), p, EDGE_TOL/zoom));
    return; }
  if(act.mode === "drag"){
    const dx = Math.round((p.x - act.p0.x)/10)*10, dy = Math.round((p.y - act.p0.y)/10)*10; if(!dx && !dy && !act.moved) return;
    act.items.forEach(i => { i.k.x = Math.max(0, i.x + dx); i.k.y = Math.max(0, i.y + dy); i.el.style.left = i.k.x + "px"; i.el.style.top = i.k.y + "px"; });
    act.moved = true; renderEdges();
  } else if(act.mode === "link"){
    const a = boxOf(nodeById(act.from)), s = sidePt(a, act.side), nn = NORM[act.side], d = Math.max(40, Math.hypot(p.x - s.x, p.y - s.y) * .4);
    const t = $("#tmp"); t.style.display = ""; t.setAttribute("d", `M${s.x},${s.y} C${s.x + nn.x*d},${s.y + nn.y*d} ${p.x},${p.y} ${p.x},${p.y}`);
    document.querySelectorAll(".nodo.drop").forEach(x => x.classList.remove("drop")); const over = document.elementFromPoint(e.clientX, e.clientY), tgt = over && over.closest(".nodo"); if(tgt && tgt.dataset.id !== act.from) tgt.classList.add("drop");
  } else if(act.mode === "marquee"){
    const x = Math.min(act.x0, p.x), y = Math.min(act.y0, p.y), w = Math.abs(p.x - act.x0), h = Math.abs(p.y - act.y0), m = $("#marquee");
    m.style.left = x + "px"; m.style.top = y + "px"; m.style.width = w + "px"; m.style.height = h + "px";
    sel.clear(); act.base.forEach(i => sel.add(i));
    board.nodes.forEach(n => { const b = boxOf(n); if(b.x < x + w && b.x + b.w > x && b.y < y + h && b.y + b.h > y) sel.add(n.id); }); renderSel();
  }
});
function endAct(e){
  if(!act) return;
  if(act.mode === "drag"){ act.items.forEach(i => i.el.classList.remove("drag")); if(act.moved){ pushUndo(act.snap); saveBoard(); sizeBoard(); } }
  else if(act.mode === "link"){ mapa.classList.remove("linking"); document.querySelectorAll(".nodo.drop").forEach(x => x.classList.remove("drop"));
    const over = e && document.elementFromPoint(e.clientX, e.clientY), tgt = over && over.closest(".nodo");
    if(tgt && tgt.dataset.id !== act.from){
      const to = tgt.dataset.id, port = over.closest(".port"), ts = port ? port.dataset.side : sideAt(nodeById(to), toBoard(e.clientX, e.clientY), Infinity);
      pushUndo(); const ex = board.edges.find(x => x.from === act.from && x.to === to);
      if(ex){ ex.fs = act.side; ex.ts = ts; saveBoard(); renderEdges(); toast("Connection rerouted"); }
      else { const id = nid("e"); board.edges.push({id, from:act.from, to, fs:act.side, ts, dir:"one"}); saveBoard(); renderEdges(id); toast("Boxes connected"); }
    } else renderEdges(); }
  else if(act.mode === "marquee"){ $("#marquee").style.display = "none"; }
  act = null;
}
mapa.addEventListener("pointerup", endAct); mapa.addEventListener("pointercancel", () => endAct(null));
document.addEventListener("keydown", e => {
  if(e.target.closest && e.target.closest("[contenteditable],input,textarea,select")) return;
  if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z" && canvasActive){ e.preventDefault(); undo(); return; }
  if(e.key === "Escape"){ closePicker(); if(selEdge){ selEdge = null; renderEdges(); } if(sel.size) setSel([]); return; }
  if(!canvasActive) return;
  if(e.key === "Delete" || e.key === "Backspace"){ deleteSelection(e); return; }
  const mv = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[e.key];
  if(mv && sel.size){ e.preventDefault(); nudgeSelection(mv, e.shiftKey ? 1 : 10); }
});
function deleteSelection(e){ if(selEdge){ e.preventDefault(); deleteEdge(selEdge); } else if(sel.size){ e.preventDefault(); deleteNodes([...sel]); } }
/* Arrow keys move the selected boxes (10 px, or 1 px with Shift) */
function nudgeSelection(mv, step){
  pushUndo();
  sel.forEach(id => { const n = nodeById(id), el = nodeEls.get(id); if(!n || !el) return; n.x = Math.max(0, n.x + mv[0]*step); n.y = Math.max(0, n.y + mv[1]*step); el.style.left = n.x + "px"; el.style.top = n.y + "px"; });
  saveBoard(); renderEdges();
}

/* Arrange like PowerPoint: align and distribute the selected boxes */
const AR = [
  ["left","Align left",'<path d="M3 2v20"/><rect x="6" y="5" width="13" height="5" rx="1"/><rect x="6" y="14" width="8" height="5" rx="1"/>'],
  ["center","Align centre",'<path d="M12 2v20"/><rect x="5" y="5" width="14" height="5" rx="1"/><rect x="8" y="14" width="8" height="5" rx="1"/>'],
  ["right","Align right",'<path d="M21 2v20"/><rect x="5" y="5" width="13" height="5" rx="1"/><rect x="10" y="14" width="8" height="5" rx="1"/>'],
  ["top","Align top",'<path d="M2 3h20"/><rect x="5" y="6" width="5" height="13" rx="1"/><rect x="14" y="6" width="5" height="8" rx="1"/>'],
  ["middle","Align middle",'<path d="M2 12h20"/><rect x="5" y="5" width="5" height="14" rx="1"/><rect x="14" y="8" width="5" height="8" rx="1"/>'],
  ["bottom","Align bottom",'<path d="M2 21h20"/><rect x="5" y="5" width="5" height="13" rx="1"/><rect x="14" y="10" width="5" height="8" rx="1"/>'],
  ["distH","Distribute horizontally",'<path d="M2 3v18M22 3v18"/><rect x="5" y="7" width="4" height="10" rx="1"/><rect x="15" y="7" width="4" height="10" rx="1"/><rect x="10" y="9" width="4" height="6" rx="1"/>'],
  ["distV","Distribute vertically",'<path d="M3 2h18M3 22h18"/><rect x="7" y="5" width="10" height="4" rx="1"/><rect x="7" y="15" width="10" height="4" rx="1"/><rect x="9" y="10" width="6" height="4" rx="1"/>']
];
$("#arrange").innerHTML = `<span class="lbl">Arrange</span>` + AR.map(([k,t,svg]) => `<button class="btn sm ghost icon" type="button" data-ar="${k}" title="${t}" aria-label="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${svg}</svg></button>`).join("") +
  `<button class="btn sm ghost" type="button" data-ar="all">Select all</button><span class="selcount" id="selcount"></span>`;
function arrange(k){
  if(k === "all"){ setSel(board.nodes.map(n => n.id)); canvasActive = true; return; }
  const items = [...sel].map(id => { const n = nodeById(id); return n && {n, b:boxOf(n)}; }).filter(Boolean);
  if(items.length < (k.startsWith("dist") ? 3 : 2)) return;
  pushUndo();
  const minX = Math.min(...items.map(i => i.b.x)), maxR = Math.max(...items.map(i => i.b.x + i.b.w)), minY = Math.min(...items.map(i => i.b.y)), maxB = Math.max(...items.map(i => i.b.y + i.b.h));
  if(k === "left") items.forEach(i => i.n.x = minX);
  if(k === "right") items.forEach(i => i.n.x = maxR - i.b.w);
  if(k === "center") items.forEach(i => i.n.x = Math.round((minX + maxR)/2 - i.b.w/2));
  if(k === "top") items.forEach(i => i.n.y = minY);
  if(k === "bottom") items.forEach(i => i.n.y = maxB - i.b.h);
  if(k === "middle") items.forEach(i => i.n.y = Math.round((minY + maxB)/2 - i.b.h/2));
  if(k === "distH"){ items.sort((a,b) => a.b.x - b.b.x); const gap = (maxR - minX - items.reduce((s,i) => s + i.b.w, 0))/(items.length - 1); let x = minX; items.forEach(i => { i.n.x = Math.round(x); x += i.b.w + gap; }); }
  if(k === "distV"){ items.sort((a,b) => a.b.y - b.b.y); const gap = (maxB - minY - items.reduce((s,i) => s + i.b.h, 0))/(items.length - 1); let y = minY; items.forEach(i => { i.n.y = Math.round(y); y += i.b.h + gap; }); }
  items.forEach(i => { i.n.x = Math.max(0, i.n.x); i.n.y = Math.max(0, i.n.y); const el = nodeEls.get(i.n.id); el.style.left = i.n.x + "px"; el.style.top = i.n.y + "px"; });
  saveBoard(); sizeBoard(); renderEdges();
}
$("#arrange").addEventListener("click", e => { const b = e.target.closest("[data-ar]"); if(b && !b.disabled) arrange(b.dataset.ar); });

/* Toolbar */
$("#add-btns").innerHTML = `<span class="lbl">Add</span>` + Object.entries(TYPES).map(([k,t]) => `<button class="chipbtn" type="button" data-add="${k}" style="border-left:3px solid ${t.color}">${esc(t.label)}</button>`).join("");
$("#add-btns").addEventListener("click", e => { const b = e.target.closest("[data-add]"); if(!b) return; pushUndo();
  const x = Math.round((mapa.scrollLeft + mapa.clientWidth/2)/zoom/10)*10 - 120, y = Math.round((mapa.scrollTop + mapa.clientHeight/2)/zoom/10)*10 - 50;
  const n = {id:nid("n"), type:b.dataset.add, x:Math.max(10,x), y:Math.max(10,y), w: b.dataset.add === "platform" ? 500 : 240, title:"New " + TYPES[b.dataset.add].label.toLowerCase(), tag:"", body:"", icons:[]};
  board.nodes.push(n); setSel([n.id]); saveBoard(); renderNodes(); const t = nodeEls.get(n.id).querySelector(".n-title"); t.focus(); document.getSelection().selectAllChildren(t); });
function setZoom(z){ const cx = (mapa.scrollLeft + mapa.clientWidth/2)/zoom, cy = (mapa.scrollTop + mapa.clientHeight/2)/zoom; zoom = Math.min(1.5, Math.max(.35, z)); sizeBoard(); mapa.scrollLeft = cx*zoom - mapa.clientWidth/2; mapa.scrollTop = cy*zoom - mapa.clientHeight/2; }
$("#z-in").addEventListener("click", () => setZoom(zoom + .1)); $("#z-out").addEventListener("click", () => setZoom(zoom - .1));
function fit(){ if(!board.nodes.length) return; let x1=1e9,y1=1e9,x2=0,y2=0; board.nodes.forEach(n => { const b = boxOf(n); x1=Math.min(x1,b.x); y1=Math.min(y1,b.y); x2=Math.max(x2,b.x+b.w); y2=Math.max(y2,b.y+b.h); });
  zoom = Math.min(1.2, Math.max(.55, Math.min((mapa.clientWidth - 40)/(x2 - x1 + 20), (mapa.clientHeight - 40)/(y2 - y1 + 20)))); sizeBoard(); mapa.scrollLeft = x1*zoom - 20; mapa.scrollTop = y1*zoom - 20; }
$("#z-fit").addEventListener("click", fit);
$("#projectName").addEventListener("input", e => { board.title = e.target.value; saveBoard(); });
let genArmed = null;
$("#gen").addEventListener("click", () => {
  if(!genArmed){ $("#gen").textContent = "Confirm: replace the canvas"; $("#gen-hint").textContent = "Manual changes on the canvas will be replaced (you can undo)."; genArmed = setTimeout(() => { genArmed = null; $("#gen").textContent = "Generate canvas"; $("#gen-hint").textContent = ""; }, 4000); return; }
  clearTimeout(genArmed); genArmed = null; $("#gen").textContent = "Generate canvas"; $("#gen-hint").textContent = "";
  pushUndo(); const t = board.title; board = boardFromConfig(cfg); board.title = t; selEdge = null; sel.clear(); saveBoard(); renderNodes(); fit(); toast("Canvas generated from the assistant");
});

/* ---------- Export: 16:9 slide drawn from the board model ---------- */
const F = (w, s) => `${w} ${s}px "Noto Sans", Arial, sans-serif`;
const logoImg = new Image(); logoImg.src = window.NTT_LOGO_PNG || "assets/Logo_Global_NTT_DATA_White.png";
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function wrap(ctx, text, maxW){ const out = []; String(text||"").split("\n").forEach(par => { const words = par.split(/\s+/).filter(Boolean); let line = ""; if(!words.length){ out.push(""); return; }
  for(const w of words){ const t = line ? line + " " + w : w; if(ctx.measureText(t).width > maxW && line){ out.push(line); line = w; } else line = t; } out.push(line); }); return out; }
function drawIco(ctx, id, x, y, s, lineCol){ const i = icById(id); if(!i) return;
  if(i.kind === "line"){ rr(ctx, x, y, s, s, s*.24); ctx.strokeStyle = lineCol + "77"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.save(); ctx.translate(x + s*.18, y + s*.18); ctx.scale(s*.64/24, s*.64/24); ctx.strokeStyle = lineCol; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(new Path2D(i.path)); ctx.restore(); return; }
  rr(ctx, x, y, s, s, s*.24); ctx.fillStyle = i.color; ctx.fill(); if(lum(i.color) > .9){ ctx.strokeStyle = "#d6dbe5"; ctx.lineWidth = 1; ctx.stroke(); }
  if(i.kind === "mono"){ ctx.fillStyle = icFg(i); ctx.font = F(700, s*.42); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(i.text, x + s/2, y + s/2 + 1); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; }
  else { ctx.save(); ctx.translate(x + s*.2, y + s*.2); ctx.scale(s*.6/24, s*.6/24); ctx.fillStyle = icFg(i); ctx.fill(new Path2D(i.path)); ctx.restore(); } }
function renderSlide(){
  const W = 1920, H = 1080, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const ctx = cv.getContext("2d");
  const pal = {bg:"#FFFFFF", text:"#1b1f2b", muted:"#575f73", line:"#d6dbe5", panel:"#ffffff"};
  ctx.fillStyle = pal.bg; ctx.fillRect(0,0,W,H);
  ctx.fillStyle = "#00808a"; ctx.font = F(600, 24); ctx.fillText("QS · STLC Runner · End-to-End Testing", 96, 100);
  ctx.fillStyle = "#070F26"; ctx.font = F(700, 48); let t = "Proposed design" + (board.title ? ": " + board.title : ""); while(ctx.measureText(t).width > 1360 && t.length > 10) t = t.slice(0,-2); ctx.fillText(t, 96, 160);
  const lw = 200, lh = lw*439/1597, bx = W - 96 - lw - 44; ctx.fillStyle = "#0072BC"; ctx.fillRect(bx, 60, lw + 44, lh + 36); if(logoImg.complete && logoImg.naturalWidth) ctx.drawImage(logoImg, bx + 22, 78, lw, lh);
  if(!board.nodes.length) return cv;
  const IS = 22, IG = 5; // icon size and gap (board units)
  const boxes = new Map();
  board.nodes.forEach(n => { const w = n.w || 240, iw = w - 30, ty = TYPES[n.type] || TYPES.note, ag = agencyFor(n.tag), hasHead = !ty.hideLabel || !!ag;
    ctx.font = F(700, 17); const tl = wrap(ctx, n.title, iw - (hasHead ? 0 : 0)); ctx.font = F(600, 13); const tg = n.tag ? wrap(ctx, n.tag, iw - 20) : []; ctx.font = F(400, 14); const bl = n.body ? wrap(ctx, n.body, iw) : [];
    const icons = (n.icons || []).filter(icById), perRow = Math.max(1, Math.floor((iw + IG)/(IS + IG))), icRows = icons.length ? Math.ceil(icons.length/perRow) : 0;
    const h = 14 + (hasHead ? 22 : 0) + tl.length*22 + (icRows ? 8 + icRows*(IS + IG) - IG : 0) + (tg.length ? 8 + tg.length*18 + 6 : 0) + (bl.length ? 6 + bl.length*19 : 0) + 14;
    boxes.set(n.id, {x:n.x, y:n.y, w, h, tl, tg, bl, icons, perRow, hasHead, ag}); });
  let x1=1e9,y1=1e9,x2=0,y2=0; boxes.forEach(b => { x1=Math.min(x1,b.x); y1=Math.min(y1,b.y); x2=Math.max(x2,b.x+b.w); y2=Math.max(y2,b.y+b.h); });
  const AX = 96, AY = 210, AW = W - 192, AH = H - AY - 90, s = Math.min(AW/(x2-x1), AH/(y2-y1), 1.25), ox = AX + (AW - (x2-x1)*s)/2, oy = AY + (AH - (y2-y1)*s)/2;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); ctx.translate(-x1, -y1);
  const hex = n => (TYPES[n.type] || TYPES.note).hex[1];
  board.edges.forEach(e => { const a = boxes.get(e.from), b = boxes.get(e.to); if(!a || !b) return; const na = nodeById(e.from), nb = nodeById(e.to), c = curveFor(e, a, b), col = edgeColor(nb, true);
    ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.setLineDash(FLOW.has(na.type) && FLOW.has(nb.type) ? [] : [7,6]); ctx.beginPath(); ctx.moveTo(c.p1.x, c.p1.y); ctx.bezierCurveTo(c.c1.x, c.c1.y, c.c2.x, c.c2.y, c.p2.x, c.p2.y); ctx.stroke(); ctx.setLineDash([]);
    const heads = [headAt(c.p2, c.c2, 11)]; if(e.dir === "both") heads.push(headAt(c.p1, c.c1, 11));
    ctx.fillStyle = col; heads.forEach(ah => { ctx.beginPath(); ctx.moveTo(ah[0].x, ah[0].y); ctx.lineTo(ah[1].x, ah[1].y); ctx.lineTo(ah[2].x, ah[2].y); ctx.closePath(); ctx.fill(); }); });
  board.nodes.forEach(n => { const b = boxes.get(n.id), col = hex(n), ty = TYPES[n.type] || TYPES.note;
    rr(ctx, b.x, b.y, b.w, b.h, 10); ctx.fillStyle = pal.panel; ctx.fill(); ctx.strokeStyle = pal.line; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = col; rr(ctx, b.x, b.y + 10, 4, b.h - 20, 2); ctx.fill();
    let y = b.y + 14;
    if(b.hasHead){ const hy = y + 12; if(!ty.hideLabel){ ctx.font = F(700, 12); ctx.fillStyle = col; ctx.fillText(ty.label, b.x + 16, hy); }
      if(b.ag){ const sc = {ok:"#0b7a4d", beta:"#8f5800", build:"#2a5bd7", concept:"#575f73"}[st(b.ag).tone]; ctx.font = F(600, 11); const lab = st(b.ag).label, lw2 = ctx.measureText(lab).width + 16; rr(ctx, b.x + b.w - 12 - lw2, hy - 12, lw2, 17, 8.5); ctx.fillStyle = sc + "22"; ctx.fill(); ctx.fillStyle = sc; ctx.fillText(lab, b.x + b.w - 4 - lw2, hy + 1); }
      y += 22; }
    ctx.font = F(700, 17); ctx.fillStyle = pal.text; b.tl.forEach(l => { y += 22; ctx.fillText(l, b.x + 16, y - 5); });
    if(b.icons.length){ y += 8; b.icons.forEach((id, k) => { const r = Math.floor(k / b.perRow), cI = k % b.perRow; drawIco(ctx, id, b.x + 16 + cI*(IS + IG), y + r*(IS + IG), IS, col); }); y += Math.ceil(b.icons.length / b.perRow)*(IS + IG) - IG; }
    if(b.tg.length){ y += 8; ctx.font = F(600, 13); const tw = Math.min(b.w - 30, Math.max(...b.tg.map(l => ctx.measureText(l).width)) + 20); rr(ctx, b.x + 14, y, tw, b.tg.length*18 + 6, 9); ctx.fillStyle = col + "1f"; ctx.fill(); ctx.fillStyle = col; b.tg.forEach((l,i) => ctx.fillText(l, b.x + 24, y + 16 + i*18)); y += b.tg.length*18 + 6; }
    if(b.bl.length){ y += 6; ctx.font = F(400, 14); b.bl.forEach(l => { y += 19; ctx.fillStyle = l.startsWith("⚠") ? "#B34D00" : pal.muted; ctx.fillText(l, b.x + 16, y - 4); }); }
  });
  ctx.restore();
  ctx.fillStyle = "#e1e4ec"; ctx.fillRect(96, H - 64, W - 192, 2); ctx.fillStyle = pal.muted; ctx.font = F(400, 16);
  ctx.fillText("Solid line: flow between stages and agencies.   Dashed line: context (platform, MCP, RAG, HitL).   * Proposed option, editable.", 96, H - 30);
  ctx.textAlign = "right"; ctx.fillText("Draft · " + new Date().toLocaleDateString("en-GB"), W - 96, H - 30); ctx.textAlign = "left";
  return cv;
}
function toast(msg){ const t = $("#toast"); t.textContent = msg; clearTimeout(toast._t); toast._t = setTimeout(() => t.textContent = "", 3500); }
const fname = ext => "STLC-E2E_" + (board.title || "canvas").replace(/[^\w-]+/g, "_").slice(0, 40) + "." + ext;
function download(blob, name){ const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
async function ready(){ try{ if(document.fonts) await Promise.all([document.fonts.load(F(400,16)), document.fonts.load(F(600,16)), document.fonts.load(F(700,16))]); }catch{ /* fonts API unavailable: export falls back to system fonts */ } if(!logoImg.complete) await new Promise(r => { logoImg.onload = logoImg.onerror = r; }); }
$("#exp-png").addEventListener("click", async () => { await ready(); try{ renderSlide().toBlob(b => { download(b, fname("png")); toast("PNG generated"); }, "image/png"); }catch{ toast("Export is not available in this view"); } });
$("#exp-pdf").addEventListener("click", async () => { await ready();
  try{ const jpg = atob(renderSlide().toDataURL("image/jpeg", 0.95).split(",")[1]); const img = new Uint8Array(jpg.length); for(let i=0;i<jpg.length;i++) img[i] = jpg.charCodeAt(i);
    const enc = s => new TextEncoder().encode(s), parts = [], offs = []; let len = 0; const push = b => { parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; push(enc(`${n} 0 obj\n`)); body.forEach(push); push(enc("\nendobj\n")); };
    const PW = 960, PH = 540, content = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
    push(enc("%PDF-1.4\n"));
    obj(1, [enc("<< /Type /Catalog /Pages 2 0 R >>")]); obj(2, [enc("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")]);
    obj(3, [enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`)]);
    obj(4, [enc(`<< /Type /XObject /Subtype /Image /Width 1920 /Height 1080 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`), img, enc("\nendstream")]);
    obj(5, [enc(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)]);
    const xref = len; let x = "xref\n0 6\n0000000000 65535 f \n"; for(let i=1;i<=5;i++) x += String(offs[i]).padStart(10,"0") + " 00000 n \n";
    push(enc(x + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`)); download(new Blob(parts, {type:"application/pdf"}), fname("pdf")); toast("PDF generated");
  }catch{ toast("Export is not available in this view"); } });
$("#exp-json").addEventListener("click", () => { download(new Blob([JSON.stringify({version:2, board, cfg}, null, 2)], {type:"application/json"}), fname("json")); toast("Canvas saved"); });
$("#imp-json").addEventListener("change", e => { const f = e.target.files[0]; if(!f) return; const r = new FileReader();
  r.onload = () => { try{ const j = JSON.parse(r.result), nb = sanitizeBoard(j && j.board); if(!nb) throw new Error("Not a canvas file"); pushUndo(); board = nb; if(j.cfg) cfg = sanitizeCfg(j.cfg); $("#projectName").value = board.title || ""; sel.clear(); selEdge = null; saveBoard(); store("qs-e2e-v4", cfg); renderControls(); renderNodes(); fit(); toast("Canvas loaded"); }catch{ toast("The file is not a valid canvas"); } };
  r.readAsText(f); e.target.value = ""; });
function summaryText(){
  const order = board.nodes.slice().sort((a,b) => (a.type==="stage"?0:1) - (b.type==="stage"?0:1) || a.x - b.x || a.y - b.y);
  const icl = n => (n.icons || []).map(id => (icById(id) || {}).label).filter(Boolean);
  return `STLC Runner · End-to-End Testing${board.title ? " · " + board.title : ""}\n` + order.map(n => `- [${(TYPES[n.type]||TYPES.note).label}] ${n.title}${n.tag ? " (" + n.tag + ")" : ""}${icl(n).length ? " {" + icl(n).join(", ") + "}" : ""}${n.body ? ": " + n.body.replace(/\n/g, "; ") : ""}`).join("\n") +
    "\nConnections:\n" + board.edges.map(e => { const a = nodeById(e.from), b = nodeById(e.to); return a && b ? `- ${a.title} ${e.dir === "both" ? "↔" : "→"} ${b.title}` : ""; }).filter(Boolean).join("\n");
}
$("#copy-sum").addEventListener("click", () => { const txt = summaryText(); const fb = () => { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try{ document.execCommand("copy"); toast("Summary copied"); }catch{ toast("Could not copy"); } ta.remove(); };
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast("Summary copied"), fb); else fb(); });

renderControls(); renderNodes();
if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderEdges());
requestAnimationFrame(fit);
/* =================== PAGES: agency, governance, example =================== */
const PEND = '<span class="pend">[data pending]</span>';
const list = (items, ordered) => `<${ordered?'ol':'ul'}>${items.map(x=>`<li>${esc(x)}</li>`).join("")}</${ordered?'ol':'ul'}>`;
const ul = arr => arr && arr.length ? list(arr) : `<p class="small">${PEND}</p>`;
const repoOf = a => safeUrl((D.repos || {})[a.id]);
const exById = id => (D.examples || []).find(x => x.id === id);
function cardFor(a){
  const c = Object.assign({}, (D.cards || {})[a.id] || {}), x = a.detail || {};
  c.purpose = c.purpose || a.summary;
  c.problems = c.problems || (x.problem ? [x.problem] : []);
  c.scope = c.scope || x.how || [];
  c.agents = c.agents || (x.agents || []).map(n => ({name:n, role:""}));
  c.value = c.value || x.value || [];
  c.process = c.process || [domById(a.domain).name];
  c.updated = c.updated || D.meta.updated;
  if(!c.scope.length && x.scope) c.scope = [x.scope];
  return c;
}
function autonomyHTML(au){ if(!au) return `<p class="small">${PEND}</p>`;
  return `<div class="auto"><div class="bars" role="img" aria-label="Autonomy level ${au.level} of 3">${[1,2,3].map(i => `<span class="${i <= au.level ? 'f' : ''}" style="height:${16 + i*12}px"></span>`).join("")}</div><div><b>${esc(au.label || "")}</b><p class="small" style="margin-top:4px">${esc(au.text || "")}</p></div></div>`; }
const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([t,h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join("<span>›</span>")}</nav>`;

/* Agency page: built from small section builders to keep each one simple */
const flowHTML = (steps, numbered) => `<div class="flow">${steps.map((f,j) => `<div class="fstep"><b>${numbered ? (j+1) + ". " : ""}${esc(f.name)}</b><span class="small muted">${esc(f.text)}</span></div>${j < steps.length-1 ? '<span class="farr" aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
function agencyHeader(a, d, c, s, repo, v){
  const repoBtn = repo ? `<a class="btn" href="${esc(repo)}" ${EXT}>${icoHTML("github")} Open repository</a>` : `<span class="repo-off" title="Add the URL in data.js › repos">${icoHTML("github")} Repository not linked yet</span>`;
  return `<header class="panel ph st-${s.tone}"><div><span class="eyebrow">${esc(d.name)} · ${esc(d.purpose)} · HitL: ${esc(d.hitl)}</span><h1>${esc(a.name)}</h1>${c.tagline ? `<p class="lead">${esc(c.tagline)}</p>` : ""}
    <div class="ph-meta">${spill(a)}<div style="flex:1;min-width:200px;max-width:340px">${progHTML(a)}</div></div><p class="ph-sum">${esc(a.summary)}</p></div>
    <div class="ph-actions">${repoBtn}
    <button class="btn primary" type="button" data-pptx="${a.id}">Download card (PPTX)</button>${a.configurable ? '<a class="btn" href="#e2e">Design on the canvas</a>' : ""}${v && v.file ? '<a class="btn" href="#agency-video">Watch the video</a>' : ""}</div></header>`;
}
function keyConceptsHTML(c, x){
  let k = "";
  if(c.flow) k += `<div class="panel box"><h3>How it works</h3>${flowHTML(c.flow, false)}</div>`;
  else if(x.how) k += `<div class="panel box"><h3>How it works</h3>${list(x.how, true)}</div>`;
  if(c.modes) k += `<div class="panel box"><h3>Modes of the agency</h3><div class="modes">${c.modes.map((m,j) => `<div class="mode"><span class="num">${j+1}</span><b>${esc(m.name)}${m.tag ? ` <i>(${esc(m.tag)})</i>` : ""}</b><span class="small muted">${esc(m.text)}</span></div>`).join("")}</div></div>`;
  const side = [["inputs","What it needs"],["accelerators","Accelerators"]].filter(([key]) => x[key]).map(([key,t]) => `<div class="panel box"><h3>${t}</h3>${ul(x[key])}</div>`);
  if(x.positioning) side.push(`<div class="panel box"><h3>Positioning</h3><p>${esc(x.positioning)}</p></div>`);
  if(side.length) k += `<div class="grid2">${side.join("")}</div>`;
  if(c.local) k += `<div class="panel box local"><h3>100% local</h3><p style="color:var(--text)">${esc(c.local)}</p></div>`;
  return k ? `<h2 class="ph2">Key concepts</h2><div class="stack">${k}</div>` : "";
}
function agencyCardHTML(a, c, repo){
  const repoLink = repo ? `<a href="${esc(repo)}" ${EXT}>${esc(repo.replace(/^https?:\/\/(www\.)?/, ""))}</a>` : PEND;
  const agents = c.agents.length ? `<table class="atable"><thead><tr><th>Agent</th><th>Role / function</th></tr></thead><tbody>${c.agents.map(g => `<tr><td>${esc(g.name)}</td><td>${g.role ? esc(g.role) : PEND}</td></tr>`).join("")}</tbody></table>` : `<p class="small">${PEND}</p>`;
  return `<div class="ph2row"><h2 class="ph2">Agency card</h2><span class="small muted">Updated ${esc(c.updated)} · <button class="linkbtn" type="button" data-pptx="${a.id}">Download as PPTX</button></span></div>` +
    `<div class="ficha"><div class="panel box f-id"><h3>Identity</h3><dl><dt>Agency name</dt><dd>${esc(a.name)}</dd><dt>QA process</dt><dd><span class="chips">${c.process.map(p => `<span class="chip">${esc(p)}</span>`).join("")}</span></dd><dt>Status</dt><dd>${spill(a)}</dd><dt>Functional owner</dt><dd>${c.owner ? esc(c.owner) : PEND}</dd><dt>Repository</dt><dd>${repoLink}</dd></dl></div>
    <div class="panel box f-auto"><h3>Global autonomy</h3>${autonomyHTML(c.autonomy)}</div>
    <div class="panel box f-pur"><h3>Purpose of the agency</h3><p>${esc(c.purpose)}</p></div>
    <div class="panel box f-prob"><h3>Business problems</h3>${ul(c.problems)}</div>
    <div class="panel box f-scope"><h3>Functional scope</h3>${ul(c.scope)}</div>
    <div class="panel box f-ag"><h3>Agents that make it up</h3>${agents}</div></div>
    <div class="ficha4">${[["Limits (not covered)", c.limits], ["Human interaction", c.human], ["Expected value", c.value], ["Risks and dependencies", c.risks]].map(([t,arr]) => `<div class="panel box"><h3>${t}</h3>${ul(arr)}</div>`).join("")}</div>`;
}
function indicatorsHTML(ind){
  if(!ind) return "";
  return `<h2 class="ph2">Indicators</h2><div class="grid2">${[["Initial phase", ind.initial], ["Every release", ind.release]].map(([t,arr]) => `<div class="panel box"><h3>${t}</h3>${(arr || []).map(z => `<div class="ind"><b>${esc(z.name)}</b><span class="small muted">${esc(z.text)}</span></div>`).join("")}</div>`).join("")}</div>${ind.note ? `<p class="notepill small">${esc(ind.note)}</p>` : ""}`;
}
function caseHTML(x){
  if(!x.caseKpis) return "";
  return `<h2 class="ph2">Real case</h2><div class="casebox"><h4 style="margin:0">${esc(x.caseTitle || "")}</h4><div class="casekpis">${x.caseKpis.map(z => `<div><b>${esc(z.value)}</b><span>${esc(z.label)}</span></div>`).join("")}</div>${x.caseNote ? `<p class="small muted">${esc(x.caseNote)}</p>` : ""}</div>`;
}
function agencyVideoHTML(v){
  if(!v) return "";
  return `<h2 class="ph2" id="agency-video">Video</h2>` + (v.file ? `<div class="vwrap"><video class="vid" controls preload="metadata" src="${esc(v.file)}" aria-label="${esc(v.title)}"></video><a class="btn sm" href="${esc(v.file)}" download>Download video (${esc(v.lang)}, ${esc(v.duration)})</a></div>` : `<div class="vpend" style="max-width:820px">${esc(v.pendingText || "Video pending")}</div>`);
}
function agencyPage(a){
  const d = domById(a.domain), c = cardFor(a), s = st(a), repo = repoOf(a), v = a.video ? vidById(a.video) : null, x = a.detail || {};
  const sib = D.agencies.filter(z => z.domain === a.domain), i = sib.indexOf(a), prev = sib[(i-1+sib.length)%sib.length], next = sib[(i+1)%sib.length];
  return `<div class="wrap">` + crumbs([["Ecosystem","#ecosystem"],[d.name,"#ecosystem"],[a.name]]) +
    agencyHeader(a, d, c, s, repo, v) +
    `<h2 class="ph2">What it solves</h2><div class="grid2"><div class="panel box"><h3>Purpose</h3><p style="color:var(--text)">${esc(c.purpose)}</p>${c.what ? `<p style="margin-top:8px">${esc(c.what)}</p>` : ""}</div><div class="panel box"><h3>Business problems</h3>${ul(c.problems)}</div></div>` +
    keyConceptsHTML(c, x) + agencyCardHTML(a, c, repo) + indicatorsHTML(c.indicators) + caseHTML(x) +
    (c.closing ? `<p class="closing">${esc(c.closing)}</p>` : "") + agencyVideoHTML(v) +
    `<nav class="pnav"><a class="btn sm" href="#agency/${prev.id}">← ${esc(prev.name)}</a><a class="btn sm" href="#ecosystem">Back to the ecosystem</a><a class="btn sm primary" href="#agency/${next.id}">${esc(next.name)} →</a></nav></div>`;
}
function governancePage(){
  let h = `<div class="wrap">` + crumbs([["Ecosystem","#ecosystem"],["Governance"]]);
  h += `<header class="panel ph"><div><span class="eyebrow">Governance · common layer of the four domains</span><h1>${esc(G.title)}</h1><p class="lead">${esc(G.subtitle)}</p></div></header>`;
  h += `<h2 class="sr-only">Overview</h2><div class="grid2" style="margin-top:12px"><div class="panel box"><h3>What it is</h3><p style="color:var(--text);font-size:1rem">${esc(G.what)}</p></div>
    <div class="panel box"><h3>What it is based on</h3><div class="grid2">${G.foundations.map(f => `<div class="foundation">${icoHTML(f.icon)}<div><b>${esc(f.name)}</b><p class="small">${esc(f.text)}</p></div></div>`).join("")}</div></div></div>`;
  h += `<h2 class="ph2">Market model</h2><div class="panel box"><div class="steps">${G.market.map((m,i) => `<div class="stp"><span class="num">${i+1}</span><b>${esc(m.name)}</b><span class="small muted">${esc(m.text)}</span></div>`).join("")}</div>
    <div class="timeline">${G.states.map(t => `<span>${esc(t)}</span>`).join("")}</div><p class="small muted" style="text-align:center;margin-top:8px">${esc(G.rejectNote)}</p></div>`;
  h += `<h2 class="ph2">The two planes of governance</h2><div class="grid2">${G.planes.map(p => `<div class="panel box plane"><h3>${esc(p.name)}</h3><p class="small">${esc(p.text)}</p><div class="chips">${p.items.map(t => `<span class="chip">${esc(t)}</span>`).join('<span class="muted">→</span>')}</div></div>`).join("")}</div>`;
  h += `<h2 class="ph2">How the allocation decision is made</h2><div class="grid3">${G.allocation.map(al => `<div class="panel box"><span class="eyebrow">${esc(al.levels)}</span><h3 style="margin-top:4px">${esc(al.name)}</h3><p class="small">${esc(al.text)}</p></div>`).join("")}</div><p class="notepill small">${esc(G.allocationNote)}</p>`;
  h += `<h2 class="ph2">Maturity levels</h2><div class="tablewrap"><table class="lvtable"><thead><tr><th>Level</th><th>Predominant model</th><th>Allocation decision</th><th>Governance mechanism</th></tr></thead><tbody>${G.levels.map(l => `<tr><td><span style="display:flex;gap:10px;align-items:center"><span class="lvn" style="background:${LVC[l.n-1]}">${l.n}</span><span><b>${esc(l.name)}</b><span class="small muted">${esc(l.focus)}</span></span></span></td><td>${esc(l.model)}</td><td>${esc(l.decision)}</td><td>${esc(l.mechanism)}</td></tr>`).join("")}</tbody></table></div>`;
  h += `<h2 class="ph2">Benefits of the approach</h2><div class="grid3">${G.benefits.map(b => `<div class="panel box"><b>${esc(b)}</b></div>`).join("")}<div class="panel box local"><b>${G.outcomes.map(esc).join(" · ")}</b></div></div>`;
  h += `<p class="closing">${esc(G.closing)}</p><nav class="pnav"><a class="btn sm" href="#ecosystem">← Back to the ecosystem</a></nav></div>`;
  return h;
}

function examplePage(x){
  let h = `<div class="wrap">` + crumbs([["STLC E2E","#e2e"],["Preloaded E2E agencies","#e2e"],[x.title]]);
  h += `<header class="panel ph"><div><span class="eyebrow">${esc(x.approach)}</span><h1>${esc(x.title)}</h1><p class="lead">${esc(x.summary)}</p>${x.reference ? `<p class="small muted" style="margin-top:8px">${esc(x.reference)}</p>` : ""}</div>
    <div class="ph-actions"><button class="btn primary" type="button" data-exopen="${x.id}">Open on the canvas</button></div></header>`;
  if(x.phases) h += `<h2 class="ph2">Approach</h2><div class="panel box">${flowHTML(x.phases, true)}</div>`;
  if(x.agents) h += `<h2 class="ph2">Agentic pack</h2><div class="agentcards">${x.agents.map((g,j) => `<div class="mode"><span class="num">${j+1}</span><b>${esc(g.name)}</b><span class="small muted">${esc(g.text)}</span></div>`).join("")}</div>`;
  h += `<div class="grid2" style="margin-top:12px">${x.assets ? `<div class="panel box"><h3>Reusable industrialised assets</h3><div class="chips">${x.assets.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>` : ""}${x.benefits ? `<div class="panel box"><h3>Key benefits</h3><div class="chips">${x.benefits.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>` : ""}</div>`;
  if(x.closing) h += `<p class="closing">${esc(x.closing)}</p>`;
  h += `<nav class="pnav"><a class="btn sm" href="#e2e">← Back to the canvas</a><button class="btn sm primary" type="button" data-exopen="${x.id}">Open on the canvas</button></nav></div>`;
  return h;
}

/* Router: home sections, or a page */
let pageOn = false;
function route(){
  const hsh = location.hash, pv = $("#page-view"), hv = $("#home-view"); let m, html = null;
  if((m = hsh.match(/^#agency[/-]([\w-]+)$/)) && agById(m[1])) html = agencyPage(agById(m[1]));
  else if(hsh === "#governance" && G) html = governancePage();
  else if((m = hsh.match(/^#example\/([\w-]+)$/)) && exById(m[1])) html = examplePage(exById(m[1]));
  if(html !== null){
    hv.querySelectorAll("video").forEach(v => v.pause()); pv.querySelectorAll("video").forEach(v => v.pause());
    pv.innerHTML = html; hv.hidden = true; pv.hidden = false; pageOn = true;
    navLinks.forEach(l => l.classList.toggle("on", hsh === "#governance" || hsh.startsWith("#agency") ? l.getAttribute("href") === "#ecosystem" : l.getAttribute("href") === "#e2e"));
    window.scrollTo(0, 0); return;
  }
  if(pageOn){ pv.querySelectorAll("video").forEach(v => v.pause()); pv.innerHTML = ""; pv.hidden = true; hv.hidden = false; pageOn = false; sizeBoard(); renderEdges();
    const t = hsh && document.getElementById(hsh.slice(1)); requestAnimationFrame(() => { if(t) t.scrollIntoView(); else window.scrollTo(0, 0); }); }
}
$("#page-view").addEventListener("click", e => {
  const p = e.target.closest("[data-pptx]"); if(p){ makeCardPptx(agById(p.dataset.pptx), p); return; }
  const o = e.target.closest("[data-exopen]"); if(o){ const id = o.dataset.exopen; location.hash = "#e2e"; setTimeout(() => openExample(id), 60); return; }
  const v = e.target.closest('a[href="#agency-video"]'); if(v){ e.preventDefault(); const t = document.getElementById("agency-video"); if(t) t.scrollIntoView({behavior:"smooth"}); }
});

/* =================== PPTX: agency card, generated from data.js =================== */
function loadPptx(){ return window.PptxGenJS ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = "assets/pptxgen.bundle.js"; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); }); }
async function makeCardPptx(a, btn){
  if(!a) return; const old = btn ? btn.textContent : ""; if(btn){ btn.disabled = true; btn.textContent = "Generating…"; }
  try{ await loadPptx(); await buildCard(a); }
  catch(e){ console.error(e); toast("The PPTX could not be generated in this view. Open the site from its folder or from Cloudflare."); }
  finally{ if(btn){ btn.disabled = false; btn.textContent = old; } }
}
/* Slide builders share one context object K (PptxGenJS instance, card data and drawing helpers) */
function cardSlide(K){
  const {P, a, c, d, s, repo, SC, head, label, box, bullets, fit, PENDT, TXT, WHITE, LINE, FONT} = K;
  const s1 = P.addSlide(); head(s1, "Use case – " + a.name, `${d.name} · ${d.purpose} · HitL: ${d.hitl}`);
  label(s1, "Identity", .45, 1.12, 3.3); box(s1, .45, 1.42, 3.3, 2.68);
  const idRows = [["Agency name", a.name], ["QA process", c.process.join(" · ")], ["Status", s.label], ["Functional owner", c.owner || PENDT], ["Repository", repo ? repo.replace(/^https?:\/\/(www\.)?/, "") : PENDT]];
  const idRuns = []; idRows.forEach(([k,v], i) => { idRuns.push({text:k, options:{fontSize:8, bold:true, color:"6B7A88", breakLine:true}});
    idRuns.push({text:v, options:Object.assign({fontSize: v.length > 34 ? 9.5 : 11, color: k === "Status" ? SC : (v === PENDT ? "8A96A3" : TXT), bold: k === "Status", italic: v === PENDT, breakLine:true}, k === "Repository" && repo ? {hyperlink:{url:repo}} : {})});
    if(i < idRows.length - 1) idRuns.push({text:" ", options:{fontSize:5, breakLine:true}}); });
  s1.addText(idRuns, {x:.55, y:1.48, w:3.1, h:2.56, fontFace:FONT, valign:"top", margin:4});
  label(s1, "Global autonomy", .45, 4.2, 3.3); box(s1, .45, 4.5, 3.3, 1.12);
  const lv = c.autonomy ? c.autonomy.level : 0;
  [1,2,3].forEach(i => { const bh = .22 + i*.2; s1.addShape(P.ShapeType.roundRect, {x:.62 + (i-1)*.27, y:5.48 - bh, w:.17, h:bh, fill:{color: i <= lv ? "8FE3F0" : WHITE}, line:{color:"7FB8C8", width:.75}, rectRadius:.08}); });
  s1.addText(c.autonomy ? [{text:c.autonomy.label || "", options:{bold:true, fontSize:10, breakLine:true}}, {text:c.autonomy.text || "", options:{fontSize:fit([c.autonomy.text || ""], 2.3, .8, 9)}}] : [{text:PENDT, options:{color:"8A96A3", italic:true}}],
    {x:1.48, y:4.55, w:2.22, h:1.02, fontFace:FONT, color:TXT, valign:"top", margin:2, fontSize:9});
  label(s1, "Purpose of the agency", 3.95, 1.12, 8.93); box(s1, 3.95, 1.42, 8.93, .78, "EAF3FB");
  s1.addText(c.purpose || PENDT, {x:4.03, y:1.45, w:8.77, h:.72, fontFace:FONT, fontSize:fit([c.purpose || ""], 8.7, .72, 11), color:TXT, valign:"middle", italic:true, margin:4});
  label(s1, "Business problems", 3.95, 2.3, 4.35); box(s1, 3.95, 2.6, 4.35, 1.5); bullets(s1, c.problems, 3.95, 2.6, 4.35, 1.5, 10);
  label(s1, "Functional scope", 3.95, 4.2, 4.35); box(s1, 3.95, 4.5, 4.35, 1.12); bullets(s1, c.scope, 3.95, 4.5, 4.35, 1.12, 10);
  label(s1, "Agents that make it up", 8.5, 2.3, 4.38);
  if(c.agents.length){ const af = c.agents.length > 5 ? 8 : 9, hdr = {bold:true, fill:{color:"F2F4F8"}, color:"1B2733"};
    s1.addTable([[{text:"Agent", options:hdr}, {text:"Role / function", options:hdr}], ...c.agents.map(g => [{text:g.name, options:{bold:true}}, {text:g.role || PENDT, options: g.role ? {} : {italic:true, color:"8A96A3"}}])],
      {x:8.5, y:2.6, w:4.38, colW:[1.5, 2.88], fontFace:FONT, fontSize:af, color:TXT, fill:{color:WHITE}, border:{type:"solid", pt:.5, color:LINE}, valign:"middle", margin:.05}); }
  else { box(s1, 8.5, 2.6, 4.38, 3.02); bullets(s1, [], 8.5, 2.6, 4.38, 3.02); }
  const B = [["Limits (not covered)", c.limits], ["Human interaction", c.human], ["Expected value", c.value], ["Risks and dependencies", c.risks]], bw = (12.43 - 3*.15)/4;
  B.forEach(([t, arr], i) => { const x = .45 + i*(bw + .15); label(s1, t, x, 5.72, bw); box(s1, x, 6.02, bw, 1.05); bullets(s1, arr, x, 6.02, bw, 1.05, 9); });

}
function indicatorsSlide(K){
  const {P, a, c, head, label, box, TXT, WHITE, FONT} = K;
  if(c.indicators){ const s2 = P.addSlide(); head(s2, "Indicators – " + a.name, "What the agency measures");
    [["Initial phase", c.indicators.initial || []], ["Every release", c.indicators.release || []]].forEach(([t, arr], k) => { const x = .45 + k*6.33;
      label(s2, t, x, 1.2, 6.1); box(s2, x, 1.55, 6.1, Math.min(4.85, .35 + arr.length*.78));
      const runs = []; arr.forEach(z => { runs.push({text:z.name, options:{bold:true, color:"4A5A68", fontSize:11.5, breakLine:true}}); runs.push({text:z.text, options:{fontSize:11, italic:true, color:TXT, breakLine:true}}); runs.push({text:" ", options:{fontSize:6, breakLine:true}}); });
      s2.addText(runs, {x:x + .15, y:1.65, w:5.8, h:4.65, fontFace:FONT, valign:"top", margin:4}); });
    if(c.indicators.note){ s2.addShape(P.ShapeType.roundRect, {x:2.2, y:6.6, w:8.9, h:.42, fill:{color:WHITE}, line:{color:WHITE}, rectRadius:.2});
      s2.addText(c.indicators.note, {x:2.2, y:6.6, w:8.9, h:.42, fontFace:FONT, fontSize:11, color:TXT, align:"center", valign:"middle", margin:0}); } }

}
function modesSlide(K){
  const {P, a, c, head, label, box, fit, TXT, WHITE, BLUE, ACC, FONT} = K;
  if(c.modes || c.flow){ const s3 = P.addSlide(); head(s3, (c.modes ? "Modes – " : "How it works – ") + a.name, c.tagline || c.purpose);
    let y = 1.2;
    if(c.flow){ label(s3, "How it works", .45, y, 12.43); const w = (12.43 - (c.flow.length - 1)*.45)/c.flow.length;
      c.flow.forEach((f, i) => { const x = .45 + i*(w + .45); box(s3, x, y + .38, w, .85);
        s3.addText([{text:f.name, options:{bold:true, fontSize:12, color:BLUE, breakLine:true}}, {text:f.text, options:{fontSize:10, color:TXT}}], {x:x + .1, y:y + .4, w:w - .2, h:.8, fontFace:FONT, valign:"middle", margin:3});
        if(i < c.flow.length - 1) s3.addText("→", {x:x + w, y:y + .58, w:.45, h:.45, fontSize:18, color:ACC, align:"center", margin:0, fontFace:FONT}); });
      y += 1.45; }
    if(c.modes){ label(s3, "Modes of the agency", .45, y, 12.43); const cols = 5, w = (12.43 - 4*.15)/cols, rows = Math.ceil(c.modes.length/cols), hh = Math.min(1.55, (6.5 - (y + .38))/rows - .12);
      c.modes.forEach((m, i) => { const r = Math.floor(i/cols), k = i % cols, x = .45 + k*(w + .15), yy = y + .38 + r*(hh + .12); box(s3, x, yy, w, hh);
        s3.addText([{text:(i+1) + ". " + m.name + (m.tag ? " (" + m.tag + ")" : ""), options:{bold:true, fontSize:10.5, color:BLUE, breakLine:true}}, {text:m.text, options:{fontSize:fit([m.text], w, hh - .35, 9.5), color:TXT}}], {x:x + .07, y:yy + .05, w:w - .14, h:hh - .1, fontFace:FONT, valign:"top", margin:3}); });
      y += .38 + rows*(hh + .12); }
    if(c.local) s3.addText(c.local, {x:.45, y:Math.min(y + .05, 6.6), w:12.43, h:.45, fontFace:FONT, fontSize:10.5, color:WHITE, italic:true, margin:0}); }

}
async function buildCard(a){
  const c = cardFor(a), d = domById(a.domain), s = st(a), repo = repoOf(a);
  const P = new window.PptxGenJS(); P.layout = "LAYOUT_WIDE"; P.author = "NTT DATA · Quality Services"; P.company = "NTT DATA"; P.title = a.name + " · agency card";
  const NAVY = "070F26", BLUE = "0072BC", TXT = "2E404D", LINE = "D6DBE5", WHITE = "FFFFFF", ACC = "4FC3E8", FONT = "Arial", PENDT = "[data pending]";
  const SC = {ok:"0B7A4D", beta:"8F5800", build:"2A5BD7", concept:"575F73"}[s.tone] || TXT;
  const logo = String(window.NTT_LOGO_PNG || "").replace(/^data:/, "");
  const fit = (items, w, h, base, min = 7) => { for(let f = base; f >= min; f -= .5){ const cpl = Math.max(8, (w - .3)*72/(f*.5)); const lines = items.reduce((n,t) => n + Math.max(1, Math.ceil(String(t).length/cpl)), 0); if(lines*f*1.32/72 + .18 <= h) return f; } return min; };
  const head = (sl, title, sub) => { sl.background = {color:NAVY};
    sl.addText(title, {x:.45, y:.22, w:10.3, h:.6, fontFace:FONT, fontSize:26, bold:true, color:WHITE, margin:0});
    if(sub) sl.addText(sub, {x:.45, y:.8, w:10.3, h:.28, fontFace:FONT, fontSize:12, color:ACC, margin:0});
    sl.addShape(P.ShapeType.rect, {x:11.0, y:.25, w:1.9, h:.62, fill:{color:BLUE}, line:{color:BLUE}});
    if(logo) sl.addImage({data:logo, x:11.15, y:.34, w:1.6, h:.44});
    sl.addText(`Eleanor · ${a.name} · Updated ${c.updated} · Internal`, {x:.45, y:7.13, w:10, h:.25, fontFace:FONT, fontSize:8, color:"9AA8B5", margin:0}); };
  const label = (sl, t, x, y, w) => { sl.addText(t, {x, y, w, h:.24, fontFace:FONT, fontSize:10.5, bold:true, color:WHITE, margin:0}); sl.addShape(P.ShapeType.line, {x, y:y + .27, w, h:0, line:{color:"3A5070", width:.75}}); };
  const box = (sl, x, y, w, h, fill = WHITE) => sl.addShape(P.ShapeType.roundRect, {x, y, w, h, fill:{color:fill}, line:{color:fill}, rectRadius:.06});
  const bullets = (sl, arr, x, y, w, h, base = 11) => { const ok = arr && arr.length, items = ok ? arr : [PENDT], f = fit(items, w, h, base);
    sl.addText(items.map(t => ({text:String(t), options:{bullet: ok ? {indent:12} : false, breakLine:true}})), {x:x + .06, y:y + .05, w:w - .12, h:h - .1, fontFace:FONT, fontSize:f, color: ok ? TXT : "8A96A3", italic:!ok, valign:"top", paraSpaceAfter:3, margin:4}); };

  const K = {P, a, c, d, s, repo, SC, head, label, box, bullets, fit, PENDT, TXT, WHITE, BLUE, ACC, LINE, FONT};
  cardSlide(K); indicatorsSlide(K); modesSlide(K);
  await P.writeFile({fileName:`NTTDATA_QS_${a.name.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}_agency-card.pptx`});
}

/* =================== PRELOADED E2E EXAMPLES =================== */
function presetLine(c){ const t = techById(c.tech) || {}; return [lbl(E.platforms, c.platform), lbl(E.source.kinds, c.sourceKind), (t.label || "") + " · " + c.framework, lbl(E.testMgmt, c.testMgmt)].join(" · "); }
function renderExamples(){
  $("#examples").innerHTML = (D.examples || []).map(x => `<article class="panel excard"><span class="badge">${esc(x.approach)}</span><h4>${esc(x.title)}</h4><p class="small muted">${esc(x.summary)}</p><div class="chips">${(x.agents || []).map(g => `<span class="chip">${esc(g.name)}</span>`).join("")}</div><div class="foot"><a class="btn sm" href="#example/${x.id}">Details</a><button class="btn sm primary" type="button" data-exopen="${x.id}">Open on canvas</button></div></article>`).join("")
    + E.presets.map(p => `<article class="panel excard preset"><span class="badge" style="color:var(--build);background:color-mix(in srgb,var(--build) 14%,transparent)">Assistant example</span><h4>${esc(p.label)}</h4><p class="small muted">${esc(presetLine(p.config))}</p><div class="foot"><button class="btn sm primary" type="button" data-preopen="${p.id}">Open on canvas</button></div></article>`).join("");
}
function loadBoard(b, msg){ pushUndo(); const t = board.title;
  board = sanitizeBoard({title:t, nodes:b.nodes, edges:(b.edges || []).map((e, i) => Object.assign({id:"x" + i + "-" + (uid++).toString(36), dir:"one"}, e))}) || {title:t, nodes:[], edges:[]};
  sel.clear(); selEdge = null; saveBoard(); renderNodes(); fit(); toast(msg); mapa.scrollIntoView({behavior:"smooth", block:"center"}); }
function openExample(id){ const x = exById(id); if(x) loadBoard(x.board, "Example loaded: " + x.title + ". Undo restores your previous canvas."); }
$("#examples").addEventListener("click", e => {
  const o = e.target.closest("[data-exopen]"); if(o){ openExample(o.dataset.exopen); return; }
  const p = e.target.closest("[data-preopen]"); if(p){ const pr = E.presets.find(x => x.id === p.dataset.preopen); cfg = sanitizeCfg(pr.config); cfgChanged(); loadBoard(boardFromConfig(cfg), "Example loaded: " + pr.label + ". Undo restores your previous canvas."); }
});
renderExamples();
window.addEventListener("hashchange", route); route();
})();
