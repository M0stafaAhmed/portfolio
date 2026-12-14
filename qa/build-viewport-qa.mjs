import { readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const all=[];async function walk(p){for(const e of await readdir(p,{withFileTypes:true})){const q=join(p,e.name);if(e.isDirectory())await walk(q);else if(q.endsWith('.html'))all.push('/'+q.slice(5).replace(/index\.html$/,''))}}await walk('dist');
const routes=all.sort();
await writeFile('dist/viewport-qa.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Portfolio viewport QA (temporary)</title><style>body{font:14px system-ui;margin:20px;background:#182132;color:#eff4ff}button,select{font:inherit;padding:8px}iframe{background:#fff;border:0;display:block}#view{outline:1px solid #8394a9;margin-top:12px}#workers{position:absolute;left:-10000px;top:0;pointer-events:none}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style></head><body><h1>QA-only viewport harness</h1><p>Exact release pages, real nested browser layout; not a physical device or touch emulation. QAs run with motion off to measure settled geometry.</p><label>Width <select id="width"><option>320</option><option>375</option><option selected>390</option><option>650</option><option>768</option><option>1024</option><option>1280</option></select></label> <label>Route <select id="route">${routes.map(x=>'<option>'+x+'</option>').join('')}</select></label> <button id="theme">Toggle theme</button> <button id="run">Run responsive matrix</button><button id="geometry">Inspect header bounds</button><button id="settings">Open preview settings</button><p id="status">Ready</p><iframe id="view" title="Responsive preview" width="390" height="760" src="/"></iframe><pre id="geometry-result"></pre><pre id="result"></pre><div id="workers"></div><script>
const routes=${JSON.stringify(routes)}, widths=[320,390,650,768,1024], themes=['dark','light'];
const $=id=>document.getElementById(id),v=$('view'),w=$('width'),r=$('route');
localStorage.setItem('ma-motion','off');localStorage.setItem('atlas-theme','dark');
w.onchange=()=>v.width=w.value;r.onchange=()=>v.src=r.value;
$('theme').onclick=()=>{localStorage.setItem('atlas-theme',localStorage.getItem('atlas-theme')==='dark'?'light':'dark');v.src=r.value};
v.src='/';
$('settings').onclick=()=>{const settings=v.contentDocument.querySelector('.site-settings');settings.open=!settings.open};
$('geometry').onclick=()=>{const win=v.contentWindow,doc=win.document,wrap=doc.querySelector('.nav-wrap'),b=wrap.getBoundingClientRect();$('geometry-result').textContent=JSON.stringify({viewport:win.innerWidth,client:doc.documentElement.clientWidth,header:[b.left,b.right,wrap.clientWidth,wrap.scrollWidth],children:[...wrap.children].map(e=>({class:e.className,rect:[e.getBoundingClientRect().left,e.getBoundingClientRect().right],scroll:e.scrollWidth,client:e.clientWidth})),outsideWrap:[...wrap.querySelectorAll('*')].map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'svg',text:e.textContent.trim().slice(0,30),rect:e.getBoundingClientRect(),size:[e.clientWidth,e.scrollWidth]})).filter(e=>e.rect.width>0&&(e.rect.right>b.right+1||e.rect.left<b.left-1)).map(e=>({...e,rect:[e.rect.left,e.rect.right]}))},null,2)};
let errors=[],results=[];
function inspect(win,path,width){
 const doc=win.document,html=doc.documentElement,theme=html.dataset.theme,issues=[];
 if(win.innerWidth!==width)issues.push('viewport mismatch '+win.innerWidth);
 if(theme!=='dark'&&theme!=='light')issues.push('theme missing');
 if(html.scrollWidth>html.clientWidth+1)issues.push('page overflow '+html.scrollWidth+'/'+html.clientWidth);
 for(const sel of ['h1','.nav-wrap','.visual-bottom','.case-hero-copy','.contact-channels','.metrics','.project-top'])for(const e of doc.querySelectorAll(sel)){if(e.clientWidth&&e.scrollWidth>e.clientWidth+2)issues.push(sel+' internal overflow '+e.scrollWidth+'/'+e.clientWidth)}
 const settings=doc.querySelector('.site-settings');if(!settings||settings.hidden)issues.push('settings missing');else{settings.open=true;const b=settings.querySelector('.settings-panel').getBoundingClientRect();if(b.left<0||b.right>html.clientWidth+1)issues.push('settings outside viewport '+Math.round(b.left)+'/'+Math.round(b.right));settings.open=false}
 const skip=doc.querySelector('.skip');skip?.focus({preventScroll:true});if(doc.activeElement!==skip)issues.push('skip focus failed');skip?.blur();
 if(html.dataset.motion!=='off')issues.push('motion preference not restored');
 if((doc.querySelector('h1')?.textContent||'').trim()==='')issues.push('heading absent');
 return {path,width,theme,issues,viewport:win.innerWidth,client:html.clientWidth,scroll:html.scrollWidth};
}
async function frameTest(frame,path,width){return new Promise(resolve=>{
 let finished=false;const end=(data)=>{if(finished)return;finished=true;clearTimeout(timer);frame.onload=null;resolve(data)};
 const timer=setTimeout(()=>end([{width,path,error:'timeout'}]),15000);
 frame.width=width;frame.height=740;
 frame.onload=async()=>{try{
  const doc=frame.contentDocument,win=frame.contentWindow;
  if(!doc||win.location.pathname!==path){end([{width,path,error:'unexpected path '+win.location.pathname}]);return}
  await doc.fonts.ready;
  if(!doc.querySelector('.theme')||doc.querySelector('.theme').hidden){end([{width,path,error:'incomplete document',title:doc.title,body:doc.body?.innerText?.slice(0,200)}]);return}
  const first=inspect(win,path,width);doc.querySelector('.theme').click();const second=inspect(win,path,width);
  if(first.theme===second.theme)second.issues.push('theme switch did not change palette');
  end([first,second]);
 }catch(e){end([{width,path,error:String(e)}])}};
 frame.src=path;
})}
$('run').onclick=async()=>{const button=$('run');button.disabled=true;errors=[];results=[];let done=0,total=routes.length*widths.length*2;const queue=widths.flatMap(width=>routes.map(path=>({width,path})));let i=0;
 const frames=[0,1].map(()=>{let f=document.createElement('iframe');f.title='QA worker';$('workers').append(f);return f});
 await Promise.all(frames.map(async frame=>{for(;;){const task=queue[i++];if(!task)break;const rows=await frameTest(frame,task.path,task.width);for(const row of rows){results.push(row);if(row.error||row.issues?.length)errors.push(row)}done+=2;$('status').textContent='Running '+done+' / '+total+'; '+errors.length+' findings';$('result').textContent=JSON.stringify(errors,null,2)}}));
 frames.forEach(f=>f.remove());$('status').textContent='Completed '+done+' / '+total+'; '+errors.length+' findings';$('result').textContent=JSON.stringify({total:done,observed:results.length,failures:errors,passed:results.filter(row=>!row.error&&!row.issues?.length).length},null,2);button.disabled=false;localStorage.setItem('atlas-theme','dark');v.src=r.value;
};
</script></body></html>`);
