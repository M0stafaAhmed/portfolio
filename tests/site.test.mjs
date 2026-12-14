import test from 'node:test';import assert from 'node:assert/strict';import {readdirSync,readFileSync,existsSync} from 'node:fs';import {join} from 'node:path';
const paths=[];function walk(dir){for(const x of readdirSync(dir,{withFileTypes:true})){const p=join(dir,x.name);if(x.isDirectory())walk(p);else if(p.endsWith('.html'))paths.push(p)}}walk('dist');
test('single shared shell, routes and accessible navigation',()=>{assert.ok(paths.length>=16);for(const p of paths){const h=readFileSync(p,'utf8');assert.equal((h.match(/<h1[ >]/g)||[]).length,1,p);assert.match(h,/<main id="main"/);assert.match(h,/<nav aria-label="Primary"/);assert.match(h,/href="\/" aria-label="Mostafa Ahmed home"/);assert.match(h,/class="theme"/);assert.match(h,/src="\/assets\/theme.js"/);assert.match(h,/href="\/assets\/styles.css"/);assert.doesNotMatch(h,/scene-lab|galaxy\.js|globe\.js|orbit-art|three\.module|space-assets\.css/);for(const [,url] of h.matchAll(/(?:href|src)="(\/[^"#?]*)(?:#[^"]*)?"/g))assert.ok(existsSync('dist'+url+(url.endsWith('/')?'index.html':'')),p+': '+url)}});
test('canonical kinetic homepage and content preservation',()=>{const home=readFileSync('dist/index.html','utf8'),work=readFileSync('dist/projects/index.html','utf8');assert.match(home,/kinetic-hero/);assert.match(home,/kinetic-art/);assert.equal((home.match(/class="discipline-link /g)||[]).length,3);assert.match(work,/class="filters" hidden/);const projects=paths.filter(p=>/^dist\/projects\/[^/]+\/index.html$/.test(p));assert.equal((work.match(/data-domain="/g)||[]).length,projects.length);for(const p of projects)assert.match(readFileSync(p,'utf8'),/class="case-layout"/);assert.ok(!existsSync('dist/scene-lab'));for(const file of ['galaxy.js','globe.js','scene-lab.js','space','cinematic.css'])assert.ok(!existsSync('dist/assets/'+file),file);});
test('signature identity, motion and verified contact wiring',()=>{
 const home=readFileSync('dist/index.html','utf8'),contact=readFileSync('dist/contact/index.html','utf8'),app=readFileSync('dist/assets/app.js','utf8');
 assert.match(home,/ma-monogram/);assert.match(home,/signal-marquee/);assert.match(home,/route-curtain/);
 assert.match(contact,/href="mailto:[^"]+"/);assert.match(contact,/href="tel:\+20[0-9]+"/);
 assert.match(contact,/Cairo, Egypt/);assert.match(contact,/linkedin\.com\/in\//);assert.match(contact,/github\.com\/M0stafaAhmed/);
 for(const f of ['space-grotesk-bold-a257f5b036.woff','dm-sans-regular-c1c2b86bdd.woff','dm-sans-bold-5641b5d26d.woff','space-grotesk-OFL.txt','dm-sans-OFL.txt'])assert.ok(existsSync('dist/assets/fonts/'+f),f);
 assert.match(app,/location\.assign/);assert.match(app,/IntersectionObserver/);assert.match(app,/pageshow/);
 for(const p of paths){const html=readFileSync(p,'utf8');assert.match(html,/class="route-curtain"/);assert.match(html,/class="ambient"/)}
});
test('AI research inventory preserves access and evidence boundaries',()=>{
 const work=readFileSync('dist/projects/index.html','utf8');
 const projectIds=['nyx','nyx-decision-model','alice-cognitive-architecture','thinking-framework','agent-workflow','alice-local-integration','alice-world-simulation','ai-traffic-systems'];
 assert.equal((work.match(/data-domain="ai"/g)||[]).length,projectIds.length+1);
 for(const id of projectIds){const p=readFileSync('dist/projects/'+id+'/index.html','utf8');assert.match(p,/class="access-tag"/,id);assert.match(p,/Source not publicly available/,id);assert.doesNotMatch(p,/href="https:\/\/github\.com\/M0stafaAhmed\/(?:ChatGPT-Human-Brain|ChatGPT-Thinking|Codex-Brain|Codex-Thinking|Alice-World)/i,id)}
 const home=readFileSync('dist/index.html','utf8');assert.match(home,/href="\/projects\/nyx\/"/);
 const ai=readFileSync('dist/expertise/index.html','utf8');assert.match(ai,/Access labels describe source availability/);
});
test('expanded engineering evidence and dated evolving method count',()=>{
 const projectPaths=paths.filter(p=>/^dist\/projects\/[^/]+\/index.html$/.test(p));
 assert.equal(projectPaths.length,17);
 for(const file of projectPaths){const html=readFileSync(file,'utf8');assert.match(html,/Engineering highlights/,file);assert.ok((html.match(/class="detail-point"/g)||[]).length>=4,file)}
 const thinking=readFileSync('dist/projects/thinking-framework/index.html','utf8');
 assert.match(thinking,/211\+/);assert.match(thinking,/14 December 2026/);assert.match(thinking,/expanding research catalog/);assert.doesNotMatch(thinking,/197 registered/);
 assert.match(readFileSync('dist/projects/nyx-decision-model/index.html','utf8'),/691/);
 const reference=readFileSync('dist/projects/linux/index.html','utf8');assert.match(reference,/90 total entries/);
 assert.match(readFileSync('dist/projects/zsh/index.html','utf8'),/105 level-assessment questions/);
 assert.match(readFileSync('dist/projects/logspire/index.html','utf8'),/Private source/);
});
test('independent route and fragment oracle, unique IDs, and navigation recovery contracts',()=>{
 const expected=['index.html','expertise/index.html','projects/index.html','experience/index.html','contact/index.html','credits/index.html','404.html',...['0xfieldbook','pwnref','testcraft','linux','zsh','ceh','pdf-extractor','nyx','nyx-decision-model','alice-cognitive-architecture','thinking-framework','agent-workflow','alice-local-integration','alice-world-simulation','ai-traffic-systems','tokens-saver','logspire'].map(id=>'projects/'+id+'/index.html')];
 assert.deepEqual(paths.map(p=>p.slice(5)).sort(),expected.sort());
 for(const p of paths){const html=readFileSync(p,'utf8'),ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,p+' duplicate IDs');for(const [,href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)){if(!href.startsWith('/')&&!href.startsWith('#'))continue;const [route,fragment]=href.split('#');let target=route?'dist'+route+(route.endsWith('/')?'index.html':''):p;assert.ok(existsSync(target),p+' target '+href);if(fragment){const targetIds=[...readFileSync(target,'utf8').matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.ok(targetIds.includes(decodeURIComponent(fragment)),p+' fragment '+href)}}}
 const app=readFileSync('dist/assets/app.js','utf8'),css=readFileSync('dist/assets/styles.css','utf8');
 assert.match(css,/\.theme-shutter\{[^}]*pointer-events:none/);
 assert.match(css,/\.theme-shutter::before,\.theme-shutter::after\{[^}]*pointer-events:none/);
 assert.match(app,/event\.preventDefault\(\);stopThemeMotion\(\)/);
 assert.doesNotMatch(app,/startViewTransition/);
 assert.match(app,/if\(event\.persisted\)\{reset\(\)/);
});

test('visibility scheduler preserves visible motion and resumes offscreen targets',async()=>{
 const {runInNewContext}=await import('node:vm');
 const classes=()=>{const set=new Set();return {add:(x)=>set.add(x),remove:(x)=>set.delete(x),contains:x=>set.has(x),toggle:(x,on)=>on?set.add(x):set.delete(x)}};
 const make=(top,bottom)=>({classList:classes(),getBoundingClientRect:()=>({top,bottom,width:200,height:bottom-top})});
 const visible=make(100,250),below=make(1500,1700),filtered=make(0,0);
 const documentEvents={},windowEvents={},observers=[];
 const root={classList:classes(),style:{setProperty(){}},scrollHeight:3000,dataset:{theme:'dark'}};
 const doc={documentElement:root,hidden:false,querySelector:()=>null,querySelectorAll:s=>s.startsWith('.hero-copy')?[visible,below,filtered]:[],addEventListener:(n,fn)=>documentEvents[n]=fn};
 const env={document:doc,window:{},innerHeight:900,scrollY:0,addEventListener:(n,fn)=>windowEvents[n]=fn,setTimeout:()=>1,clearTimeout(){},requestAnimationFrame:()=>1,matchMedia:()=>({matches:false}),IntersectionObserver:class{constructor(cb,opts){this.callback=cb;this.opts=opts;this.targets=[];observers.push(this)}observe(t){this.targets.push(t)}unobserve(){}}};
 env.window.IntersectionObserver=env.IntersectionObserver;
 runInNewContext(readFileSync('dist/assets/app.js','utf8'),env);
 assert.ok(root.classList.contains('motion-managed'));assert.ok(visible.classList.contains('motion-near'));assert.ok(!below.classList.contains('motion-near'));assert.ok(!filtered.classList.contains('motion-near'));
 assert.equal(observers[0].targets.length,3);assert.equal(observers[0].opts.rootMargin,'64px 0px');
 observers[0].callback([{target:visible,isIntersecting:false},{target:below,isIntersecting:true}]);
 assert.ok(!visible.classList.contains('motion-near'));assert.ok(below.classList.contains('motion-near'));
 doc.hidden=true;documentEvents.visibilitychange();assert.ok(root.classList.contains('motion-paused'));
 doc.hidden=false;documentEvents.visibilitychange();assert.ok(!root.classList.contains('motion-paused'));
 // No IntersectionObserver: still visible, CSS remains default motion.
 root.classList.remove('motion-managed');env.window={};runInNewContext(readFileSync('dist/assets/app.js','utf8'),env);assert.ok(!root.classList.contains('motion-managed'));
 const css=readFileSync('dist/assets/styles.css','utf8');assert.match(css,/\.motion-managed \.project-art:not\(\.motion-near\) \.art-signal/);assert.match(css,/animation-play-state:paused/);assert.match(css,/transition:transform 160ms/);assert.match(css,/curtain-out 340ms/);
});

test('persistent shared settings, five distinct transitions, instant and all-motion-off recovery',async()=>{
 const {runInNewContext}=await import('node:vm');
 const cls=new Set(),root={dataset:{theme:'dark'},classList:{add:x=>cls.add(x),remove:x=>cls.delete(x),toggle:(x,on)=>on?cls.add(x):cls.delete(x)},style:{setProperty(){}},scrollHeight:1200};
 const control=()=>({hidden:true,events:{},attributes:{},setAttribute(n,v){this.attributes[n]=v},addEventListener(n,fn){this.events[n]=fn},querySelector(){return {textContent:'',focus(){}}}});
 const button=control(),settings=control(),selection=control(),motion=control(),preview=control(),shutter={offsetWidth:100};settings.contains=()=>false;
 const handlers={},winHandlers={};const timers=new Map();let seq=0,now=0;
 const set=(cb,delay)=>{timers.set(++seq,{cb,t:now+delay});return seq};
 const clear=id=>timers.delete(id);
 const advance=ms=>{const stop=now+ms;for(;;){const next=[...timers].filter(([,v])=>v.t<=stop).sort((a,b)=>a[1].t-b[1].t)[0];if(!next)break;timers.delete(next[0]);now=next[1].t;next[1].cb()}now=stop};
 const state=new Map(),session=new Map();const storage=m=>({getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)});
 const location={href:'https://example.test/',origin:'https://example.test',pathname:'/',search:'',assign:u=>{location.href=u}};
 const doc={documentElement:root,hidden:false,querySelector:s=>({'.theme':button,'.site-settings':settings,'#theme-transition':selection,'#site-motion':motion,'.settings-preview':preview,'.theme-shutter':shutter}[s]??null),querySelectorAll:()=>[],addEventListener:(n,f)=>(handlers[n]??=[]).push(f)};
 runInNewContext(readFileSync('dist/assets/app.js','utf8'),{document:doc,window:{},location,URL,localStorage:storage(state),sessionStorage:storage(session),innerHeight:900,scrollY:0,setTimeout:set,clearTimeout:clear,requestAnimationFrame:()=>1,matchMedia:()=>({matches:false}),addEventListener:(n,f)=>(winHandlers[n]??=[]).push(f)});
 assert.equal(settings.hidden,false);assert.equal(button.hidden,false);assert.equal(selection.value,'signal');assert.equal(motion.checked,true);
 for(const id of ['signal','shutter','prism','gate','fade']){selection.value=id;selection.events.change();assert.equal(state.get('ma-theme-transition'),id);const before=root.dataset.theme;preview.events.click();assert.equal(root.dataset.themeEffect,id);assert.ok(cls.has('theme-changing'));assert.equal(root.dataset.theme,before);advance(id==='signal'?560:410);assert.notEqual(root.dataset.theme,before);assert.equal(state.get('atlas-theme'),root.dataset.theme);advance(600);assert.ok(!cls.has('theme-changing'));assert.equal(root.dataset.themeEffect,undefined)}
 selection.value='signal';selection.events.change();button.events.click();const target=root.dataset.themeTarget;
 let prevented=false;const link={href:'https://example.test/projects/',hasAttribute:()=>false,target:''};const evt={target:{closest:()=>link},button:0,preventDefault:()=>{prevented=true}};
 for(const fn of handlers.click)fn(evt);assert.ok(prevented);assert.equal(root.dataset.theme,target);assert.ok(!cls.has('theme-changing'));advance(160);assert.equal(location.href,link.href);
 const initial=root.dataset.theme;button.events.click();button.events.click();advance(1160);assert.equal(root.dataset.theme,initial);assert.ok(!cls.has('theme-changing'));
 selection.value='none';selection.events.change();const before=root.dataset.theme;button.events.click();assert.notEqual(root.dataset.theme,before);assert.ok(!cls.has('theme-changing'));
 selection.value='signal';selection.events.change();motion.checked=false;motion.events.change();assert.equal(root.dataset.motion,'off');assert.equal(state.get('ma-motion'),'off');const prior=root.dataset.theme;button.events.click();assert.notEqual(root.dataset.theme,prior);assert.ok(!cls.has('theme-changing'));
 location.href='https://example.test/';for(const fn of handlers.click)fn(evt);assert.equal(location.href,link.href);assert.ok(!cls.has('route-leaving'));
 motion.checked=true;motion.events.change();assert.equal(state.get('ma-motion'),'on');button.events.click();assert.equal(root.dataset.themeEffect,'signal');advance(1160);
 // A restored document must rehydrate preferences rather than use stale local state.
 state.set('ma-theme-transition','gate');state.set('ma-motion','off');for(const fn of winHandlers.pageshow)fn({persisted:true});assert.equal(selection.value,'gate');assert.equal(motion.checked,false);
 const css=readFileSync('dist/assets/styles.css','utf8');assert.doesNotMatch(css,/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/);
 assert.match(css,/data-theme-effect=signal[^]*?animation:ts-field/);assert.match(css,/data-motion=off[^]*?animation:none!important/);
 for(const p of paths){const page=readFileSync(p,'utf8');assert.match(page,/class="theme-shutter" aria-hidden="true"/);assert.match(page,/class="site-settings" hidden/);assert.doesNotMatch(page,/class="theme-preview"/);for(const id of ['signal','shutter','prism','gate','fade','none'])assert.match(page,new RegExp('<option value="'+id+'"'))}
});

test('mobile settings panel uses full header as containing block and stays closed when not selected',()=>{
 const css=readFileSync('dist/assets/styles.css','utf8');
 assert.match(css,/\.site-settings:not\(\[open\]\) \.settings-panel\{display:none\}/);
 assert.match(css,/\.site-settings\{position:static\}/);
 assert.match(css,/\.settings-panel\{top:calc\(100% \+ 6px\);right:16px;width:min\(306px,calc\(100% - 32px\)\)/);
});
test('mobile edge navigation hover highlight remains inside the wrapper',()=>{
 const css=readFileSync('dist/assets/styles.css','utf8');
 assert.match(css,/\.site-header nav a:first-child:before\{left:0\}/);
 assert.match(css,/\.site-header nav a:last-child:before\{right:0\}/);
});
