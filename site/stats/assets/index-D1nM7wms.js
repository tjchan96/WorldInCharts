(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))i(e);new MutationObserver(e=>{for(const a of e)if(a.type==="childList")for(const f of a.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&i(f)}).observe(document,{childList:!0,subtree:!0});function c(e){const a={};return e.integrity&&(a.integrity=e.integrity),e.referrerPolicy&&(a.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?a.credentials="include":e.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(e){if(e.ep)return;e.ep=!0;const a=c(e);fetch(e.href,a)}})();function O(n,r){const c=Math.abs(n);let i;return c>=1e9?i=`${(n/1e9).toFixed(2)}B`:c>=1e6?i=`${(n/1e6).toFixed(2)}M`:c>=1e4?i=`${(n/1e3).toFixed(1)}k`:c>=100?i=n.toFixed(1):i=n.toFixed(2).replace(/\.00$/,""),r==="$"?`$${i}`:r==="%"?`${i}%`:r?`${i} ${r}`:i}const F=["#5b9dff","#f08a4b","#5fc08a","#d583bd","#e6b450","#4fc0cf","#e57373"];function A(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function H(n,r){const c=n.flatMap(o=>o.points);if(c.length===0)return'<p class="empty-chart">No data rows matched this selection.</p>';const i=760,e=360,a=72,f=24,d=22,w=42,S=i-a-f,l=e-d-w;let p=Math.min(...c.map(o=>o.value)),u=Math.max(...c.map(o=>o.value));p>0&&p<u*.25&&(p=0),p===u&&(p-=1,u+=1);const $=Math.min(...c.map(o=>o.year)),M=Math.max(...c.map(o=>o.year)),L=Math.max(1,M-$),E=Math.max(1e-9,u-p),v=o=>a+(o-$)/L*S,k=o=>d+l-(o-p)/E*l,q=o=>O(o,r==="$"||r==="%"?r:""),s=[];for(let o=0;o<=4;o++){const x=p+E*o/4,b=k(x);s.push(`<line x1="${a}" y1="${b.toFixed(1)}" x2="${i-f}" y2="${b.toFixed(1)}" class="grid-line" />`,`<text x="${a-10}" y="${(b+4).toFixed(1)}" text-anchor="end" class="axis-text">${A(q(x))}</text>`)}const m=[],g=Math.min(6,Math.max(2,L));for(let o=0;o<=g;o++){const x=Math.round($+L*o/g),b=v(x);m.push(`<text x="${b.toFixed(1)}" y="${e-14}" text-anchor="middle" class="axis-text">${x}</text>`)}const t=[],h=[];return n.forEach((o,x)=>{const b=F[x%F.length],R=[...o.points].sort((N,T)=>N.year-T.year),Y=R.map((N,T)=>`${T===0?"M":"L"}${v(N.year).toFixed(1)},${k(N.value).toFixed(1)}`).join(" ");t.push(`<path d="${Y}" fill="none" stroke="${b}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />`);const C=R[R.length-1];C&&t.push(`<circle cx="${v(C.year).toFixed(1)}" cy="${k(C.value).toFixed(1)}" r="4" fill="${b}"><title>${A(o.label)} (${C.year}): ${A(O(C.value,r))}</title></circle>`),h.push(`<span class="leg-item"><span class="leg-dot" style="background:${b}"></span>${A(o.label)} (${C?A(O(C.value,r)):"—"})</span>`)}),`
    <div class="legend">${h.join("")}</div>
    <svg viewBox="0 0 ${i} ${e}" class="chart-svg" role="img" aria-label="Line chart">
      ${s.join("")}
      ${m.join("")}
      ${t.join("")}
    </svg>
  `}function _(n,r){if(n.length===0)return'<p class="empty-chart">No data rows matched this selection.</p>';const c=30,i=165,e=96,a=12,f=16,d=760,w=a+f+n.length*c,S=d-i-e,l=Math.max(...n.map(u=>Math.abs(u.value)),1e-9),p=n.map((u,$)=>{const M=a+$*c,L=Math.max(2,Math.abs(u.value)/l*S),E=u.value<0?"#f08a4b":"#5b9dff",v=O(u.value,r);return`
      <g>
        <title>${A(u.label)}: ${A(v)}</title>
        <text x="${i-10}" y="${M+19}" text-anchor="end" class="bar-label">${A(u.label.length>22?u.label.slice(0,21)+"…":u.label)}</text>
        <rect x="${i}" y="${M+5}" width="${L.toFixed(1)}" height="18" rx="4" fill="${E}" />
        <text x="${(i+L+8).toFixed(1)}" y="${M+19}" class="bar-val">${A(v)}</text>
      </g>
    `});return`
    <svg viewBox="0 0 ${d} ${w}" class="chart-svg" role="img" aria-label="Bar chart">
      ${p.join("")}
    </svg>
  `}const B={usa:"USA",us:"USA","u.s.":"USA","u.s.a.":"USA",america:"USA","united states":"USA",uk:"GBR","u.k.":"GBR",britain:"GBR","united kingdom":"GBR","south korea":"KOR",korea:"KOR",russia:"RUS",china:"CHN",india:"IND",france:"FRA",germany:"DEU",japan:"JPN",brazil:"BRA",canada:"CAN",australia:"AUS",mexico:"MEX",spain:"ESP",italy:"ITA",nigeria:"NGA",indonesia:"IDN",sweden:"SWE",norway:"NOR",vietnam:"VNM",world:"OWID_WRL",global:"OWID_WRL"},G=new Set(["what","is","the","of","in","for","from","to","and","by","on","at","a","an","how","has","have","show","me","chart","graph","compare","between","over","time","since","until","top","bottom","highest","lowest","most","least","countries","country","change","percent","growth","rate","vs","versus"]);function I(n){return n.toLowerCase().replace(/[^a-z0-9%]+/g," ").split(/\s+/).filter(r=>r.length>=2&&!G.has(r)&&!/^\d{4}$/.test(r))}function P(n,r,c){const i=n.toLowerCase();let e=0;for(const d of c.keywords){const w=d.toLowerCase();i.includes(w)&&(e+=w.includes(" ")?5:3.2)}const a=new Set(I(`${c.title} ${c.id.replace(/-/g," ")}`)),f=new Set(I(c.subtitle));for(const d of r)if(a.has(d))e+=2.4;else if(f.has(d))e+=.9;else for(const w of c.keywords)if(w.toLowerCase().includes(d)&&d.length>=3){e+=1.2;break}return c.id==="co-emissions-per-capita"&&(i.includes("per capita")||i.includes("per person"))&&(e+=4),c.id==="annual-co2-emissions-per-country"&&(i.includes("total")||i.includes("annual"))&&(e+=3),e}function X(n,r,c){const i=n.trim(),e=i.toLowerCase(),a=I(i),f=r.series.map(t=>({s:t,score:P(i,a,t)})).sort((t,h)=>h.score-t.score);let d=null,w=0;c?(d=r.series.find(t=>t.id===c)||null,w=d?10:0):f.length>0&&f[0].score>=2&&(d=f[0].s,w=f[0].score);const S=f.filter(t=>!d||t.s.id!==d.id).slice(0,3).map(t=>t.s),l=new Map;for(const t of r.entities)t.code&&l.set(t.code.toUpperCase(),t.id);const p=[],u=t=>{t!==void 0&&!p.includes(t)&&p.push(t)};for(const[t,h]of Object.entries(B))new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i").test(e)&&u(l.get(h));for(const t of r.entities){if(t.name.length<4)continue;new RegExp(`\\b${t.name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`,"i").test(e)&&u(t.id)}let $=null;const M=e.match(/\b(1[89]\d{2}|20[0-2]\d)\s*(?:to|-|–|until|through)\s*(1[89]\d{2}|20[0-2]\d)\b/),L=e.match(/\bsince\s+(1[89]\d{2}|20[0-2]\d)\b/),E=e.match(/\b(1[89]\d{2}|20[0-2]\d)\b/);if(M){const t=Number(M[1]),h=Number(M[2]);$=[Math.min(t,h),Math.max(t,h)]}else if(L)$=[Number(L[1]),2025];else if(E){const t=Number(E[1]);$=[t,t]}let v="none",k=10;const q=e.match(/\b(?:top|highest|largest|most)\s+(\d{1,2})\b/),s=e.match(/\b(?:bottom|lowest|smallest|least)\s+(\d{1,2})\b/);q||/\b(?:top|highest|largest|most)\b/.test(e)?(v="rank_top",k=q?Math.min(20,Math.max(3,Number(q[1]))):10):s||/\b(?:bottom|lowest|smallest|least)\b/.test(e)?(v="rank_bottom",k=s?Math.min(20,Math.max(3,Number(s[1]))):10):/\b(?:percent|percentage|%)\s*change\b|\bgrowth\b/.test(e)?v="pct_change":/\bchange\b/.test(e)&&(v="change");let m="line";v==="rank_top"||v==="rank_bottom"||v==="change"||v==="pct_change"?m="bar":$&&$[0]===$[1]&&(m="bar",p.length===0&&(v="rank_top",k=12));const g=[];if(d&&$){const t=Math.max(d.minYear,Math.min(d.maxYear,$[0])),h=Math.max(d.minYear,Math.min(d.maxYear,$[1]));(t!==$[0]||h!==$[1])&&(g.push(`Adjusted years to series coverage (${t}–${h}; catalog covers ${d.minYear}–${d.maxYear}).`),$=[t,h])}return{raw:i,seriesId:d?d.id:null,confidence:w,alternatives:S,placeIds:p,years:$,operation:v,limit:k,chart:m,notes:g}}const D=["Population of France, Germany, and Japan from 1950 to 2023","Top 10 countries by solar electricity share in 2024","Life expectancy in China, India, and USA since 1950","GDP per capita percent change in China, India, USA, Germany from 2000 to 2024","CO2 emissions per capita in USA, China, Germany, India since 1990"],U=document.querySelector("#app");if(!U)throw new Error("Missing #app container");U.innerHTML=`
  <header class="topbar">
    <div class="container topbar-inner">
      <a class="brand" href="/">WeirenGames</a>
      <nav class="nav" aria-label="Main">
        <a href="/">Games</a>
        <a href="/history/">History</a>
        <a class="active" href="./" aria-current="page">Stats</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <p class="eyebrow">Our World in Data (CC BY 4.0)</p>
      <h1>StatsQA</h1>
      <p class="lede">
        Ask a statistics question in plain English. Every number is computed directly from static Our World in Data series. No number is ever invented.
      </p>
    </section>

    <section class="query-card" aria-label="Ask a statistics question">
      <form id="q-form" class="query-row">
        <input id="q-input" type="text" placeholder="e.g. Population of France and Germany from 1950 to 2023" aria-label="Statistics question" />
        <button id="q-submit" type="submit" title="Run query against the Our World in Data catalog">Chart it</button>
      </form>
      <div class="chips" role="group" aria-label="Example questions">
        ${D.map((n,r)=>`<button class="chip${r===0?" selected":""}" type="button" data-q="${n.replace(/"/g,"&quot;")}" title="Run this example question">${n}</button>`).join("")}
      </div>
    </section>

    <section id="result-card" class="result-card" aria-live="polite">
      <p class="loading">Loading catalog...</p>
    </section>

    <section class="catalog-card" aria-label="Available datasets">
      <div class="catalog-head">
        <h2>Loaded catalog (<span id="cat-count">0</span> series)</h2>
        <span id="cat-date" class="muted-sm"></span>
      </div>
      <div id="cat-grid" class="cat-grid"></div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <span>StatsQA</span>
      <span>Static browser-only queries · Every chart cites its Our World in Data source</span>
    </div>
  </footer>
`;const j=new Map;async function J(n){const r=j.get(n);if(r)return r;const c=await fetch(`./data/series/${n}.json`);if(!c.ok)throw new Error(`Failed to load series ${n} (${c.status})`);const i=await c.json();return j.set(n,i),i}function y(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}async function W(n,r,c,i){var E,v,k,q;const e=X(r,n,i);if(!e.seriesId){c.innerHTML=`
      <h2>No dataset for that yet</h2>
      <p class="muted-sm">Closest series in the current catalog (click one to view):</p>
      <div class="alt-row">
        ${e.alternatives.map(s=>`<button class="alt-btn" type="button" data-sid="${s.id}" title="Show ${y(s.title)}">${y(s.title)}</button>`).join("")}
      </div>
    `,c.querySelectorAll(".alt-btn").forEach(s=>{s.addEventListener("click",()=>W(n,r,c,s.dataset.sid))});return}const a=n.series.find(s=>s.id===e.seriesId);c.innerHTML=`<p class="loading">Fetching ${y(a.title)}...</p>`;const f=await J(a.id),d=new Map(n.entities.map(s=>[s.id,s])),w=(E=n.entities.find(s=>s.code==="OWID_WRL"))==null?void 0:E.id;let S=[...e.placeIds];if(S.length===0&&e.chart==="line"){const s=["USA","CHN","IND","DEU","OWID_WRL"];for(const m of s){const g=n.entities.find(t=>t.code===m);g&&S.push(g.id)}e.notes.push("No country specified: showing default comparison (USA, China, India, Germany, World).")}const l=e.years?e.years[0]:Math.max(a.minYear,a.maxYear-40),p=e.years?e.years[1]:a.maxYear;let u="",$="",M=`${a.title}${a.unit?` (${a.unit})`:""}`;if(e.operation==="rank_top"||e.operation==="rank_bottom"){let s=p,m=f.rows.filter(o=>o[1]===s&&o[0]!==w);if(m.length<5){const o=Array.from(new Set(f.rows.map(b=>b[1]))).sort((b,R)=>R-b),x=o.find(b=>b<=p)??o[0];x!==void 0&&x!==s&&(e.notes.push(`Used ${x} (latest year with full country coverage <= ${s}).`),s=x,m=f.rows.filter(b=>b[1]===s&&b[0]!==w))}const h=[...m].sort((o,x)=>e.operation==="rank_top"?x[2]-o[2]:o[2]-x[2]).slice(0,e.limit).map(([o,,x])=>{var b;return{label:((b=d.get(o))==null?void 0:b.name)??`#${o}`,value:x}});M=`${e.operation==="rank_top"?"Top":"Bottom"} ${h.length}: ${a.title} (${s})`,u=_(h,a.unit),$=`Template: ORDER BY value ${e.operation==="rank_top"?"DESC":"ASC"} LIMIT ${e.limit} WHERE year = ${s}`}else if(e.operation==="change"||e.operation==="pct_change"){const s=[];for(const g of S){const t=f.rows.filter(h=>h[0]===g&&h[1]>=l&&h[1]<=p).sort((h,o)=>h[1]-o[1]);if(t.length>=2){const h=t[0],o=t[t.length-1],x=e.operation==="pct_change"?h[2]!==0?(o[2]-h[2])/Math.abs(h[2])*100:0:o[2]-h[2];s.push({label:`${((v=d.get(g))==null?void 0:v.name)??g} (${h[1]}→${o[1]})`,value:x})}}s.sort((g,t)=>t.value-g.value);const m=e.operation==="pct_change"?"%":a.unit;M=`${a.title}: ${e.operation==="pct_change"?"% change":"change"} (${l}–${p})`,u=_(s,m),$=e.operation==="pct_change"?"Formula: ((value_end - value_start) / |value_start|) × 100":"Formula: value_end - value_start"}else if(e.chart==="bar"){const s=[];for(const m of S){const g=f.rows.find(t=>t[0]===m&&t[1]===p);g&&s.push({label:((k=d.get(m))==null?void 0:k.name)??String(m),value:g[2]})}s.sort((m,g)=>g.value-m.value),M=`${a.title} (${p})`,u=_(s,a.unit),$=`Template: SELECT entity, value WHERE year = ${p}`}else{const s=[];for(const m of S){const g=f.rows.filter(t=>t[0]===m&&t[1]>=l&&t[1]<=p).map(t=>({year:t[1],value:t[2]}));g.length>0&&s.push({label:((q=d.get(m))==null?void 0:q.name)??String(m),points:g})}M=`${a.title} (${l}–${p})`,u=H(s,a.unit),$=`Template: SELECT entity, year, value WHERE year BETWEEN ${l} AND ${p}`}const L=JSON.stringify({series:a.id,places:S.map(s=>{var m;return((m=d.get(s))==null?void 0:m.code)??s}),years:[l,p],operation:e.operation,chart:e.chart});c.innerHTML=`
    <div class="result-head">
      <div>
        <h2>${y(M)}</h2>
        ${a.subtitle?`<p class="subtitle">${y(a.subtitle)}</p>`:""}
      </div>
      <span class="unit-pill">${y(a.unit||"value")}</span>
    </div>

    ${e.notes.length?`<p class="notes">${e.notes.map(y).join(" · ")}</p>`:""}

    <div class="chart-wrap">${u}</div>

    <div class="cite-box">
      <div class="cite-main">
        <strong>Showing:</strong> ${y(a.dataset)}
        ${e.alternatives.length?`<span class="alts"> · Other matches: ${e.alternatives.slice(0,2).map(s=>`<button type="button" class="inline-alt" data-sid="${s.id}" title="Switch to ${y(s.title)}">${y(s.title)}</button>`).join(", ")}</span>`:""}
      </div>
      <div class="cite-meta">
        <span><strong>Source:</strong> ${y(a.publisher)}</span> ·
        <span><strong>License:</strong> ${y(a.license)}</span> ·
        <a href="${y(a.url)}" target="_blank" rel="noopener" title="Open dataset on Our World in Data">OWID page</a> ·
        <span>Retrieved ${y(a.retrieved)}</span> ·
        <code>sha256:${a.sha256.slice(0,10)}</code>
      </div>
      <div class="cite-query">
        <span>${y($)}</span> · <code>${y(L)}</code>
      </div>
    </div>
  `,c.querySelectorAll(".inline-alt").forEach(s=>{s.addEventListener("click",()=>W(n,r,c,s.dataset.sid))})}async function Q(){const n=await fetch("./data/catalog.json");if(!n.ok)throw new Error(`Failed to load catalog.json (${n.status})`);const r=await n.json();document.querySelector("#cat-count").textContent=String(r.series.length),document.querySelector("#cat-date").textContent=`Refreshed ${r.retrieved}`;const c=document.querySelector("#cat-grid");c.innerHTML=r.series.map(l=>`
      <button type="button" class="cat-item" data-sid="${l.id}" data-title="${y(l.title)}" title="Chart ${y(l.title)} (${l.minYear}–${l.maxYear})">
        <span class="cat-title">${y(l.title)}</span>
        <span class="cat-meta">${l.minYear}–${l.maxYear} · ${y(l.unit||"value")}</span>
      </button>`).join("");const i=document.querySelector("#q-input"),e=document.querySelector("#q-form"),a=document.querySelector("#result-card"),f=Array.from(document.querySelectorAll(".chip")),w=new URLSearchParams(window.location.search).get("q")||D[0];i.value=w;const S=(l,p)=>{i.value=l,f.forEach(u=>u.classList.toggle("selected",u.dataset.q===l)),W(r,l,a,p).catch(u=>{a.innerHTML=`<p class="error">Error: ${y(String(u))}</p>`})};e.addEventListener("submit",l=>{l.preventDefault(),i.value.trim()&&S(i.value.trim())}),f.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.q||"";p&&S(p)})}),c.querySelectorAll(".cat-item").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.title||"",u=l.dataset.sid||"";S(`${p} in USA, China, India, Germany`,u)})}),S(w)}Q().catch(n=>{console.error(n)});
