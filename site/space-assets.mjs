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
lines.push('Spacecraft model: '+link(manifest.pinned[1].source,'NASA 3D Resources — TDRS')+' ('+link(manifest.pinned[1].licenseUrl,'NASA media guidelines')+'); used in the conceptual scene.');
return '<div class="asset-credit" aria-label="Astronomical imagery credits">'+'<ul>'+lines.map(line=>'<li>'+line+'</li>').join('')+'</ul>'+'<span>Independent portfolio; no agency endorsement.</span></div>'}
export function config(){return {night:selected.has('night'),model:'/assets/space/tdrs.glb'}}
export async function copySpaceAssets(){
 let files=[...manifest.pinned.map(x=>x.file),...Array.from(selected.values(),x=>x.file),'manifest.json'];if(existsSync(root+'/acquired.json'))files.push('acquired.json');
 for(const file of files){const p=join(dest,file);await mkdir(dirname(p),{recursive:true});await copyFile(join(root,file),p)}
 let css=':root{'+[...selected.values()].map(a=>'--asset-'+a.id+':url("/assets/space/'+a.file+'")').join(';')+'}\n';
 await writeFile('dist/assets/space-assets.css',css);
 console.log('SPACE_ASSETS '+JSON.stringify({pinned:manifest.pinned.length,acquired:[...selected.keys()]}));
}
