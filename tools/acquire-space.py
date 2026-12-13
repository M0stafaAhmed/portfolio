"""Acquire only reviewed image URLs; emit bounded, verified static WebP files.
No downloads are executed as code. No repository credentials are used here."""
import hashlib, io, json, subprocess, tempfile
from pathlib import Path
from PIL import Image
Image.MAX_IMAGE_PIXELS=40_000_000
manifest=json.loads(Path('site/space/manifest.json').read_text())
out=Path('asset-stage');out.mkdir(exist_ok=True)
def sha(b): return hashlib.sha256(b).hexdigest()
def optimize(source, spec):
    with Image.open(io.BytesIO(source)) as im:
        if im.format not in ('JPEG','PNG','WEBP'): raise ValueError('unexpected image format')
        if im.width*im.height>40_000_000 or min(im.size)<64: raise ValueError('unexpected image size')
        if im.width<spec.get('minWidth',64): raise ValueError('source below minimum resolution')
        im.load(); im=im.convert('RGB')
        im.thumbnail((spec['maxWidth'],spec['maxWidth']),Image.Resampling.LANCZOS)
        for q in (94,90,86,82,74,66,58,50):
            dest=io.BytesIO(); im.save(dest,'WEBP',quality=q,method=5)
            if len(dest.getvalue())<=spec['maxBytes']: return dest.getvalue(),im.size
        raise ValueError('optimized image exceeds budget')
assets=[];errors=[]
previous=Path('site/space/acquired.json')
prior={a['id']:a for a in json.loads(previous.read_text()).get('assets',[])} if previous.exists() else {}
for spec in manifest['candidates']:
    try:
        old=prior.get(spec['id'])
        if old and old['url']==spec['url'] and old['file']==spec['file']:
            data=(Path('site/space')/old['file']).read_bytes()
            if sha(data)==old['sha256'] and len(data)==old['bytes']<=spec['maxBytes']:
                (out/spec['file']).write_bytes(data); assets.append(old); print('REUSED '+json.dumps(old),flush=True); continue
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)/'source.bin'
            subprocess.run(['curl','--fail','--silent','--show-error','--location','--proto','=https','--proto-redir','=https','--max-filesize','40000000','--connect-timeout','12','--max-time','90','--retry','1','--output',str(p),spec['url']],check=True)
            source=p.read_bytes()
        data,size=optimize(source,spec)
        (out/spec['file']).write_bytes(data)
        record={'id':spec['id'],'file':spec['file'],'url':spec['url'],'source_sha256':sha(source),'sha256':sha(data),'bytes':len(data),'width':size[0],'height':size[1]}
        assets.append(record);print('ACQUIRED '+json.dumps(record),flush=True)
    except Exception as e:
        errors.append({'id':spec['id'],'error':str(e)[:240]});print('BLOCKED '+json.dumps(errors[-1]),flush=True)
(out/'acquired.json').write_text(json.dumps({'assets':assets,'errors':errors},indent=2)+'\n')
if not assets: raise SystemExit('No external image acquired; keep prior snapshot intact')
