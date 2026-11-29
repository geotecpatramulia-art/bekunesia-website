/* BEKUNESIA GA4: basic consent, production only, no RFQ field values. */
(()=>{"use strict";
const ID="G-EFWGZ01G7Q",KEY="bekunesia.analytics.v1",HOST="bekunesia.com";
const paths=["/","/en/","/zh-cn/","/ko/"],categories=["meat","poultry","freshwater_fish","marine_fish","seafood","offal"];
const banner=document.getElementById("analytics-consent"),settings=document.getElementById("analytics-settings");
let allowed=false,started=false;
if(!banner||!settings||location.protocol!=="https:"||location.hostname!==HOST||!paths.includes(location.pathname))return;
function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function clearCookies(){for(const entry of document.cookie.split(";")){const name=entry.split("=")[0].trim();if(/^_ga(?:_|$)/.test(name)){for(const domain of ["","; domain="+HOST,"; domain=."+HOST])document.cookie=name+"=; Max-Age=0; path=/; SameSite=Lax; Secure"+domain}}}
function start(){if(started)return;started=true;allowed=true;window["ga-disable-"+ID]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
gtag("js",new Date());let ref="";try{if(document.referrer)ref=new URL(document.referrer).origin+"/"}catch(e){}
gtag("config",ID,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:location.origin+location.pathname,page_referrer:ref,cookie_flags:"SameSite=Lax;Secure"});
gtag("event","page_view",{send_to:ID,page_location:location.origin+location.pathname,page_referrer:ref,page_title:document.title});
const tag=document.createElement("script");tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(tag)}
function choose(v){save(v);banner.hidden=true;settings.focus();if(v==="allow"){start()}else{allowed=false;window["ga-disable-"+ID]=true;clearCookies();if(started)location.reload()}}
window.BekunesiaAnalytics={track:function(event,index){if(!allowed||!started||typeof window.gtag!=="function")return;const params={send_to:ID,page_location:location.origin+location.pathname,site_language:document.documentElement.lang};if(event==="product_select"){if(!Number.isInteger(index)||!categories[index])return;params.product_category=categories[index]}else if(event!=="rfq_summary_created")return;window.gtag("event",event,params)}};
settings.hidden=false;settings.addEventListener("click",()=>{banner.hidden=false;document.getElementById("analytics-allow").focus()});document.getElementById("analytics-allow").addEventListener("click",()=>choose("allow"));document.getElementById("analytics-deny").addEventListener("click",()=>choose("deny"));const choice=read();if(choice==="allow")start();else if(choice==="deny"){window["ga-disable-"+ID]=true;clearCookies()}else banner.hidden=false;
})();
