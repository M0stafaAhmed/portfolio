/* One optional, locally hosted WebGL texture-rendering prototype.
No continuous renderer loop in Phase 1; CSS texture remains if unavailable. */
const core=document.querySelector('.galaxy-core');
if(core){
 let renderer,geometry,material,texture,night,canvas;
 const fallback=()=>{canvas?.remove();core.dataset.coreRenderer='texture-css';texture?.dispose();night?.dispose();geometry?.dispose();material?.dispose();renderer?.dispose()};
 async function render(){
  try{
   canvas=document.createElement('canvas');
   const context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
   if(!context){fallback();return}
   const THREE=await import('/assets/space/vendor/three.module.min.js');
   renderer=new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true,preserveDrawingBuffer:true});
   renderer.setSize(256,256,false);renderer.setPixelRatio(1);renderer.setClearColor(0x000000,0);
   const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1.02,1.02,1.02,-1.02,.1,20);
   camera.position.set(0,0,4);camera.lookAt(0,0,0);
   texture=await new THREE.TextureLoader().loadAsync('/assets/space/earth-day.jpg');texture.colorSpace=THREE.SRGBColorSpace;
   geometry=new THREE.SphereGeometry(1,48,32);
   material=new THREE.MeshStandardMaterial({map:texture,color:0xb795ff,roughness:.86,metalness:.05});
   if(core.dataset.night==='yes'){night=await new THREE.TextureLoader().loadAsync('/assets/space/earth-night.webp');night.colorSpace=THREE.SRGBColorSpace;material.emissiveMap=night;material.emissive.setHex(0xc694ff);material.emissiveIntensity=.8}
   const globe=new THREE.Mesh(geometry,material);globe.rotation.set(.17,1.3,-.12);scene.add(globe);
   scene.add(new THREE.AmbientLight(0xa995ff,1.1));const key=new THREE.DirectionalLight(0xd7c1ff,3.2);key.position.set(-3,3,5);scene.add(key);
   renderer.render(scene,camera);canvas.className='core-render';canvas.setAttribute('aria-hidden','true');
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()},{once:true});core.insertBefore(canvas,core.querySelector('.core-mark'));core.dataset.coreRenderer='webgl';
  }catch{fallback()}
 }
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();render()}},{threshold:.1});observer.observe(core)}else render();
 window.addEventListener('pagehide',e=>{if(!e.persisted)fallback()},{once:true});
}
