/* Pricing: pressing a package button prefills the enquiry with the chosen package. Uses the existing contact form, WhatsApp and email buttons. */
(function(){
 const $=s=>document.querySelector(s);
 const MSG={
  Starter:"Hello Landiqoo, I\u2019m interested in the Starter Package starting at \u20B914,999. I\u2019d like to discuss my project requirements.",
  Professional:"Hello Landiqoo, I\u2019m interested in the Professional Package starting at \u20B924,999. I\u2019d like to discuss my project requirements.",
  Premium:"Hello Landiqoo, I\u2019m interested in the Premium Package starting at \u20B939,999. I\u2019d like to discuss my project requirements.",
  Custom:"Hello Landiqoo, I\u2019d like a custom quote for a project that doesn\u2019t fit a standard package. Here\u2019s what I have in mind:"};
 let lastAuto="";
 function select(pkg){const text=MSG[pkg];if(!text)return;
  const m=$("#m");if(m&&(!m.value.trim()||m.value===lastAuto)){m.value=text;lastAuto=text;m.removeAttribute("aria-invalid");const e=$("#em");if(e)e.textContent=""}
  try{
   const wa=$("#waBtn");if(wa&&typeof WA_OK!=="undefined"&&WA_OK)wa.href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);
   const mb=$("#mailBtn");if(mb&&typeof CONTACT_EMAIL!=="undefined")mb.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("Website Project Enquiry: "+(pkg==="Custom"?"Custom quote":pkg+" Package"))+"&body="+encodeURIComponent(text);
  }catch(e){}
  setTimeout(()=>{const n=$("#n");if(n)n.focus({preventScroll:true})},700)}
 document.addEventListener("click",e=>{const a=e.target.closest("[data-pkg]");if(a)select(a.dataset.pkg)});
})();
