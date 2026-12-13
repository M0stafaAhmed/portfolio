"""Visual evidence of the independent recovery scene, not acceptance of artistic quality."""
import base64,json
from pathlib import Path
from playwright.sync_api import sync_playwright
BASE='http://127.0.0.1:8770'
out=Path('scene-evidence');out.mkdir(exist_ok=True)
with sync_playwright() as p:
    with p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
        for width,height in [(1448,1086),(1337,654),(390,844)]:
            with browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce',device_scale_factor=1) as ctx:
                page=ctx.new_page();errors=[]
                page.on('pageerror',lambda e: errors.append(str(e)))
                page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
                page.goto(BASE+'/scene-lab/')
                page.wait_for_function("document.querySelector('.stage').dataset.sceneEngine==='webgl'",timeout=25000)
                page.wait_for_function("Number(document.querySelector('.stage').dataset.frame)>5",timeout=25000)
                assert page.locator('.stage').get_attribute('data-motion')=='running'
                page.wait_for_function("document.querySelector('.stage').dataset.spacecraft==='gltf'",timeout=25000)
                assert page.locator('.boot-indicator').is_hidden()
                if json.loads(Path('site/space/acquired.json').read_text()).get('assets') and any(a['id']=='night-hd' for a in json.loads(Path('site/space/acquired.json').read_text())['assets']):
                    page.wait_for_function("Number(document.querySelector('.stage').dataset.nightResolution.split('x')[0])>=8000",timeout=40000)
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                projection=json.loads(page.locator('.stage').get_attribute('data-projection'))
                assert 2.2<=projection['ratio']<=2.8,projection
                assert projection['minY']>=0 and projection['maxY']<=page.locator('.stage').bounding_box()['height'],projection
                if width>=1000: assert projection['coreDiameter']>=125,projection
                print('PROJECTION '+json.dumps(projection),flush=True)
                # Fixed labels must not move, even though the beacons and their links do.
                anchors=page.locator('[data-node]').evaluate_all("(els)=>els.map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})")
                initial=page.locator('[data-marker="security"]').get_attribute('style')
                connector=page.locator('[data-connector="security"]').get_attribute('d')
                sky=page.locator('.nebula.left')
                initial_sky=sky.evaluate("e=>getComputedStyle(e).transform")
                page.wait_for_function("initial=>document.querySelector('[data-marker=security]').getAttribute('style')!==initial",arg=initial)
                page.wait_for_function("initial=>document.querySelector('[data-connector=security]').getAttribute('d')!==initial",arg=connector)
                page.wait_for_function("initial=>getComputedStyle(document.querySelector('.nebula.left')).transform!==initial",arg=initial_sky)
                final=page.locator('[data-node]').evaluate_all("(els)=>els.map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})")
                assert all(abs(a-b)<0.1 for x,y in zip(anchors,final) for a,b in zip(x,y)),(anchors,final)
                assert page.locator('[data-node][data-side]').count()==0
                if width>620:
                    panel=page.locator('.hud.telemetry').bounding_box()
                    ai=page.locator('[data-node="ai"]').bounding_box()
                    assert ai['y']+ai['height']+6<=panel['y'],(ai,panel)

                assert sky.evaluate("e=>getComputedStyle(e).animationPlayState")=='running'
                assert page.locator('.sky-star').count()==64
                assert all(x>=0 and y>=0 and x+w<=width+1 for x,y,w,h in anchors),anchors
                print('FIXED_CALLSIGNS AND AMBIENT_MOTION PASS',flush=True)
                page.locator('.motion').click()
                assert page.locator('.stage').get_attribute('data-motion')=='paused'
                frame=page.locator('.stage').get_attribute('data-frame')
                page.wait_for_timeout(200)
                assert page.locator('.stage').get_attribute('data-frame')==frame
                assert sky.evaluate("e=>getComputedStyle(e).animationPlayState")=='paused'
                pixel=page.evaluate("""()=>{const c=document.querySelector('.space-canvas'),g=c.getContext('webgl2'),a=new Uint8Array(4);g.readPixels(Math.floor(c.width/2),Math.floor(c.height/2),1,1,g.RGBA,g.UNSIGNED_BYTE,a);return Array.from(a)}""")
                assert pixel[3]>0 and 0<max(pixel[:3])<70,pixel
                assert not errors,errors
                page.evaluate("window.scrollTo(0,0)")
                page.screenshot(path=str(out/f'{width}x{height}.png'),full_page=True)
                if width==1448:
                    shot=page.screenshot(type='jpeg',quality=67,full_page=False,scale='css')
                    data=base64.b64encode(shot).decode('ascii')
                    for i in range(0,len(data),3000):print('VISUAL_JPEG '+data[i:i+3000],flush=True)
                page.reload()
                page.wait_for_function("Number(document.querySelector('.stage').dataset.frame)>5",timeout=25000)
                assert page.locator('.stage').get_attribute('data-motion')=='running'
                print('SCENE_PROOF '+json.dumps({'viewport':[width,height],'pixel':pixel,'reduced_motion':'reduce','default_motion':'running','spacecraft':'gltf','night_resolution':page.locator('.stage').get_attribute('data-night-resolution'),'errors':errors}),flush=True)
        # Simulate a slow spacecraft fetch and verify first paint does not depend on it.
        with browser.new_context(viewport={'width':1337,'height':654},reduced_motion='reduce') as ctx:
            page=ctx.new_page()
            page.route('**/tdrs.glb',lambda route: route.abort())
            page.goto(BASE+'/scene-lab/')
            page.wait_for_function("Number(document.querySelector('.stage').dataset.frame)>5",timeout=25000)
            assert page.locator('.stage').get_attribute('data-spacecraft')=='placeholder'
            assert page.locator('.stage').get_attribute('data-motion')=='running'
            assert page.locator('.boot-indicator').is_hidden()
            assert page.locator('.photo-horizon').is_hidden()
            print('INDEPENDENT FIRST PAINT PASS',flush=True)
        with browser.new_context(java_script_enabled=False,viewport={'width':390,'height':844}) as ctx:
            page=ctx.new_page();page.goto(BASE+'/scene-lab/')
            assert page.locator('.fallback-core').is_visible()
            assert page.locator('[data-node]').count()==3
            assert page.locator('.motion').is_hidden()
            print('STATIC FALLBACK PASS',flush=True)
