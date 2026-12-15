let lang="es",sel="mon";
try{if(localStorage.getItem("rdp-lang")==="en")lang="en"}catch(e){}
const t=k=>L[lang][k]||k;
const PAL=[["#d6a96e","#b65a3c"],["#c9b48a","#6b7048"],["#b65a3c","#5b3a29"],["#e0c9a0","#a87b4f"],["#8d8a5c","#3f4a2e"]];
const ph=(cap,i,cls="")=>`<div class="ph ${cls}" role="img" aria-label="${cap}" style="--c1:${PAL[i%5][0]};--c2:${PAL[i%5][1]}"><small>${t("photo")}</small><span>${cap}</span></div>`;

const nm=v=>typeof v==="string"?v:v[lang];

function cards(){return PLACES.map((p,i)=>`<article class="card">${ph(nm(p.n),i)}<div class="in"><span class="badge${p.ok?" ok":""}">${t(p.ok?"confirmed":"pending")}</span><h3>${nm(p.n)}</h3>${p.d?`<p>${t(p.d)}</p>`:""}</div></article>`).join("")}
function stayHome(){const c=(h,d)=>`<article class="card ph-card"><div class="in"><span class="badge">${t("phTag")}</span><h3>${t(h)}</h3><p>${t(d)}</p></div></article>`;
return `<p class="eyebrow">${t("stayE")}</p><h2>${t("stayHH")}</h2><p class="lead">${t("stayHP")}</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">${c("hotelsH","stayHotels")}${c("dineH","stayDine")}</div><p style="margin:28px 0 0"><a class="btn" href="#hospedaje">${t("stayCta")}</a></p>`}
function stay(){const blk=(h,k,o)=>`<h3>${t(h)}</h3><div class="grid" style="margin-bottom:32px">${[1,2,3].map(i=>`<article class="card ph-card"><div class="in"><span class="badge">${t("phTag")}</span><h3>${t(k)} ${i}</h3><p>${t("phDesc")}</p></div></article>`).join("")}</div>`;
return `<h2>${t("stayH")}</h2><p class="note" style="margin-bottom:28px">${t("stayP")}</p>${blk("hotelsH","hotelPh")}${blk("dineH","dinePh")}`}
function map(){const pts=STOPS.map(s=>s.x+","+s.y).join(" ");
let h=`<line x1="16" y1="165" x2="404" y2="165" stroke="#3a2a20" stroke-dasharray="3 5" opacity=".4"/><text x="18" y="156" font-size="11" fill="#3a2a20" opacity=".6">${t("us")}</text><text x="18" y="180" font-size="11" fill="#3a2a20" opacity=".6">${t("mx")}</text>`;
h+=`<polyline points="${pts}" fill="none" stroke="#6b7048" stroke-width="3" stroke-dasharray="8 6" stroke-linejoin="round" stroke-linecap="round"/>`;
h+=STOPS.map(s=>{const e=s.x>=250;return `<g class="mk${s.m?" m":""}${s.id===sel?" sel":""}" data-id="${s.id}" tabindex="0" role="button" aria-label="${nm(s.n)}"><circle cx="${s.x}" cy="${s.y}" r="22" fill="transparent"/>${s.m?`<circle cx="${s.x}" cy="${s.y}" r="24" fill="#b65a3c" opacity=".2"/>`:""}<circle class="d" cx="${s.x}" cy="${s.y}" r="${s.m?13:8}"/><text x="${s.x+(e?-18:18)}" y="${s.y+5}" text-anchor="${e?"end":"start"}">${nm(s.s)}</text></g>`}).join("");
document.getElementById("map").innerHTML=h}
function panel(){const s=STOPS.find(x=>x.id===sel);
document.getElementById("panel").innerHTML=`${s.m?`<span class="badge f">${t("featured")}</span>`:""}<span class="badge${s.ok?" ok":""}">${t(s.ok?"confirmed":"pending")}</span><h3>${nm(s.n)}</h3><p style="margin:0">${t(s.d)}</p>`;
document.getElementById("stops").innerHTML=STOPS.map(x=>`<li><button data-id="${x.id}" class="${x.m?"m ":""}${x.id===sel?"sel":""}">${STOPS.indexOf(x)+1}. ${nm(x.n)}</button></li>`).join("")}
function pick(id){sel=id;map();panel()}

function setTitle(){let h=location.hash.slice(1);if(!pages.includes(h))h="inicio";document.title=t("pt_"+h)+" · Ruta del Paisano"}
function render(){
document.documentElement.lang=lang;
document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
document.querySelectorAll("[data-aria]").forEach(e=>e.setAttribute("aria-label",t(e.dataset.aria)));
document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
document.querySelectorAll("footer p[data-i18n]").forEach(e=>e.style.whiteSpace="pre-line");
document.getElementById("lsel").value=lang;
document.getElementById("reel").innerHTML=["t1","t2","t3","t4","t5"].map((k,i)=>ph(t(k),i)).join("");
document.getElementById("placesHome").innerHTML=cards();document.getElementById("placesDisc").innerHTML=cards();
document.getElementById("stayHome").innerHTML=stayHome();document.getElementById("why").innerHTML=[1,2,3].map(i=>`<div class="pillar"><h3>${t("w"+i+"H")}</h3><p>${t("w"+i+"P")}</p></div>`).join("");document.getElementById("stayPage").innerHTML=stay();
document.getElementById("churches").innerHTML=CHURCHES.map(c=>`<li>${c}</li>`).join("");
map();panel();setTitle()}
function setLang(l){lang=l;try{localStorage.setItem("rdp-lang",l)}catch(e){}render()}
const pages=["inicio","descubre","hospedaje","mapa","ruta"];
function route(){let h=location.hash.slice(1);if(!pages.includes(h))h="inicio";setTitle();
pages.forEach(p=>document.getElementById(p).classList.toggle("on",p===h));
document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));
document.getElementById("nav").classList.remove("open");document.getElementById("menu").setAttribute("aria-expanded","false");window.scrollTo(0,0)}

document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
document.getElementById("lsel").onchange=e=>setLang(e.target.value);
document.getElementById("menu").onclick=function(){const o=document.getElementById("nav").classList.toggle("open");this.setAttribute("aria-expanded",o)};
document.addEventListener("click",e=>{const m=e.target.closest("[data-id]");if(m)pick(m.dataset.id)});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".mk")){e.preventDefault();pick(e.target.dataset.id)}});
function closeMenu(){document.getElementById("nav").classList.remove("open");document.getElementById("menu").setAttribute("aria-expanded","false")}
document.addEventListener("click",e=>{if(!e.target.closest("#nav,#menu"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
window.addEventListener("hashchange",route);
render();route();
