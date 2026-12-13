"""Exact asset snapshot smoke: browser decode, software WebGL pixels, GLB parser, and fallback."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright
BASE='http://127.0.0.1:8768'
Path('portfolio-screens').mkdir(exist_ok=True)
snapshot=json.loads(Path('dist/assets/space/acquired.json').read_text())
assert {x['id'] for x in snapshot['assets']}>={'nebula','night','stars','horizon'}
with sync_playwright() as p:
    with p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
        with browser.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce') as ctx:
            page=ctx.new_page()
            page.goto(BASE+'/')
            assert page.evaluate("document.querySelector('main').getBoundingClientRect().width >= innerWidth-25")
            page.locator('.galaxy-core').scroll_into_view_if_needed()
            page.wait_for_function("document.querySelector('.galaxy-core').dataset.coreRenderer==='webgl'",timeout=20000)
            assert page.locator('.galaxy-core').get_attribute('data-night')=='yes'
            assert page.locator('.galaxy-scene').get_attribute('data-horizon-renderer')=='webgl'
            assert page.locator('.galaxy-scene').get_attribute('data-spacecraft-renderer')=='gltf-sprite'
            assert page.locator('.spacecraft-sprite').count()==2
            assert page.evaluate("()=>{const c=document.querySelector('.horizon-render');const d=c.getContext('2d').getImageData(640,200,1,1).data;return d[3]>0&&Math.max(...d.slice(0,3))>0}")
            assert page.evaluate("document.querySelector('.featured-grid').getBoundingClientRect().top < innerHeight")
            rgba=page.evaluate("""()=>{const c=document.querySelector('.core-render');const gl=c.getContext('webgl2');const b=new Uint8Array(4);gl.readPixels(128,128,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);return Array.from(b)}""")
            assert rgba[3]>0 and max(rgba[:3])>0,rgba
            imgs=page.evaluate("""async names=>Promise.all(names.map(async n=>{const im=new Image();im.src='/assets/space/'+n;await im.decode();return [n,im.naturalWidth,im.naturalHeight]}))""",[x['file'] for x in snapshot['assets']])
            assert all(x[1]>0 and x[2]>0 for x in imgs),imgs
            model=page.evaluate("""async()=>{const {GLTFLoader}=await import('/assets/space/vendor/loaders/GLTFLoader.js');const m=await new GLTFLoader().loadAsync('/assets/space/tdrs.glb');let count=0;m.scene.traverse(o=>{if(o.isMesh)count++});return count}""")
            assert model>0,model
            page.mouse.move(10,10)
            page.wait_for_function("Number(document.querySelector('.galaxy').dataset.frame)>4")
            page.locator('.galaxy-motion').click()
            assert page.locator('.galaxy').get_attribute('data-motion')=='paused'
            page.screenshot(path='portfolio-screens/phase2-cinematic-desktop.png',full_page=True)
            print('PHASE2_RENDER '+json.dumps({'renderer':'software WebGL2','pixel_rgba':rgba,'images':imgs,'satellite_meshes':model}))
        with browser.new_context(viewport={'width':390,'height':844},java_script_enabled=False) as ctx:
            page=ctx.new_page();page.goto(BASE+'/')
            assert page.locator('.core-texture').is_visible()
            assert page.locator('.galaxy-scene').get_attribute('data-horizon-renderer')=='photo-css'
            assert page.locator('.galaxy-scene').get_attribute('data-spacecraft-renderer')=='vector'
            assert page.locator('.galaxy-core').get_attribute('data-core-renderer')=='texture-css'
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            print('PHASE1_FALLBACK PASS')
