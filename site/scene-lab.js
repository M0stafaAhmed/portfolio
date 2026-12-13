/* Reference-driven spatial scene. One perspective camera, independent of CSS aspect ratio.
   No legacy ellipse coordinates or existing galaxy controller. Scene always starts animated;
   only a temporary local pause, no system or stored setting changes. */
import * as T from 'three';

const stage=document.querySelector('.stage'),status=document.querySelector('[data-scene-status]'),live=document.querySelector('[data-live]'),pause=stage.querySelector('.motion'),mark=stage.querySelector('.core-name');
const mission=stage.closest('.mission'),sky=mission.querySelector('.sky'),connectorLayer=stage.querySelector('.node-connectors');
let renderer,frame=0,paused=false,last=0,elapsed=0,raf=0,visible=true;
const TAU=Math.PI*2,scene=new T.Scene(),earthScene=new T.Scene(),flatCamera=new T.Camera(),camera=new T.PerspectiveCamera(29,1,.1,100);
const center=new T.Vector3(),loader=new T.TextureLoader(),colors=['#c084ff','#58cfff','#54f1c5'];
const config=[{id:'security',r:4.38,tilt:73,roll:-7,phase:3.10,speed:.29},{id:'systems',r:4.66,tilt:76,roll:12,phase:6.00,speed:.24},{id:'ai',r:4.17,tilt:68,roll:-14,phase:5.80,speed:.34}];
const toRad=x=>x*Math.PI/180;
for(const n of config){n.rotation=new T.Euler(toRad(n.tilt),0,toRad(n.roll),'ZYX');n.label=stage.querySelector('[data-node="'+n.id+'"]');n.readout=stage.querySelector('[data-readout="'+n.id+'"]');n.marker=stage.querySelector('[data-marker="'+n.id+'"]');n.connector=stage.querySelector('[data-connector="'+n.id+'"]');n.signal=stage.querySelector('[data-signal="'+n.id+'"]')}
const orbit=(n,a)=>new T.Vector3(n.r*Math.cos(a),n.r*Math.sin(a),0).applyEuler(n.rotation);
function radialTexture(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.13,'rgba(255,255,255,.55)');g.addColorStop(.34,'rgba(255,255,255,.18)');g.addColorStop(.67,'rgba(255,255,255,.035)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
const glowTex=radialTexture();
function glow(color,size){const s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.82}));s.scale.set(size,size,1);return s}
function curveFor(n){return new class extends T.Curve{getPoint(t){return orbit(n,t*TAU)}}()}
const tubeVertex='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
const tubeFragment='varying vec2 vUv;uniform vec3 tint;uniform float phase;uniform float alpha;void main(){float d=abs(fract(vUv.x-phase+.5)-.5);float pulse=exp(-d*37.0);float peak=exp(-d*160.0);vec3 c=tint*(1.3+3.4*pulse)+vec3(1.)*peak*2.0;gl_FragColor=vec4(c,alpha*(.75+.25*pulse));}';
const coreVertex='varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;void main(){vUv=uv;vec4 p=modelViewMatrix*vec4(position,1.0);vNormal=normalize(normalMatrix*normal);vView=normalize(-p.xyz);gl_Position=projectionMatrix*p;}';
const coreFragment="varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;uniform sampler2D dayMap;uniform sampler2D nightMap;uniform float clock;\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nvoid main(){\n vec3 n=normalize(vNormal);float facing=max(dot(n,normalize(vView)),0.);\n vec3 land=texture2D(dayMap,vUv).rgb;vec3 night=texture2D(nightMap,vUv).rgb;\n float light=max(night.r,max(night.g,night.b));\n vec2 p=vUv*vec2(340.,170.);vec2 cell=floor(p);vec2 f=fract(p)-.5;\n float dotp=(1.-smoothstep(.06,.19,length(f)))*step(.86,hash(cell));\n float wave=.82+.18*sin(clock*.55+hash(cell)*6.283);\n float relief=dot(land,vec3(.24,.62,.14));\n vec3 c=vec3(.0014,.0011,.005)+land*vec3(.009,.005,.018);\n c+=vec3(.28,.12,.65)*pow(light,.92)*.18;\n c+=vec3(.38,.22,.72)*dotp*wave*(.22+.25*relief);\n float rim=pow(1.-facing,7.5);\n c+=vec3(.34,.08,.9)*rim*.85+vec3(.9,.65,1.)*pow(1.-facing,19.)*2.8;\n gl_FragColor=vec4(c,1.);\n #include <colorspace_fragment>\n}";
const earthVertex='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const earthFragment='varying vec2 vUv;uniform sampler2D dayMap;uniform sampler2D nightMap;uniform float aspect;void main(){float X=(vUv.x-.5)*aspect;float R=7.4;float CY=-R+.245;vec2 p=vec2(X,vUv.y-CY);float d=length(p);float r=d-R;float rim=exp(-abs(r)*360.);float halo=exp(-abs(r)*105.);float sx=.47;float sy=CY+sqrt(R*R-sx*sx);float flare=length(vec2((X-sx)*1.8,(vUv.y-sy)*5.));float f=exp(-flare*28.);vec3 dawn=vec3(1.,.57,.29)*f*.48+vec3(1.,.92,.84)*exp(-flare*115.)*1.8;vec3 edge=vec3(.075,.33,1.)*rim*.85+vec3(.018,.10,.37)*halo*.18;if(r>0.){gl_FragColor=vec4(edge+dawn,clamp(rim*.9+halo*.19+f,0.,1.));}else{float z=sqrt(max(0.,R*R-dot(p,p)));vec3 n=normalize(vec3(p,z));float a=-1.06;vec3 q=vec3(n.x,n.y*cos(a)-n.z*sin(a),n.y*sin(a)+n.z*cos(a));float lon=atan(q.z,q.x)/6.2831853;float lat=asin(clamp(q.y,-1.,1.))/3.14159265;vec2 uv=vec2(fract(.56+(lon+.25)*1.65),clamp(.5+lat*1.12,.001,.999));vec3 land=texture2D(dayMap,uv).rgb;vec3 nm=texture2D(nightMap,uv).rgb;float lum=dot(nm,vec3(.72,.25,.03));float city=pow(max(lum-.006,0.),1.02);vec3 surface=vec3(.0006,.0015,.005)+land*vec3(.008,.017,.034);vec3 c=surface+city*vec3(1.45,1.04,.58)+edge*.40+dawn*.85;gl_FragColor=vec4(c,1.);}#include <colorspace_fragment>}';
let globe,coreMat,earthMat,reticle,satellites=[],disposed=false;
function makeReticle(){const group=new T.Group();for(let k=0;k<3;k++){let r=1.18+k*.115,pts=[];for(let i=0;i<=240;i++){let a=i/240*TAU;pts.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),.12))}const geom=new T.BufferGeometry().setFromPoints(pts),mat=new T.LineBasicMaterial({color:0xab87ff,transparent:true,opacity:.22+k*.045});group.add(new T.LineLoop(geom,mat))}const ticks=[];for(let i=0;i<120;i++){const a=i/120*TAU,r=i%10===0?1.30:1.38;ticks.push(new T.Vector3(r*Math.cos(a),r*Math.sin(a),.13),new T.Vector3(1.43*Math.cos(a),1.43*Math.sin(a),.13))}group.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ticks),new T.LineBasicMaterial({color:0xb29cff,transparent:true,opacity:.58})));return group}
function makeStars(){let seed=9463;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);let p=[],sz=[];for(let i=0;i<2200;i++){p.push((rand()-.5)*65,(rand()-.5)*32,-8-rand()*17);sz.push(rand()>.98?2.8:rand()>.83?1.6:.75)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('size',new T.Float32BufferAttribute(sz,1));const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0},resolution:{value:new T.Vector2(1,1)}},vertexShader:'attribute float size;varying float v;uniform float time;void main(){vec4 p=modelViewMatrix*vec4(position,1.0);v=.4+.6*abs(sin(position.x*11.1+position.y*7.3+time*.5));gl_PointSize=size;gl_Position=projectionMatrix*p;}',fragmentShader:'varying float v;uniform vec2 resolution;void main(){float x=(gl_FragCoord.x/resolution.x-.5)*resolution.x/resolution.y;float horizon=-7.4+.245+sqrt(max(0.,7.4*7.4-x*x));if(gl_FragCoord.y/resolution.y<horizon)discard;float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.77,.86,1.,(1.-smoothstep(.08,.5,r))*v);}' });scene.add(new T.Points(g,mat));return mat}
let starMat;
function addOrbits(){
 config.forEach((n,i)=>{
 const color=new T.Color(colors[i]),curve=curveFor(n);n.uniforms=[];
 for(const [radius,alpha] of [[.075,.11],[.035,.32],[.012,.97]]){const u={tint:{value:color},phase:{value:.2+i*.25},alpha:{value:alpha}};n.uniforms.push(u);const tube=new T.Mesh(new T.TubeGeometry(curve,256,radius,6,true),new T.ShaderMaterial({uniforms:u,vertexShader:tubeVertex,fragmentShader:tubeFragment,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));scene.add(tube)}
 n.body=new T.Group();n.body.add(new T.Mesh(new T.SphereGeometry(.12,24,16),new T.MeshBasicMaterial({color})));n.body.add(glow(color,1.05));scene.add(n.body);
 n.pulse=glow(color,.55);scene.add(n.pulse);n.spark=glow(color,.8);scene.add(n.spark);
 const g=new T.BufferGeometry().setFromPoints([center,orbit(n,n.phase)]);n.link=new T.Line(g,new T.LineDashedMaterial({color,transparent:true,opacity:.98,dashSize:.06,gapSize:.095,depthWrite:false}));n.link.computeLineDistances();scene.add(n.link);
 });
}
function toScreen(v){const p=v.clone().project(camera);return {x:(p.x*.5+.5)*stage.clientWidth,y:(-.5*p.y+.5)*stage.clientHeight,z:p.z}}
function layoutAnchors(){
 const r=stage.getBoundingClientRect(),mobile=matchMedia('(max-width:620px)').matches;
 connectorLayer.setAttribute('viewBox','0 0 '+stage.clientWidth+' '+stage.clientHeight);
 for(const n of config){const b=n.label.getBoundingClientRect();
  n.anchor={x:mobile?b.left-r.left+b.width/2:(n.id==='security'?b.right-r.left:b.left-r.left),y:mobile?b.bottom-r.top:b.top-r.top+b.height/2,mobile};
 }
}
function trackNode(n,p,v){
 const scale=Math.max(.78,Math.min(1.21,1+v.z*.048));
 n.marker.style.transform='translate3d('+p.x.toFixed(2)+'px,'+p.y.toFixed(2)+'px,0) translate(-50%,-50%) scale('+scale.toFixed(3)+')';
 n.marker.style.zIndex=String(Math.round(15+v.z));
 // A stable endpoint is computed only on layout, never on orbital phase.
 const a=n.anchor;if(!a)return;
 const lead=a.mobile?Math.max(12,Math.min(34,Math.abs(p.y-a.y)*.25)):Math.max(13,Math.min(45,Math.abs(p.x-a.x)*.25));
 const elbow=a.mobile?{x:a.x,y:a.y+lead}:{x:a.x+(n.id==='security'?lead:-lead),y:a.y};
 const d='M '+a.x.toFixed(2)+' '+a.y.toFixed(2)+' L '+elbow.x.toFixed(2)+' '+elbow.y.toFixed(2)+' L '+p.x.toFixed(2)+' '+p.y.toFixed(2);
 n.connector.setAttribute('d',d);n.signal.setAttribute('d',d);
 n.signal.style.strokeDashoffset=String(-elapsed*34);
}
function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(w<1||h<1)return;renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(w,h,false);camera.aspect=w/h;const vertical=Math.max(5.5,11.5/camera.aspect);camera.fov=2*Math.atan(vertical/(2*18))*180/Math.PI;camera.position.set(0,0,18);camera.lookAt(0,0,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();earthMat.uniforms.aspect.value=w/h;starMat.uniforms.resolution.value.copy(renderer.getDrawingBufferSize(new T.Vector2()));const samples=config.flatMap(n=>Array.from({length:240},(_,i)=>toScreen(orbit(n,i/240*TAU))));const xs=samples.map(p=>p.x),ys=samples.map(p=>p.y),spanX=Math.max(...xs)-Math.min(...xs),spanY=Math.max(...ys)-Math.min(...ys);stage.dataset.projection=JSON.stringify({ratio:spanX/spanY,spanX,spanY,minX:Math.min(...xs),maxX:Math.max(...xs),minY:Math.min(...ys),maxY:Math.max(...ys),coreDiameter:1.98/vertical*h});const p=toScreen(center);mark.style.left=p.x+'px';mark.style.top=p.y+'px';layoutAnchors();if(paused)draw()}
function draw(){
 if(!renderer)return;
 coreMat.uniforms.clock.value=elapsed;starMat.uniforms.time.value=elapsed;globe.rotation.y=.95+elapsed*.16;reticle.rotation.z=elapsed*.10;
 config.forEach((n,i)=>{const a=n.phase+elapsed*n.speed,v=orbit(n,a);n.body.position.copy(v);n.pulse.position.copy(v.clone().multiplyScalar(.24+.67*((elapsed*.55+i/3)%1)));n.spark.position.copy(orbit(n,a+.56));for(const u of n.uniforms)u.phase.value=(a/TAU+.09)%1;const pos=n.link.geometry.attributes.position;pos.setXYZ(1,v.x,v.y,v.z);pos.needsUpdate=true;n.link.computeLineDistances();const p=toScreen(v);trackNode(n,p,v);n.readout.textContent='θ: '+(((a%TAU+TAU)%TAU)*180/Math.PI).toFixed(1)+'°';});
 satellites.forEach((s,i)=>{const n=config[(i+1)%3],a=2.1+i*2.9+elapsed*(.16+i*.08),p=orbit(n,a);s.position.copy(p);s.rotation.set(.4+elapsed*.13,-.6+elapsed*.36,a+.8)});
 renderer.clear();renderer.render(earthScene,flatCamera);renderer.clearDepth();renderer.render(scene,camera);
 stage.dataset.frame=String(++frame);
}
function tick(t){raf=0;if(paused||document.hidden||!visible){last=0;return}if(last)elapsed+=Math.min(.08,(t-last)/1000);last=t;draw();raf=requestAnimationFrame(tick)}
function sync(){const running=!disposed&&!paused&&!document.hidden&&visible;stage.dataset.motion=running?'running':'paused';mission.dataset.motion=stage.dataset.motion;live.textContent=running?'ANIMATION ACTIVE':'PAUSED';pause.hidden=false;pause.textContent=paused?'▷':'Ⅱ';pause.setAttribute('aria-label',paused?'Resume orbital animation':'Pause orbital animation');if(running&&!raf){last=0;raf=requestAnimationFrame(tick)}else if(!running&&raf){cancelAnimationFrame(raf);raf=0;last=0}}

function textureQuality(tex){
 tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
 tex.generateMipmaps=true;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();tex.needsUpdate=true;return tex
}
function addSatellites(){
 for(let i=0;i<2;i++){
  const body=new T.Group(),placeholder=new T.Group();
  const metal=new T.MeshStandardMaterial({color:0xc7c9d6,metalness:.6,roughness:.35});
  const panels=new T.MeshStandardMaterial({color:0x244f9d,metalness:.3,roughness:.5,emissive:0x101d38});
  placeholder.add(new T.Mesh(new T.BoxGeometry(.12,.12,.22),metal));
  for(const side of [-1,1]){
   const wing=new T.Mesh(new T.BoxGeometry(.23,.025,.15),panels);wing.position.x=side*.18;placeholder.add(wing);
  }
  body.add(placeholder);scene.add(body);satellites.push(body)
 }
 stage.dataset.spacecraft='placeholder'
}
async function loadSatellites(){
 try{
  const {GLTFLoader}=await import('/assets/space/vendor/loaders/GLTFLoader.js');
  const model=await new GLTFLoader().loadAsync('/assets/space/tdrs.glb');
  if(disposed)return;
  const bounds=new T.Box3().setFromObject(model.scene),size=bounds.getSize(new T.Vector3()),c=bounds.getCenter(new T.Vector3());
  const extent=Math.max(size.x,size.y,size.z);if(!Number.isFinite(extent)||extent<=0)throw Error('Invalid satellite bounds');
  const group=new T.Group();model.scene.position.sub(c);group.add(model.scene);group.scale.setScalar(.83/extent);
  for(const body of satellites){body.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});body.clear();body.add(group.clone(true))}
  stage.dataset.spacecraft='gltf';if(paused)draw()
 }catch{stage.dataset.spacecraft='placeholder'}
}
async function enhanceEarth(){
 const declared=getComputedStyle(document.documentElement).getPropertyValue('--asset-night-hd').trim();
 if(!declared||renderer.capabilities.maxTextureSize<8192)return;
 try{
  const hd=textureQuality(await loader.loadAsync('/assets/space/earth-night-hd.webp'));
  if(disposed){hd.dispose();return}
  const old=earthMat.uniforms.nightMap.value;earthMat.uniforms.nightMap.value=hd;coreMat.uniforms.nightMap.value=hd;
  stage.dataset.nightResolution=hd.image.width+'x'+hd.image.height;old.dispose();if(paused)draw()
 }catch{stage.dataset.textureUpgrade='unavailable'}
}

async function init(){
 try{
 const canvas=document.createElement('canvas');canvas.className='space-canvas';canvas.setAttribute('aria-hidden','true');const context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!context)throw Error('WebGL2 unavailable');
 renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.setClearColor(0,0);renderer.autoClear=false;renderer.outputColorSpace=T.SRGBColorSpace;stage.prepend(canvas);
 const [day,night]=await Promise.all([loader.loadAsync('/assets/space/earth-day.jpg'),loader.loadAsync('/assets/space/earth-night.webp')]);textureQuality(day);textureQuality(night);stage.dataset.nightResolution=night.image.width+'x'+night.image.height;
 coreMat=new T.ShaderMaterial({uniforms:{dayMap:{value:day},nightMap:{value:night},clock:{value:0}},vertexShader:coreVertex,fragmentShader:coreFragment.replace('#include','\n#include').replace('fragment>}','fragment>\n}')});globe=new T.Mesh(new T.SphereGeometry(.99,96,64),coreMat);scene.add(globe);const halo=glow(0x8043ff,3.0);halo.material.opacity=.55;halo.position.z=-.6;scene.add(halo);reticle=makeReticle();scene.add(reticle);
 earthMat=new T.ShaderMaterial({uniforms:{dayMap:{value:day},nightMap:{value:night},aspect:{value:1}},vertexShader:earthVertex,fragmentShader:earthFragment.replace('#include','\n#include').replace('fragment>}','fragment>\n}'),transparent:true,depthTest:false,depthWrite:false});const earth=new T.Mesh(new T.PlaneGeometry(2,2),earthMat);earth.frustumCulled=false;earthScene.add(earth);
 starMat=makeStars();addOrbits();scene.add(new T.HemisphereLight(0xe0ebff,0x45466a,2.3));const sun=new T.DirectionalLight(0xffe7c4,3.0);sun.position.set(-4,4,7);scene.add(sun);
 addSatellites();
 resize();draw();stage.dataset.sceneEngine='webgl';status.textContent='PERSPECTIVE / ACTIVE';new ResizeObserver(resize).observe(stage);pause.addEventListener('click',()=>{paused=!paused;sync()});document.addEventListener('visibilitychange',sync);if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.02}).observe(stage);sync();requestAnimationFrame(()=>{if(!disposed){loadSatellites();enhanceEarth()}});canvas.addEventListener('webglcontextlost',e=>{disposed=true;e.preventDefault();if(raf)cancelAnimationFrame(raf);canvas.remove();stage.dataset.sceneEngine='fallback';mission.dataset.motion='paused';status.textContent='STATIC FALLBACK';pause.hidden=true})
 }catch(e){disposed=true;if(raf)cancelAnimationFrame(raf);renderer?.domElement?.remove();stage.dataset.sceneEngine='fallback';mission.dataset.motion='paused';status.textContent='STATIC FALLBACK';console.error('scene-lab:',e)}
}
// Pointer motion changes only the distant sky. It never shifts the camera or clickable anchors.
mission.addEventListener('pointermove',e=>{
 if(mission.dataset.motion!=='running'||e.pointerType==='touch')return;
 const r=mission.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 sky.style.setProperty('--parallax-x',(x*16).toFixed(2)+'px');sky.style.setProperty('--parallax-y',(y*12).toFixed(2)+'px')
});
mission.addEventListener('pointerleave',()=>{sky.style.setProperty('--parallax-x','0px');sky.style.setProperty('--parallax-y','0px')});
init();
