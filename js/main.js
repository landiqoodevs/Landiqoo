const DRISHA_URL="",BAGG_URL="",SANJ_URL="",STUDIO_KAJU_URL="",COMPACT_MEDIA_URL="";
const STUDIO_KAJU_IMG="",COMPACT_MEDIA_IMG=""; // optional card images (an https image link). The dashboard can fetch these for you: see README // paste the live Drisha website link here to show a "Visit live site" button
/* ============ CONTACT SETTINGS: edit this block only ============
   1) WHATSAPP_NUMBER: digits only, with country code and no "+" or spaces. India example: 919876543210
      Until you replace "WHATSAPP_NUMBER_HERE", all WhatsApp buttons stay hidden from visitors.
   2) WEB3FORMS_KEY: your free access key from web3forms.com (it is safe to be public). Until it is set, the form
      tells visitors that it is not connected yet and points them to email/WhatsApp instead. */
const WHATSAPP_NUMBER="919521284037";
const WEB3FORMS_KEY="";
const CONTACT_EMAIL="landiqoofounders@gmail.com";
const WHATSAPP_MESSAGE="Hi Landiqoo! I’m interested in getting a website for my business. I’d like to discuss my project.";
const EMAIL_SUBJECT="Website Project Enquiry";
const EMAIL_BODY="Hi Landiqoo,\n\nI’d like to enquire about a website project.\n\nMy business or idea:\nWhat I need (landing page, portfolio, redesign, etc.):\nBudget (if known):\nTimeline:\n\nThanks,";
/* ================================================================ */
const WA_OK=/^\d{8,15}$/.test(WHATSAPP_NUMBER);
const WA_URL=WA_OK?"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(WHATSAPP_MESSAGE):"";
const MAIL_URL="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(EMAIL_SUBJECT)+"&body="+encodeURIComponent(EMAIL_BODY);
const $=s=>document.querySelector(s);
const P=[
{key:"drisha",n:"Drisha Beauty Parlor",c:"Beauty parlor and academy",t:"Client project",url:DRISHA_URL,note:"A live client project for Drisha Beauty Parlor & Academy in Lanka, Assam.",d:"A booking-focused website for a local beauty parlor: full price list, one-tap WhatsApp booking, Instagram, Google Map, and customer reviews that go live after the owner approves them.",b:["Price list with WhatsApp booking on every service","Customer reviews with owner approval","Instagram section and Google Map"],v:()=>`<div class="in" style="background:#FBF7EE;color:#2E3B2E;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;padding-bottom:18px"><div style="display:grid;gap:8px;position:relative"><img src="assets/drisha-logo.jpg" alt="" style="width:150px;border-radius:8px"><div class="big" style="font:700 1.2rem/1.1 Georgia,serif">Look Beautiful.<br>Feel Confident.</div><span class="bt" style="background:#117A43;color:#fff">Book on WhatsApp</span></div><div style="width:34%;max-width:130px;align-self:stretch;margin-top:6px;border-radius:999px 999px 14px 14px;overflow:hidden"><img src="assets/drisha-towel.jpg" alt="" style="width:100%;height:100%;object-fit:cover"></div></div>`},
{key:"studio-kaju",n:"Studio Kaju",c:"Website project",t:"Project",url:STUDIO_KAJU_URL,img:STUDIO_KAJU_IMG,note:"Project details are being added.",d:"A website designed and built by Landiqoo. Full project details will be added here.",b:["Designed and built by Landiqoo","More details coming soon"]},
{key:"compact-media",n:"Compact Media",c:"Website project",t:"Project",url:COMPACT_MEDIA_URL,img:COMPACT_MEDIA_IMG,note:"Project details are being added.",d:"A website designed and built by Landiqoo. Full project details will be added here.",b:["Designed and built by Landiqoo","More details coming soon"]},
{key:"baggistrie",n:"BaGGistrie",c:"E-commerce redesign",t:"Concept",url:BAGG_URL,note:"Independent redesign concept. Not affiliated with or endorsed by BaGGistrie. Product names and prices were taken from baggistrie.com in October 2026, and nothing can be purchased.",d:"A calmer, more editorial shopping experience for a handbag store: collections, search and sorting, a product view, a working bag, and a clearly labelled demo checkout.",b:["Search, sorting and collection filters","Bag with live subtotal and a demo checkout","Mobile-first layout"],v:()=>`<div class="in" style="background:#FAF8F4;color:#211F1C;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;padding-bottom:18px"><div style="display:grid;gap:8px;position:relative"><b style="font:700 1.25rem Georgia,serif">BaGGistrie</b><div class="big" style="font:600 1.2rem/1.1 Georgia,serif">Find the bag that<br>carries your day.</div><span class="bt" style="background:#211F1C;color:#FAF8F4">Shop the collection</span></div><div style="width:38%;max-width:140px;align-self:stretch;margin-top:6px;overflow:hidden"><img src="assets/bag-concept.svg" alt="" style="width:100%;height:100%;object-fit:cover"></div></div>`},
{key:"sanjana",n:"Sanjana: Creator Portfolio",c:"Beauty and lifestyle creator",t:"Concept",url:SANJ_URL,note:"Unofficial concept. Not commissioned by or affiliated with the creator. All imagery is illustrated sample content.",d:"A personal-brand portfolio for a beauty and lifestyle creator: an editorial hero, a filterable gallery of sample entries, a collaboration section, and an enquiry form.",b:["Filterable gallery with a keyboard-friendly viewer","Clear collaboration and contact journey","All content editable from one file"],v:()=>`<div class="in" style="background:#FAF7F2;color:#642D3D;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;padding-bottom:18px"><div style="display:grid;gap:8px;position:relative"><span style="font-size:.62rem;font-weight:700;letter-spacing:.16em">BEAUTY · FINDS · STYLE</span><div class="big" style="font:italic 600 1.35rem/1.05 Georgia,serif">A Little Beauty,<br>A Lot of Personality.</div><span class="bt" style="background:#642D3D;color:#FAF7F2">Explore my world</span></div><div style="width:34%;max-width:130px;align-self:stretch;margin-top:6px;border-radius:999px 999px 10px 10px;overflow:hidden"><img src="assets/sanjana-hero.svg" alt="" style="width:100%;height:100%;object-fit:cover"></div></div>`}
];
const S=[["Business Landing Pages","Modern landing pages that communicate your value, showcase your offerings, and encourage inquiries.","M3 5h18v14H3zM3 9h18"],["Personal Websites and Portfolios","Professional sites for freelancers, developers, designers, and creators to show their skills and work.","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"],["Website Design and Development","Responsive websites designed around your brand, audience, and goals.","M8 8l-5 4 5 4M16 8l5 4-5 4"],["Website Redesign","Update an outdated site with better presentation, structure, usability, and responsive behavior.","M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"],["Conversion-Focused Design","Clear messaging, intuitive layouts, and purposeful calls to action that make the next step easy.","M4 12h12M12 6l6 6-6 6"],["Mobile Optimization","Experiences designed to look and work well on phones, tablets, and desktops.","M7 3h10v18H7zM11 18h2"]];
$("#sv").innerHTML=S.map(s=>`<article><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s[2]}"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join("");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const okUrl=u=>/^https?:\/\//i.test(u||"");
const gv=p=>{const base=p.v?p.v():`<div class="in" style="background:linear-gradient(160deg,#0B1020,#1c2547);color:#fff"><div class="nb"><b>${esc(p.n)}</b><span>${esc(p.t||"Project")}</span></div><div class="big" style="font-size:1.7rem">${esc(p.n)}</div><span class="bt" style="background:linear-gradient(120deg,#4F7CFF,#8B5CF6);color:#fff">Website project</span></div>`;
 return /^https:\/\//i.test(p.img||"")?base+`<img src="${esc(p.img)}" alt="Screenshot of ${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top">`:base};
const vis=p=>gv(p);
let WORK=P;const dg=$("#dg");
function renderWork(list){WORK=list;const g=$("#pg");g.dataset.n=list.length;
 g.innerHTML=list.map((p,i)=>`<button class="pc" data-i="${i}" aria-label="View project: ${esc(p.n)}"><div class="pv">${vis(p)}</div><h3>${esc(p.n)}<span class="tag">${esc(p.t||"Concept")} · ${esc(p.c)}</span></h3><p>${esc(p.d)}</p><span class="more">View project</span></button>`).join("");
 g.querySelectorAll(".pc").forEach(b=>b.onclick=()=>{const p=WORK[b.dataset.i];$("#dv").innerHTML=`<div class="pv">${vis(p)}</div>`;$("#dt").textContent=p.n;$("#dc").textContent=(p.t||"Concept")+" · "+p.c;$("#dd").textContent=p.d;$("#dn").textContent=p.note||"Concept project. Brand names and content are fictional and made for Landiqoo’s portfolio.";const lv=$("#dlive");lv.hidden=!okUrl(p.url);if(okUrl(p.url))lv.href=p.url;$("#dl").innerHTML=(p.b||[]).map(x=>`<li>${esc(x)}</li>`).join("");dg.showModal()})}
renderWork(P);
/* Connectivity: the portfolio comes from (1) the dashboard's Appwrite "portfolio" collection if js/config.js is filled in, else (2) a portfolio.json file exported from the dashboard, else (3) the built-in list below. Any failure falls through to the next. */
(async function loadPortfolio(){
 const mapItems=items=>{items=(items||[]).filter(x=>x&&x.title);if(!items.length)return null;items.sort((a,b)=>(a.order||0)-(b.order||0));
  return items.map(x=>{const base=P.find(p=>p.key&&p.key===x.key)||{};return{...base,key:x.key,n:x.title,c:x.category||base.c||"Website project",t:x.tag||base.t||"Project",d:x.description||base.d||"",note:x.note||base.note,url:x.liveUrl||"",b:Array.isArray(x.bullets)&&x.bullets.length?x.bullets:(base.b||[]),img:x.imageUrl||base.img||"",v:base.v}})};
 const tryAppwrite=async()=>{if(typeof LQ==="undefined"||!LQ.endpoint||!LQ.projectId||!LQ.databaseId||!LQ.portfolioCollectionId)return null;
  const q=encodeURIComponent(JSON.stringify({method:"limit",values:[50]}));
  const r=await fetch(`${LQ.endpoint}/databases/${LQ.databaseId}/collections/${LQ.portfolioCollectionId}/documents?queries[]=${q}`,{headers:{"X-Appwrite-Project":LQ.projectId}});
  if(!r.ok)throw new Error("HTTP "+r.status);const j=await r.json();
  return mapItems((j.documents||[]).map(d=>{try{return JSON.parse(d.data)}catch(e){return null}}))};
 const tryFile=async()=>{const r=await fetch("portfolio.json",{cache:"no-cache"});if(!r.ok)return null;const j=await r.json();return mapItems(Array.isArray(j)?j:j.projects)};
 for(const [name,fn] of [["database",tryAppwrite],["portfolio.json",tryFile]]){
  try{const list=await fn();if(list){renderWork(list);return}}catch(e){console.info("Landiqoo: portfolio source '"+name+"' not used ("+e.message+")")}}
})();
["#dx","#dz","#da"].forEach(s=>$(s).onclick=()=>dg.close());
dg.onclick=e=>{if(e.target===dg)dg.close()};
const bg=$("#bg"),lk=$("#lk");
bg.onclick=()=>{const o=lk.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
lk.querySelectorAll("a").forEach(a=>a.onclick=()=>{lk.classList.remove("open");bg.setAttribute("aria-expanded","false")});
document.querySelectorAll("[data-type]").forEach(a=>a.addEventListener("click",()=>{$("#t").value=a.dataset.type}));
$("#yr").textContent=new Date().getFullYear();
const rules=[["#n","#en",v=>v.trim()?"":"Enter your name."],["#e","#ee",v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?"":"Enter a valid email, like name@example.com."],["#t","#et",v=>v?"":"Choose a project type."],["#m","#em",v=>v.trim().length>=10?"":"Write at least 10 characters about your project."]];

const $$=s=>[...document.querySelectorAll(s)];
/* ---- contact wiring ---- */
function contactLinks(p){p.append(" Please ",Object.assign(document.createElement("a"),{href:MAIL_URL,textContent:"email "+CONTACT_EMAIL}));if(WA_OK){p.append(" or ",Object.assign(document.createElement("a"),{href:WA_URL,target:"_blank",rel:"noopener noreferrer",textContent:"message us on WhatsApp"}))}p.append(" instead.")}
function noKey(st){st.replaceChildren("The project form isn’t connected yet, so your message was not sent.");contactLinks(st)}
function fail(st,m){st.replaceChildren(m);contactLinks(st)}
$("#mailBtn").href=MAIL_URL;$$(".mailLnk,#mailLnk").forEach(a=>a.href=MAIL_URL);
if(WA_OK){const b=$("#waBtn");b.href=WA_URL;b.hidden=false;const f=$("#waFootLnk");f.href=WA_URL;$("#waFoot").hidden=false}
else console.info("Landiqoo: WhatsApp buttons are hidden because WHATSAPP_NUMBER is not set in js/main.js.");
$("#nt").textContent=WEB3FORMS_KEY?"We’ll use your details only to reply to your enquiry.":(WA_OK?"Sending opens WhatsApp with your details ready. Press Send there to deliver them.":"The form isn’t connected yet. For now, please use email above.");
const SEND_LABEL=(!WEB3FORMS_KEY&&WA_OK)?"Send via WhatsApp":"Send message";$("#sb").textContent=SEND_LABEL;
$("#nt").hidden=false;
let sending=false;
$("#f").onsubmit=async ev=>{ev.preventDefault();let ok=true,first=null;
rules.forEach(([i,e,fn])=>{const el=$(i),m=fn(el.value);$(e).textContent=m;el.setAttribute("aria-invalid",!!m);if(m){ok=false;first=first||el}});
if(!ok){first.focus();return}
const st=$("#st"),sb=$("#sb");
if(sending)return;
st.hidden=false;
if(!WEB3FORMS_KEY){
 if(!WA_OK){noKey(st);return}
 const msg="New website enquiry from the Landiqoo site\n\nName: "+$("#n").value.trim()+"\nEmail: "+$("#e").value.trim()+"\nProject type: "+$("#t").value+"\n\nMessage:\n"+$("#m").value.trim();
 const url="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg);
 window.open(url,"_blank","noopener");
 st.replaceChildren("WhatsApp is opening with your details ready. Please press Send in WhatsApp to deliver your enquiry. ",Object.assign(document.createElement("a"),{href:url,target:"_blank",rel:"noopener noreferrer",textContent:"Open WhatsApp again"}));return}
sending=true;sb.disabled=true;sb.textContent="Sending…";st.textContent="Sending your message…";
const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),15000);
try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:"New Landiqoo inquiry: "+$("#t").value,from_name:"Landiqoo website",name:$("#n").value.trim(),email:$("#e").value.trim(),project_type:$("#t").value,message:$("#m").value.trim(),botcheck:$("#bc").checked})});
const d=await r.json();if(!r.ok||!d.success)throw 0;
st.textContent="Thanks, your message was sent. We’ll reply by email.";$("#f").reset();$$("#f [aria-invalid]").forEach(x=>x.removeAttribute("aria-invalid"))}
catch(e){fail(st,e&&e.name==="AbortError"?"The request took too long, so your message may not have been sent.":"Something went wrong, so your message was not sent.")}
finally{clearTimeout(to);sending=false;sb.disabled=false;sb.textContent=SEND_LABEL}};

/* ---- Morning / night theme ----
   Automatic: 06:00 to 17:59 = light (morning/day), 18:00 to 05:59 = dark (night), by the visitor's own clock.
   The button cycles Auto > Light > Dark > Auto, and remembers the choice on this device. */
(function(){
 const MORNING_HOUR=6,NIGHT_HOUR=18; // change these to move the switch times
 const root=document.documentElement,btn=document.getElementById("themeBtn"),meta=document.querySelector('meta[name="theme-color"]');
 const get=()=>{try{const m=localStorage.getItem("lq-theme");return m==="light"||m==="dark"?m:"auto"}catch(e){return"auto"}};
 const set=m=>{try{m==="auto"?localStorage.removeItem("lq-theme"):localStorage.setItem("lq-theme",m)}catch(e){}};
 const byClock=()=>{const h=new Date().getHours();return h>=MORNING_HOUR&&h<NIGHT_HOUR?"light":"dark"};
 const next={auto:"light",light:"dark",dark:"auto"},word={auto:"automatic",light:"light",dark:"dark"};
 function apply(animate){const m=get(),t=m==="auto"?byClock():m;
  if(animate){root.classList.add("theme-anim");setTimeout(()=>root.classList.remove("theme-anim"),700)}
  root.setAttribute("data-theme",t);root.setAttribute("data-theme-mode",m);if(meta)meta.setAttribute("content",t==="dark"?"#0A0F20":"#F7F8FC");
  if(btn){const lbl=`Theme: ${word[m]}${m==="auto"?" ("+(t==="dark"?"night":"morning")+" now)":""}. Switch to ${word[next[m]]}.`;btn.setAttribute("aria-label",lbl);btn.title=lbl}}
 if(btn)btn.addEventListener("click",()=>{set(next[get()]);apply(true)});
 apply(false);
 setInterval(()=>{if(get()==="auto"&&root.getAttribute("data-theme")!==byClock())apply(true)},30000);
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&get()==="auto")apply(true)});
})();
