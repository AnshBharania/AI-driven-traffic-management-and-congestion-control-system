const $ = (id) => document.getElementById(id);
const segments = [
  {name:"Ring Road — North",vehicles:426,speed:18,density:62,occupancy:81,status:"HEAVY",note:"Review queue and approach balance"},
  {name:"Central Avenue",vehicles:318,speed:26,density:44,occupancy:67,status:"MODERATE",note:"Monitor occupancy trend"},
  {name:"Sector Connector",vehicles:287,speed:39,density:22,occupancy:35,status:"FREE FLOW",note:"Maintain baseline timing"},
  {name:"Inner Ring — East",vehicles:253,speed:23,density:39,occupancy:63,status:"MODERATE",note:"Evaluate parallel corridor"}
];
const titles = {
 overview:["Traffic Command Centre","OVERVIEW"], network:["Traffic Network Monitor","TRAFFIC NETWORK"],
 analytics:["Congestion Analytics","CONGESTION ANALYTICS"], signals:["Adaptive Signal Advisory","SIGNAL ADVISORY"],
 vehicles:["Vehicle Classification Insights","VEHICLE INSIGHTS"], surveillance:["CCTV Surveillance Monitor","SURVEILLANCE"], sources:["Multimodal Data Sources","DATA SOURCES"],
 alerts:["Alerts & Incidents","ALERTS"], about:["Project Overview","PROJECT OVERVIEW"]
};
function statusClass(s){return s==="HEAVY"?"heavy":s==="MODERATE"?"moderate":"free"}
function renderRows(target, detailed=false){
 const el=$(target); if(!el)return;
 el.innerHTML=segments.map(s=>`<tr><td>${s.name}</td><td>${s.vehicles}</td><td>${s.speed} km/h</td>${detailed?`<td>${s.occupancy}%</td>`:`<td>${s.density} veh/km/lane</td>`}<td><span class="condition ${statusClass(s.status)}">${s.status}</span></td>${detailed?`<td>${s.note}</td>`:""}</tr>`).join("");
}
renderRows("segmentRows");renderRows("networkRows",true);
function updateClock(){
 const now=new Date();$("clock").textContent=now.toLocaleTimeString("en-IN",{hour12:false});
 $("dateLabel").textContent=now.toLocaleDateString("en-IN",{weekday:"short",day:"2-digit",month:"short",year:"numeric"}).toUpperCase();
}updateClock();setInterval(updateClock,1000);
function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));
 $("pageTitle").textContent=titles[name][0];$("crumbName").textContent=titles[name][1];
 $("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
$("openNav").addEventListener("click",()=>$("sidebar").classList.add("open"));
$("closeNav").addEventListener("click",()=>$("sidebar").classList.remove("open"));
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
$("refreshBtn").addEventListener("click",()=>{
 const vehicles=1120+Math.floor(Math.random()*320),speed=(23+Math.random()*11).toFixed(1),occupancy=56+Math.floor(Math.random()*23),score=35+Math.floor(Math.random()*55);
 $("kpiVehicles").textContent=vehicles.toLocaleString("en-IN");$("kpiSpeed").textContent=speed;$("kpiOccupancy").textContent=occupancy;
 $("kpiBottlenecks").textContent=String(Math.max(1,Math.round((score-20)/22))).padStart(2,"0");
 $("mainScore").textContent=score;
 const color=score>=85?"var(--red)":score>=30?"var(--amber)":"var(--green)";
 $("mainGauge").style.background=`conic-gradient(${color} 0 ${score}%,#1a2b3e ${score}% 100%)`;
 $("mainStatus").textContent=score>=85?"SEVERE GRIDLOCK":score>=30?"MODERATE–HEAVY":"FREE FLOW";
 $("mainSeverity").textContent=score>=85?"Critical congestion risk":score>=30?"Elevated traffic load":"Traffic moving normally";
 toast("Simulation metrics refreshed");
});
$("approveBtn").addEventListener("click",()=>{$("reviewMessage").textContent="✓ Recommendation marked as reviewed — no signal command was sent";$("reviewMessage").classList.add("reviewed");toast("Review status updated")});
$("resetSignal").addEventListener("click",()=>{$("reviewMessage").textContent="Pending operator review";$("reviewMessage").classList.remove("reviewed");toast("Review status reset")});
