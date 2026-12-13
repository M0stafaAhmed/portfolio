/* Phase 2: one WebGL renderer, three static outputs, no continuous GPU loop.
   The navigation and orbit controller remain independent of graphical capability. */
const core=document.querySelector('.galaxy-core');
if(core){
 const stage=core.closest('.galaxy-scene'),horizon=stage.querySelector('.horizon-layer');
 let renderer,geometry,material,day,night,canvas,disposed=false;
 const fallback=()=>{canvas?.remove();core.dataset.coreRenderer='texture-css';day?.dispose();night?.dispose();geometry?.dispose();material?.dispose();renderer?.dispose()};
 const vertex='varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}';
 const fragment='varying vec2 vUv; uniform sampler2D dayMap; uniform sampler2D nightMap; void main(){'+
 'float X=(vUv.x-.5)*2.0; float Y=vUv.y*.375; float R=2.30; float CY=-2.015; vec2 p=vec2(X,Y-CY); float dist=length(p); float rim=dist-R;'+
 'float atmosphere=exp(-abs(rim)*92.0); float outer=exp(-max(rim,0.0)*28.0); vec3 glow=vec3(.025,.21,.65)*outer*.34+vec3(.12,.48,1.0)*atmosphere*.90;'+
 'float sx=.34; float sy=CY+sqrt(R*R-sx*sx); float flare=length(vec2((X-sx)*1.4,(Y-sy)*3.1)); vec3 dawn=vec3(1.,.63,.36)*exp(-flare*40.)*.85+vec3(.7,.83,1.)*exp(-flare*110.)*1.2;'+
 'if(dist>R){float alpha=clamp(outer*.36+atmosphere*.64+exp(-flare*28.),0.,1.);gl_FragColor=vec4(glow+dawn,alpha);}else{'+
 'float z=sqrt(max(0.,R*R-dot(p,p))); vec3 n=normalize(vec3(p,z)); float a=-.93; vec3 q=vec3(n.x,n.y*cos(a)-n.z*sin(a),n.y*sin(a)+n.z*cos(a));'+
 'vec2 uv=vec2(fract(atan(q.z,q.x)/6.2831853+.64),asin(clamp(q.y,-1.,1.))/3.14159265+.5); vec3 land=texture2D(dayMap,uv).rgb; vec3 lights=texture2D(nightMap,uv).rgb;'+
 'float limb=pow(1.0-max(n.z,0.0),3.0); vec3 base=land*vec3(.065,.095,.16)+vec3(.003,.009,.023); vec3 city=pow(max(lights,vec3(0.0)),vec3(.64))*vec3(1.35,.95,.52);'+
 'vec3 color=base+city*(.65+.35*n.z)+glow*.58+vec3(.015,.09,.24)*limb+dawn; gl_FragColor=vec4(color,1.0);}'+
 '\n#include <colorspace_fragment>\n}';
 function renderHorizon(T){
  if(!night||!horizon)return;
  const geo=new T.PlaneGeometry(2,2),mat=new T.ShaderMaterial({uniforms:{dayMap:{value:day},nightMap:{value:night}},vertexShader:vertex,fragmentShader:fragment,transparent:true,depthTest:false,depthWrite:false});
  try{
   const scene=new T.Scene(),camera=new T.Camera();const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;scene.add(mesh);
   renderer.setSize(1280,240,false);renderer.render(scene,camera);
   const output=document.createElement('canvas');output.width=1280;output.height=240;output.className='horizon-render';output.setAttribute('aria-hidden','true');const ctx=output.getContext('2d');if(!ctx)throw Error('No canvas copy context');ctx.drawImage(canvas,0,0);
   const sample=ctx.getImageData(640,200,1,1).data;if(sample[3]===0)throw Error('Empty horizon');
   horizon.append(output);stage.dataset.horizonRenderer='webgl';
  }finally{geo.dispose();mat.dispose()}
 }
 async function renderSatellites(T){
  const {GLTFLoader}=await import('/assets/space/vendor/loaders/GLTFLoader.js');
  const model=await new GLTFLoader().loadAsync('/assets/space/tdrs.glb');
  const box=new T.Box3().setFromObject(model.scene),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
  const extent=Math.max(size.x,size.y,size.z);if(!Number.isFinite(extent)||extent<=0)throw Error('Invalid model bounds');
  const group=new T.Group();model.scene.position.sub(center);group.add(model.scene);group.scale.setScalar(1.75/extent);group.rotation.set(.48,-.63,.25);
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1.1,1.1,1.1,-1.1,.1,20);camera.position.set(0,0,4);camera.lookAt(0,0,0);scene.add(group);
  scene.add(new T.HemisphereLight(0xd8e8ff,0x32426a,2.1));const key=new T.DirectionalLight(0xfff2d8,3.0);key.position.set(-3,4,5);scene.add(key);
  try{
   renderer.setSize(192,192,false);renderer.render(scene,camera);
   const gl=renderer.getContext(),rgba=new Uint8Array(192*192*4);gl.readPixels(0,0,192,192,gl.RGBA,gl.UNSIGNED_BYTE,rgba);if(!rgba.some((v,i)=>i%4===3&&v>10))throw Error('Empty spacecraft render');
   const src=canvas.toDataURL('image/png');
   for(const sat of stage.querySelectorAll('[data-satellite]')){const image=document.createElementNS('http://www.w3.org/2000/svg','image');image.setAttribute('href',src);image.setAttribute('x','-30');image.setAttribute('y','-30');image.setAttribute('width','60');image.setAttribute('height','60');image.setAttribute('class','spacecraft-sprite');sat.replaceChildren(image)}
   stage.dataset.spacecraftRenderer='gltf-sprite';
  }finally{model.scene.traverse(o=>{if(o.isMesh){o.geometry?.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m){for(const value of Object.values(m))if(value?.isTexture)value.dispose();m.dispose()}}}})}
 }
 async function render(){
  try{
   canvas=document.createElement('canvas');const context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!context||disposed){fallback();return}
   const T=await import('/assets/space/vendor/three.module.min.js');if(disposed)return;
   renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setClearColor(0x000000,0);
   const loader=new T.TextureLoader();day=await loader.loadAsync('/assets/space/earth-day.jpg');day.colorSpace=T.SRGBColorSpace;
   if(core.dataset.night==='yes'){night=await loader.loadAsync('/assets/space/earth-night.webp');night.colorSpace=T.SRGBColorSpace}
   if(disposed){fallback();return}
   try{renderHorizon(T)}catch(e){stage.dataset.horizonRenderer='photo-css'}
   try{await renderSatellites(T)}catch(e){stage.dataset.spacecraftRenderer='vector'}
   if(disposed){fallback();return}
   const scene=new T.Scene(),camera=new T.OrthographicCamera(-1.02,1.02,1.02,-1.02,.1,20);camera.position.set(0,0,4);camera.lookAt(0,0,0);
   geometry=new T.SphereGeometry(1,64,40);material=new T.MeshStandardMaterial({map:day,color:0x896ac8,roughness:.86,metalness:.03});
   if(night){material.emissiveMap=night;material.emissive.setHex(0xc6a0ff);material.emissiveIntensity=2.2}
   const globe=new T.Mesh(geometry,material);globe.rotation.set(.19,1.55,-.12);scene.add(globe);
   scene.add(new T.AmbientLight(0x7463d9,.46));const key=new T.DirectionalLight(0xc0a6ff,1.8);key.position.set(-3,3,5);scene.add(key);const rim=new T.DirectionalLight(0x9371ff,2.4);rim.position.set(2,-1,-3);scene.add(rim);
   renderer.setSize(256,256,false);renderer.render(scene,camera);canvas.className='core-render';canvas.setAttribute('aria-hidden','true');canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()},{once:true});core.insertBefore(canvas,core.querySelector('.core-mark'));core.dataset.coreRenderer='webgl';
  }catch{fallback()}
 }
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();render()}},{threshold:.1});observer.observe(core)}else render();
 window.addEventListener('pagehide',e=>{if(!e.persisted){disposed=true;fallback()}},{once:true});
}
