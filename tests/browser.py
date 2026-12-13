from pathlib import Path
Path('portfolio-screens').mkdir(exist_ok=True)
from playwright.sync_api import sync_playwright
BASE='http://127.0.0.1:8767'
with sync_playwright() as p:
    with p.chromium.launch() as browser:
        for viewport in [{'width':1440,'height':900},{'width':390,'height':844}]:
            with browser.new_context(viewport=viewport, reduced_motion='reduce') as ctx:
                page=ctx.new_page()
                errors=[]
                page.on('pageerror',lambda e: errors.append(str(e)))
                page.goto(BASE+'/')
                assert page.locator('h1').is_visible()
                assert page.locator('.galaxy-core').is_visible()
                assert page.locator('.mission-panel').is_visible()
                assert page.locator('.featured-card').count()==4
                assert page.locator('[data-satellite]').count()==2
                page.screenshot(path=f'portfolio-screens/{viewport["width"]}-initial.png',full_page=True)
                page.wait_for_function("Number(document.querySelector('.galaxy').dataset.frame)>2")
                assert page.locator('.galaxy-motion').is_visible()
                page.locator('.galaxy-motion').click()
                assert page.locator('.galaxy').get_attribute('data-motion')=='paused'
                page.reload()
                assert page.locator('.galaxy').get_attribute('data-motion')=='paused'
                assert page.evaluate("document.querySelector('main').getBoundingClientRect().width >= innerWidth - 25")
                assert page.locator('.asset-credit').count()==0
                assert page.locator('footer a[href="/credits/"]').count()==1
                credits=ctx.new_page()
                credits.goto(BASE+'/credits/')
                assert credits.locator('.asset-credit').is_visible()
                credits.close()
                assert page.evaluate("async()=>{const {GLTFLoader}=await import('/assets/space/vendor/loaders/GLTFLoader.js');const model=await new GLTFLoader().loadAsync('/assets/space/tdrs.glb');return model.scene.children.length>0}")
                assert page.locator('.galaxy-core').get_attribute('data-core-renderer') in ('texture-css','webgl')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                page.locator('.theme').click()
                state=page.evaluate('document.documentElement.dataset.theme')
                page.screenshot(path=f'portfolio-screens/{viewport["width"]}-switched.png',full_page=True)
                page.get_by_role('link',name='Explore my work',exact=True).click()
                assert page.url.endswith('/projects/')
                assert page.evaluate('document.documentElement.dataset.theme')==state
                page.get_by_role('button',name='AI / ML',exact=True).click()
                assert page.locator('#project-grid .project:visible').count()==1
                page.locator('#project-search').fill('not-a-project')
                assert page.locator('#empty').is_visible()
                page.locator('#project-search').fill('')
                page.get_by_role('button',name='All',exact=True).click()
                assert page.locator('#project-grid .project:visible').count()==9
                page.get_by_role('link',name='0xFieldbook',exact=True).click()
                assert page.locator('h1').inner_text()=='0xFieldbook'
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert not errors, errors
            with browser.new_context(viewport=viewport,java_script_enabled=False) as ctx:
                page=ctx.new_page();page.goto(BASE+'/projects/')
                assert page.locator('#project-grid .project:visible').count()==9
                assert page.locator('.filters').is_hidden()
        with browser.new_context(viewport={'width':1440,'height':900},reduced_motion='no-preference') as ctx:
            page=ctx.new_page();page.goto(BASE+'/')
            page.wait_for_function("Number(document.querySelector('.galaxy').dataset.frame)>4")
            start=page.locator('.planet-security').get_attribute('style')
            sat=page.locator('[data-satellite="0"]').get_attribute('transform')
            page.wait_for_function("sat=>document.querySelector('[data-satellite=\"0\"]').getAttribute('transform')!==sat",arg=sat)
            page.wait_for_function("start=>document.querySelector('.planet-security').getAttribute('style')!==start",arg=start)
            page.locator('.galaxy-motion').click()
            assert page.locator('.galaxy').get_attribute('data-motion')=='paused'
            before=page.locator('.galaxy').get_attribute('data-frame');page.wait_for_timeout(250)
            assert page.locator('.galaxy').get_attribute('data-frame')==before
            page.locator('.galaxy-motion').click()
            page.wait_for_function("before=>Number(document.querySelector('.galaxy').dataset.frame)>Number(before)",arg=before)
            page.locator('.galaxy-motion').click()
            page.locator('.planet-security').click()
            assert page.url.endswith('/expertise/#security')
print('PASS: desktop and mobile, theme persistence, filter positive/negative, project navigation, no-JS content')
