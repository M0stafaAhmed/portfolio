import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dirname,join} from 'node:path';
const root='site/space', dest='dist/assets/space';
const manifest=JSON.parse(readFileSync(root+'/manifest.json','utf8'));
const recorded=existsSync(root+'/acquired.json')?JSON.parse(readFileSync(root+'/acquired.json','utf8')):{assets:[]};
const entries=recorded.assets;
if(!Array.isArray(entries)||new Set(entries.map(e=>e.id)).size!==entries.length)throw Error('Invalid acquired asset inventory');
const selected=new Map();
const gitHash=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
for(const a of manifest.pinned){const b=readFileSync(join(root,a.file));if(gitHash(b)!==a.sha)throw Error('Pinned asset mismatch: '+a.file)}
for(const entry of entries){const expected=manifest.candidates.find(c=>c.id===entry.id);if(!expected||entry.file!==expected.file||entry.url!==expected.url)throw Error('Unknown acquired asset');const b=readFileSync(join(root,entry.file));if(b.length!==entry.bytes||b.length>expected.maxBytes||createHash('sha256').update(b).digest('hex')!==entry.sha256)throw Error('Acquired asset mismatch: '+entry.file);selected.set(entry.id,expected)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,name)=>'<a href="'+esc(url)+'">'+esc(name)+'</a>';
export function credits(){let lines=['Earth texture: '+link(manifest.pinned[0].source,'Solar System Scope / INOVE')+' ('+link(manifest.pinned[0].licenseUrl,'CC BY 4.0')+'); tinted for the conceptual globe.'];
for(const a of selected.values()){lines.push(esc(a.id)+': '+link(a.source,a.credit)+' ('+link(a.licenseUrl,a.license)+'); '+esc(a.changes)+'.')}
return '<div class="asset-credit" aria-label="Astronomical imagery credits">'+lines.join(' · ')+'<span>Independent portfolio; no agency endorsement.</span></div>'}
export function config(){return {night:selected.has('night'),model:'/assets/space/tdrs.glb'}}
export async function copySpaceAssets(){
 let files=[...manifest.pinned.map(x=>x.file),...Array.from(selected.values(),x=>x.file),'manifest.json'];if(existsSync(root+'/acquired.json'))files.push('acquired.json');
 for(const file of files){const p=join(dest,file);await mkdir(dirname(p),{recursive:true});await copyFile(join(root,file),p)}
 let css='';
 if(selected.has('nebula'))css+='.home-page .atlas-home{background-image:linear-gradient(180deg,rgba(6,9,24,.72),rgba(8,10,27,.58) 58%,rgba(5,9,22,.85)),url("/assets/space/nebula.webp");background-size:cover;background-position:center 46%}\n';
 if(selected.has('stars'))css+='.galaxy-scene:before{content:"";position:absolute;inset:0;background:url("/assets/space/milky-way.webp") center/cover;opacity:.38;pointer-events:none;z-index:-1}\n';
 if(selected.has('horizon'))css+='.galaxy-scene:after{content:"";position:absolute;left:0;right:0;bottom:0;height:28%;background:url("/assets/space/earth-horizon.webp") center 49%/cover;mask-image:linear-gradient(transparent,#000 32%);z-index:-1;pointer-events:none}.earth-art{opacity:.36}\n';
 await writeFile('dist/assets/space-assets.css',css);
 console.log('SPACE_ASSETS '+JSON.stringify({pinned:manifest.pinned.length,acquired:[...selected.keys()]}));
}
