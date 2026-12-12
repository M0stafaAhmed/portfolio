/* Motion of the original Atlas orbits: three real linked nodes, not a decorative canvas. */
(()=>{
  "use strict";
  const host=document.querySelector(".galaxy");if(!host)return;
  const scene=host.querySelector(".galaxy-scene"),button=host.querySelector(".galaxy-motion");
  const pref=matchMedia("(prefers-reduced-motion: reduce)"),TAU=Math.PI*2;
  const nodes=[
    {id:"security",rx:237,ry:79,tilt:-19,phase:3.66,speed:.00024},
    {id:"systems",rx:228,ry:111,tilt:29,phase:5.35,speed:.00021},
    {id:"ai",rx:207,ry:123,tilt:-33,phase:1.14,speed:.00027}
  ].map(n=>({...n,el:host.querySelector(".planet-"+n.id),line:host.querySelector('[data-line="'+n.id+'"]')}));
  let visible=false,paused=false,hovered=false,focused=false,raf=0,last=0,elapsed=0,frame=0;
  const point=(n)=>{const a=n.phase+elapsed*n.speed,t=n.tilt*Math.PI/180,x=n.rx*Math.cos(a),y=n.ry*Math.sin(a);return [360+x*Math.cos(t)-y*Math.sin(t),155+x*Math.sin(t)+y*Math.cos(t)]};
  const draw=()=>{
    for(const n of nodes){const [x,y]=point(n);n.el.style.left=(x/720*100)+"%";n.el.style.top=(y/310*100)+"%";n.line.setAttribute("x2",x.toFixed(2));n.line.setAttribute("y2",y.toFixed(2))}
    host.dataset.frame=String(++frame);
  };
  const allowed=()=>visible&&!document.hidden&&!pref.matches&&!paused&&!hovered&&!focused;
  const tick=t=>{raf=0;if(!allowed()){host.dataset.motion="paused";return}if(last)elapsed+=Math.min(50,t-last);last=t;draw();raf=requestAnimationFrame(tick)};
  const sync=()=>{
    if(allowed()){host.dataset.motion="running";if(!raf){last=0;raf=requestAnimationFrame(tick)}}
    else{host.dataset.motion="paused";if(raf)cancelAnimationFrame(raf);raf=0;last=0}
    button.hidden=pref.matches;button.textContent=paused?"▷":"Ⅱ";button.setAttribute("aria-label",paused?"Resume galaxy animation":"Pause galaxy animation");
  };
  // Keep focus and hover stable so moving navigation targets remain usable.
  for(const n of nodes){n.el.addEventListener("pointerenter",()=>{hovered=true;sync()});n.el.addEventListener("pointerleave",()=>{hovered=false;sync()});n.el.addEventListener("focus",()=>{focused=true;sync()});n.el.addEventListener("blur",()=>{focused=false;sync()})}
  button.addEventListener("click",()=>{paused=!paused;sync()});
  document.addEventListener("visibilitychange",sync);pref.addEventListener("change",sync);
  if("IntersectionObserver" in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.06}).observe(scene);else visible=true;
  if(!pref.matches)draw();sync();
})();
