
/* Local-only domestic procurement enhancement. No network or storage writes. */
(()=>{"use strict";
const $=id=>document.getElementById(id), form=$("form"), data=$("domestic-data");
if(!form||!data)return;
const d=JSON.parse(data.textContent), list=$("domestic-items"), output=$("output"), summary=$("summary"), print=$("domestic-print"), total=$("domestic-total"), add=$("domestic-add");
let draft="";
const fields=()=>[...list.querySelectorAll(".domestic-item")];
function invalidate(){draft="";summary.textContent="";output.classList.add("hidden");print.textContent="";}
function calculate(){const all=[Number($("volume").value)||0,...fields().map(r=>Number(r.querySelector(".domestic-qty").value)||0)];return all.reduce((a,b)=>a+(Number.isFinite(b)&&b>0?b:0),0);}
function update(){total.textContent=calculate().toLocaleString(document.documentElement.lang,{maximumFractionDigits:3});add.disabled=fields().length>=19;fields().forEach((r,i)=>r.querySelector("legend").textContent=d.item+" "+(i+2));}
function field(label,input){const l=document.createElement("label");l.append(document.createTextNode(label),input);return l;}
function addRow(category){if(fields().length>=19)return;const row=document.createElement("fieldset");row.className="domestic-item";const legend=document.createElement("legend");row.append(legend);
const select=document.createElement("select");select.className="domestic-product";select.required=true;d.names.forEach((n,i)=>select.add(new Option(n,String(i))));if(category!==undefined)select.value=String(category);
const qty=document.createElement("input");qty.type="number";qty.min="0.001";qty.max="100000000";qty.step="0.001";qty.required=true;qty.className="domestic-qty";
const spec=document.createElement("textarea");spec.rows=2;spec.maxLength=300;spec.className="domestic-spec";
const remove=document.createElement("button");remove.type="button";remove.className="btn secondary";remove.textContent=d.remove;remove.onclick=()=>{row.remove();invalidate();update();add.focus();};
row.append(field(d.labels[2],select),field(d.labels[3],qty),field(d.spec,spec),remove);list.append(row);invalidate();update();select.focus();return row;}
add.onclick=()=>addRow();
form.addEventListener("input",()=>{invalidate();update();});
form.addEventListener("change",()=>{invalidate();update();});
document.addEventListener("click",e=>{const b=e.target.closest("#grid .product button");if(!b)return;const i=d.names.indexOf(b.closest(".product").querySelector("h3").textContent);if(i<0)return;
// Preserve existing filled first item; catalogue actions add further items.
if($("volume").value){e.stopImmediatePropagation();if(fields().length>=19){add.focus();return;}addRow(i);location.hash="rfq";window.BekunesiaAnalytics?.track("product_select",i);}
else{invalidate();update();}
},true);
form.onsubmit=e=>{e.preventDefault();if(!form.reportValidity())return;const firstQty=Number($("volume").value);if(!$("company").value.trim()||!$("destination").value.trim()||!Number.isFinite(firstQty)||firstQty<=0){$("domestic-status").textContent=d.bad;return;}
const items=[[d.names[Number($("product").value)],$("volume").value,$("domestic-first-spec").value],...fields().map(r=>[d.names[Number(r.querySelector(".domestic-product").value)],r.querySelector(".domestic-qty").value,r.querySelector(".domestic-spec").value])];
if(items.some(r=>!r[0]||!Number.isFinite(Number(r[1]))||Number(r[1])<=0)){$("domestic-status").textContent=d.bad;return;}
const val=id=>{const el=$(id);return el.selectedOptions?.[0]?.textContent||el.value||"—";};
draft=["BEKUNESIA — RFQ",d.draft,"",d.labels[0]+": "+$("company").value.trim(),d.labels[1]+": "+$("person").value.trim(),d.labels[4]+": "+$("destination").value.trim(),d.labels[6]+": "+($("phone").value||"—"),d.industry+": "+val("domestic-industry"),d.freq+": "+val("domestic-frequency"),d.months+": "+val("domestic-months"),d.top+": "+val("domestic-top"),"",...items.map((r,i)=>(i+1)+". "+r[0]+" | "+r[1]+" kg | "+(r[2]||"—")),d.total+": "+calculate().toLocaleString(document.documentElement.lang,{maximumFractionDigits:3}),d.labels[5]+": "+($("notes").value||"—")].join("\n");
summary.textContent=draft;print.textContent=draft;output.classList.remove("hidden");$("domestic-status").textContent="";window.BekunesiaAnalytics?.track("rfq_summary_created");};
$("copy").onclick=async()=>{if(!draft)return;try{await navigator.clipboard.writeText(draft);}catch{const r=document.createRange();r.selectNodeContents(summary);window.getSelection().removeAllRanges();window.getSelection().addRange(r);}};
$("download").onclick=()=>{if(!draft)return;const url=URL.createObjectURL(new Blob([draft],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="BEKUNESIA-RFQ.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$("domestic-pdf").onclick=()=>{if(!draft)return;document.body.classList.add("domestic-printing");try{window.print();}finally{document.body.classList.remove("domestic-printing");}};
$("domestic-extra").hidden=false;update();
})();
