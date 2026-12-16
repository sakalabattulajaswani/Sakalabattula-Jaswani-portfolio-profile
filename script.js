/* ====== EDIT THESE ====== */
const C={
 leetcode:"https://leetcode.com/u/jaswinisakalabattula/",
 github:"sakalabattulajaswani", githubUrl:"https://github.com/sakalabattulajaswani",
 linkedin:"https://www.linkedin.com/in/jaswini-sakalabattula-443922293/",
 resumeView:"https://drive.google.com/file/d/1s0v-wl36wsMRjXq93n4hMTTeOl9jeN9z/view?usp=drive_link",
 resumeDownload:"https://drive.google.com/uc?export=download&id=1s0v-wl36wsMRjXq93n4hMTTeOl9jeN9z",
 stats:{repos:7,leetSolved:152,hours:500}
};
const skills=[["Python","Py","#3776ab"],["Java","Jv","#e76f00"],["SQL","SQL","#00758f"],["HTML","H5","#e34f26"],["CSS","C3","#1572b6"],["JavaScript","JS","#d4b100"],["React.js","Re","#0aa3c2"],["Generative AI","AI","#8b5cf6"],["Agentic AI","Ag","#ec4899"],["LLMs","LL","#10b981"],["Deep Learning","DL","#f43f5e"],["CNN","CN","#6366f1"]];
const tools=[["ServiceNow","SN","#62d84e"],["Flow Designer","FD","#0e9f6e"],["ITSM","IT","#2563eb"],["Git & GitHub","Gh","#24292f"]];
const projects=[
 {t:"Automated Network Request Management",e:"🌐",g:"linear-gradient(135deg,#6d4aff,#00b8a9)",d:"End-to-end self-service catalog portal in ServiceNow for network requests, with Flow Designer workflows for approvals, task assignment and SLA tracking.",s:["ServiceNow","Flow Designer","Client Scripts","UI Policies"],gh:"https://github.com/sakalabattulajaswani/Automated-Network-Request-Management-in-ServiceNow",live:"#",liveLbl:"Deployment / Video"},
 {t:"Food Freshness & Safety Assessment",e:"🍎",g:"linear-gradient(135deg,#ff6b9d,#ff9a3c)",d:"Attention-enhanced CNN classifying food as Fresh or Not Fresh from images, with Class Activation Maps for interpretability plus storage and safety tips.",s:["Python","Deep Learning","CNN","CAM"],gh:"https://github.com/sakalabattulajaswani/Food-Freshness-and-Safety-Assessment-Using-Attention-Enhanced-CNN",live:"#",liveLbl:"Deployment / Video"}
];
const $=s=>document.querySelector(s);
/* links */
document.querySelectorAll(".resumeView").forEach(a=>a.href=C.resumeView);
document.querySelectorAll(".resumeDl").forEach(a=>a.href=C.resumeDownload);
$("#lcLink").href=C.leetcode;$("#liLink").href=C.linkedin;$("#ghLink").href=C.githubUrl;
/* typing */
const roles=["Software Developer","AI / ML Enthusiast","ServiceNow Developer","React.js Learner"];let ri=0,ci=0,del=false;
(function tp(){const w=roles[ri];$("#type").textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(tp,1300)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(tp,del?40:90)})();
/* chips */
const chip=a=>`<div class="chip"><i style="background:${a[2]}">${a[1]}</i>${a[0]}</div>`;
$("#skillChips").innerHTML=skills.map(chip).join("");$("#toolChips").innerHTML=tools.map(chip).join("");
/* projects */
const pc=(p,i)=>`<div class="card reveal" ${i>2?'data-extra hidden':''}><div class="cover" style="background:${p.g}">${p.e}</div><h3>${p.t}</h3><p>${p.d}</p><div class="tags">${p.s.map(x=>`<span>${x}</span>`).join("")}</div><div class="btns"><a class="btn" target="_blank" rel="noopener" href="${p.gh}">GitHub</a><a class="btn fill" target="_blank" rel="noopener" href="${p.live}">${p.liveLbl}</a></div></div>`;
$("#projGrid").innerHTML=projects.map(pc).join("");
if(projects.length>3){$("#more").hidden=false;$("#more").onclick=()=>{const h=document.querySelectorAll("[data-extra]");const open=h[0].hidden;h.forEach(x=>{x.hidden=!open;x.classList.add("show")});$("#more").textContent=open?"View less":"View more"}}
/* stats */
const st=C.stats;$("#stats").innerHTML=[["✅",st.leetSolved,"LeetCode problems solved",""],["⏱️",st.hours,"Hours of coding practice","+"],["📦",st.repos,"GitHub repos",""]].map(x=>`<div class="card"><b data-n="${x[1]}" data-suf="${x[3]}">0</b><span>${x[0]} ${x[2]}</span></div>`).join("");
/* heatmap (illustrative until replaced with real data) */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
$("#heat").innerHTML=Array.from({length:26*7},()=>{const r=rnd();return `<i class="${r>.93?'l4':r>.85?'l3':r>.72?'l2':r>.55?'l1':''}"></i>`}).join("");
$("#heatNote").innerHTML=`Illustrative pattern. See live activity on <a href="${C.githubUrl}" target="_blank" rel="noopener" style="color:var(--p)">GitHub</a>.`;
/* counters + reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("show");
 e.target.querySelectorAll("[data-n]").forEach(n=>{const t=+n.dataset.n;let v=0;const step=Math.max(1,Math.ceil(t/40));const id=setInterval(()=>{v=Math.min(t,v+step);n.textContent=v+(n.dataset.suf||"");if(v>=t)clearInterval(id)},30)});
 io.unobserve(e.target)}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
/* nav */
$("#burger").onclick=()=>$("#menu").classList.toggle("open");
document.querySelectorAll("#menu a").forEach(a=>a.addEventListener("click",()=>$("#menu").classList.remove("open")));
const links=[...document.querySelectorAll("#menu a[href^='#']")].filter(a=>a.hash.length>1);
addEventListener("scroll",()=>{let cur="";document.querySelectorAll("section").forEach(s=>{if(scrollY>=s.offsetTop-120)cur=s.id});links.forEach(a=>a.classList.toggle("on",a.hash==="#"+cur))});
$("#theme").onclick=()=>{const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=dark?"light":"dark"};
/* contact form -> opens email app */
$("#send").onclick=()=>{const n=$("#fn").value.trim(),e=$("#fe").value.trim(),m=$("#fm").value.trim();
 if(!n||!e||!m){$("#sent").textContent="Please fill in name, email and message.";return}
 location.href=`mailto:jaswinisakalabattula@gmail.com?subject=${encodeURIComponent("Portfolio message from "+n)}&body=${encodeURIComponent(m+"\n\nFrom: "+n+" ("+e+")")}`;
 $("#sent").textContent="Opening your email app…"};
