/* Cached procedural stellar texture: O(stars) only during initialization;
   each frame composites two bounded bitmaps, with no per-star updates. */
(() => {
  "use strict";
  const host=document.querySelector(".galaxy"),canvas=host?.querySelector(".galaxy-canvas");
  if(!canvas)return;
  const context=canvas.getContext("2d",{alpha:true});if(!context)return;
  const scene=host.querySelector(".galaxy-scene"),button=host.querySelector(".galaxy-motion");
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  const make=(size)=>{const c=document.createElement("canvas");c.width=c.height=size;return c};
  const texture=make(768), dust=make(512), t=texture.getContext("2d"), d=dust.getContext("2d");
  if(!t||!d)return;
  let seed=82123;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const TAU=Math.PI*2,center=384;
  // Three logarithmic arms with a broad, soft nebular field and resolved stars.
  for(let arm=0;arm<3;arm++){
    for(let i=0;i<190;i++){
      const r=20+i*1.83, angle=arm*TAU/3+2.8*Math.log(1+r/60);
      const x=center+Math.cos(angle)*r,y=center+Math.sin(angle)*r,spread=13+0.13*r;
      const glow=t.createRadialGradient(x,y,0,x,y,spread);
      const rgb=arm===0?"151,95,237":arm===1?"80,118,216":"196,105,209";
      glow.addColorStop(0,"rgba("+rgb+",.045)");glow.addColorStop(1,"rgba("+rgb+",0)");
      t.fillStyle=glow;t.fillRect(x-spread,y-spread,2*spread,2*spread);
    }
  }
  for(let i=0;i<2400;i++){
    const arm=i%3, r=22+Math.pow(random(),.7)*326;
    const angle=arm*TAU/3+2.8*Math.log(1+r/60)+(random()-.5)*(.42+r/460);
    const radius=r+(random()-.5)*34;
    const x=center+Math.cos(angle)*radius,y=center+Math.sin(angle)*radius;
    const bright=random(),size=bright>.965?1.85:bright>.7?1.15:.65;
    t.fillStyle=bright>.92?"rgba(251,240,255,.86)":arm===1?"rgba(145,193,255,.53)":arm===2?"rgba(245,159,235,.53)":"rgba(194,163,255,.62)";
    t.beginPath();t.arc(x,y,size,0,TAU);t.fill();
    if(bright>.975){t.fillStyle="rgba(221,191,255,.14)";t.beginPath();t.arc(x,y,size*3,0,TAU);t.fill()}
  }
  for(let i=0;i<290;i++){
    const x=random()*512,y=random()*512,b=random();
    d.fillStyle="rgba(229,216,255,"+(.14+b*.62)+")";d.beginPath();d.arc(x,y,b>.96?1.6:b>.7?.85:.45,0,TAU);d.fill();
  }
  let width=1,height=1,angle=0,last=0,frame=0,visible=false,paused=false,raf=0;
  const draw=()=>{
    context.clearRect(0,0,width,height);
    context.drawImage(dust,0,0,width,height);
    const size=Math.min(width*1.19,height*1.25);
    context.save();context.translate(width*.5,height*.5);context.rotate(-.30);context.scale(1,.71);context.rotate(angle);context.drawImage(texture,-size/2,-size/2,size,size);context.restore();
    // Only a few independently moving bright bodies; labels remain stationary and clickable.
    for(let i=0;i<3;i++){
      const a=angle*(1.2+i*.34)+i*TAU/3,rx=width*(.29+i*.034),ry=height*(.19+i*.025);
      const x=width/2+Math.cos(a)*rx,y=height/2+Math.sin(a)*ry,rad=Math.max(1.5,width*.004);
      const g=context.createRadialGradient(x,y,0,x,y,rad*5);const color=["209,157,255","124,209,255","132,255,203"][i];
      g.addColorStop(0,"rgba("+color+",.9)");g.addColorStop(1,"rgba("+color+",0)");context.fillStyle=g;context.fillRect(x-rad*5,y-rad*5,rad*10,rad*10);
      context.fillStyle="#fff";context.beginPath();context.arc(x,y,rad,0,TAU);context.fill();
    }
    host.dataset.frame=String(++frame);
  };
  const running=()=>visible&&!document.hidden&&!preference.matches&&!paused;
  const tick=(time)=>{
    raf=0;if(!running()){host.dataset.motion="paused";return}
    if(!last)last=time;
    if(time-last>=30){angle=(angle+Math.min(time-last,100)*.00014)%TAU;last=time;draw()}
    raf=requestAnimationFrame(tick);
  };
  const sync=()=>{
    if(running()){host.dataset.motion="running";if(!raf){last=0;raf=requestAnimationFrame(tick)}}
    else{host.dataset.motion="paused";if(raf)cancelAnimationFrame(raf);raf=0;last=0}
    button.hidden=preference.matches;button.setAttribute("aria-label",paused?"Resume galaxy animation":"Pause galaxy animation");
    button.textContent=paused?"Play ▷":"Pause Ⅱ";
  };
  const resize=()=>{
    const box=scene.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,1.5,840/Math.max(box.width,box.height,1));
    width=Math.max(1,Math.round(box.width*ratio));height=Math.max(1,Math.round(box.height*ratio));
    canvas.width=width;canvas.height=height;draw();
  };
  resize();new ResizeObserver(resize).observe(scene);
  if("IntersectionObserver" in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.06}).observe(scene)}else visible=true;
  document.addEventListener("visibilitychange",sync);preference.addEventListener("change",sync);
  button.addEventListener("click",()=>{paused=!paused;sync()});
  sync();
})();
