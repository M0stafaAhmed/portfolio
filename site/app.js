(()=>{
 const root=document.documentElement,theme=document.querySelector(".theme");
 const syncTheme=()=>{const light=root.dataset.theme==="light";if(theme){theme.setAttribute("aria-label","Switch to "+(light?"dark":"light")+" theme");theme.querySelector(".theme-label").textContent=light?"Light":"Dark"}};
 const transitionStyles=new Set(["signal","shutter","prism","gate","fade","none"]);
 const settings=document.querySelector(".site-settings"),selection=document.querySelector("#theme-transition"),motionSetting=document.querySelector("#site-motion"),previewButton=document.querySelector(".settings-preview"),shutter=document.querySelector(".theme-shutter");
 let selectedStyle="signal",pendingTheme=null,themeSwapTimer=0,themeEndTimer=0;
 try{const saved=localStorage.getItem("ma-theme-transition");if(transitionStyles.has(saved))selectedStyle=saved;root.dataset.motion=localStorage.getItem("ma-motion")==="off"?"off":"on"}catch{root.dataset.motion=root.dataset.motion==="off"?"off":"on"}
 const applyTheme=next=>{root.dataset.theme=next;try{localStorage.setItem("atlas-theme",next)}catch{}syncTheme()};
 const commitTheme=()=>{if(pendingTheme){const next=pendingTheme;pendingTheme=null;applyTheme(next)}};
 const stopThemeMotion=()=>{clearTimeout(themeSwapTimer);clearTimeout(themeEndTimer);commitTheme();root.classList.remove("theme-changing");delete root.dataset.themeEffect;delete root.dataset.themeTarget};
 const setStyle=style=>{selectedStyle=transitionStyles.has(style)?style:"signal";try{localStorage.setItem("ma-theme-transition",selectedStyle)}catch{}if(selection)selection.value=selectedStyle};
 const playTheme=style=>{
   stopThemeMotion();
   const next=root.dataset.theme==="light"?"dark":"light";
   if(root.dataset.motion==="off"||style==="none"){applyTheme(next);return}
   pendingTheme=next;root.dataset.themeEffect=transitionStyles.has(style)?style:"signal";root.dataset.themeTarget=next;
   if(shutter)void shutter.offsetWidth;
   root.classList.add("theme-changing");
   const signal=root.dataset.themeEffect==="signal";
   themeSwapTimer=setTimeout(commitTheme,signal?560:410);
   themeEndTimer=setTimeout(stopThemeMotion,signal?1160:850);
 };
 if(theme){theme.hidden=false;syncTheme();theme.addEventListener("click",()=>playTheme(selectedStyle))}
 if(settings){
   settings.hidden=false;selection.value=selectedStyle;motionSetting.checked=root.dataset.motion!=="off";
   selection.addEventListener("change",()=>setStyle(selection.value));
   previewButton.addEventListener("click",()=>{settings.open=false;settings.querySelector("summary").focus();playTheme(selectedStyle)});
   motionSetting.addEventListener("change",()=>{stopThemeMotion();root.dataset.motion=motionSetting.checked?"on":"off";try{localStorage.setItem("ma-motion",root.dataset.motion)}catch{}if(root.dataset.motion==="off")root.classList.remove("route-leaving","page-arrival")});
   document.addEventListener("click",event=>{if(settings.open&&!settings.contains(event.target))settings.open=false});
   document.addEventListener("keydown",event=>{if(event.key==="Escape"&&settings.open){settings.open=false;settings.querySelector("summary").focus()}});
 }
 // Never lose an intended theme change on a navigation or backgrounding during the shutter.
 addEventListener("pagehide",stopThemeMotion);
 document.addEventListener("visibilitychange",()=>{if(document.hidden)stopThemeMotion()});
 let scrollScheduled=false;
 const updateProgress=()=>{scrollScheduled=false;const max=document.documentElement.scrollHeight-innerHeight;root.style.setProperty("--scroll-progress",(max>0?Math.min(1,Math.max(0,scrollY/max)):0).toFixed(4))};
 const scheduleProgress=()=>{if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateProgress)}};
 updateProgress();addEventListener("scroll",scheduleProgress,{passive:true});addEventListener("resize",scheduleProgress,{passive:true});
 // Same-origin cross-document motion, normal links are the no-JS fallback. No intercept for modifier clicks, external links, or in-page anchors.
 let navTimer=0;const reset=()=>{stopThemeMotion();clearTimeout(navTimer);root.classList.remove("route-leaving","page-arrival")};
 addEventListener("pageshow",event=>{if(event.persisted){reset();try{const saved=localStorage.getItem("ma-theme-transition");if(transitionStyles.has(saved))selectedStyle=saved;root.dataset.motion=localStorage.getItem("ma-motion")==="off"?"off":"on";const current=localStorage.getItem("atlas-theme");if(current==="light"||current==="dark")applyTheme(current);if(selection)selection.value=selectedStyle;if(motionSetting)motionSetting.checked=root.dataset.motion!=="off"}catch{}}scheduleProgress()});
 setTimeout(()=>root.classList.remove("page-arrival"),380);
 document.addEventListener("click",event=>{
   const a=event.target.closest("a[href]");if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.hasAttribute("download")||a.target&&a.target!=="_self")return;
   const url=new URL(a.href,location.href);if(url.origin!==location.origin||url.protocol!=="https:"&&url.protocol!=="http:"||url.pathname===location.pathname&&url.search===location.search||!url.pathname.endsWith("/")&&!url.pathname.endsWith("404.html"))return;
   event.preventDefault();stopThemeMotion();clearTimeout(navTimer);if(root.dataset.motion==="off"){location.assign(url.href);return}root.classList.remove("page-arrival");root.classList.add("route-leaving");
   try{sessionStorage.setItem("ma-arrival",url.pathname+url.search)}catch{}
   navTimer=setTimeout(()=>{location.assign(url.href);setTimeout(reset,1800)},160)
 });
 // Animate visible artwork only. Keep the ambient identity moving while the document is visible,
 // and resume the same CSS animation phase when an illustration returns to the viewport.
 const motionTargets=[...document.querySelectorAll(".hero-copy,.identity-visual,.signal-marquee,.project-art,.timeline article,.contact-signal")];
 const syncVisibility=()=>root.classList.toggle("motion-paused",document.hidden);
 syncVisibility();
 document.addEventListener("visibilitychange",syncVisibility);
 addEventListener("pageshow",syncVisibility);
 if("IntersectionObserver" in window){
   const motionObserver=new IntersectionObserver(entries=>{
     for(const entry of entries)entry.target.classList.toggle("motion-near",entry.isIntersecting);
   },{rootMargin:"64px 0px",threshold:0});
   // Start with visible targets marked so first paint does not briefly freeze above-fold motion.
   const nearAtStart=motionTargets.map(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>=-64&&r.top<=innerHeight+64});
   motionTargets.forEach((el,i)=>{el.classList.toggle("motion-near",nearAtStart[i]);motionObserver.observe(el)});
   root.classList.add("motion-managed");
 }
 const reveal=document.querySelectorAll(".band,.project,.discipline-link,.contact-channel,.timeline article,.route-intro");
 if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add("reveal-active");observer.unobserve(entry.target)}},{threshold:.08});reveal.forEach(el=>observer.observe(el))}
 if(matchMedia("(pointer:fine)").matches){
   document.querySelectorAll("[data-tilt]").forEach(el=>{let frame=0;let last;const hero=el.classList.contains("identity-visual");
    const draw=()=>{frame=0;if(!last||root.dataset.motion==="off")return;const r=el.getBoundingClientRect();if(!r.width||!r.height)return;const x=Math.max(0,Math.min(1,(last.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(last.clientY-r.top)/r.height));el.style.setProperty("--px",x*100+"%");el.style.setProperty("--py",y*100+"%");if(hero){el.style.setProperty("--tx",(x-.5)*12+"px");el.style.setProperty("--ty",(y-.5)*10+"px")}};
    el.addEventListener("pointermove",e=>{last=e;if(!frame)frame=requestAnimationFrame(draw)});el.addEventListener("pointerleave",()=>{last=null;cancelAnimationFrame(frame);frame=0;el.style.setProperty("--px","50%");el.style.setProperty("--py","50%");if(hero){el.style.setProperty("--tx","0px");el.style.setProperty("--ty","0px")}})
   })
 }
 const filters=document.querySelector(".filters");
 if(filters){const input=document.querySelector("#project-search"),buttons=[...filters.querySelectorAll("[data-filter]")],cards=[...document.querySelectorAll("#project-grid .project")],result=document.querySelector("#filter-result"),empty=document.querySelector("#empty");let selected="all";
  const apply=()=>{let n=0;const q=input.value.trim().toLowerCase();for(const card of cards){const match=(selected==="all"||card.dataset.domain===selected)&&card.dataset.search.includes(q);card.hidden=!match;if(match)n++}result.textContent=n+" of "+cards.length+" projects";empty.hidden=n!==0;buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===selected)));scheduleProgress()};
  filters.hidden=false;input.addEventListener("input",apply);buttons.forEach(b=>b.addEventListener("click",()=>{selected=b.dataset.filter;apply()}));apply()
 }
 document.querySelectorAll("[data-copy]").forEach(button=>{if(!navigator.clipboard?.writeText)return;button.hidden=false;button.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(button.dataset.copy);button.textContent="Copied";setTimeout(()=>button.textContent="Copy email",1700)}catch{button.textContent="Copy unavailable — select the address"}})})
})();
