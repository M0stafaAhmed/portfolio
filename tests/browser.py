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
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                page.locator('.theme').click()
                state=page.evaluate('document.documentElement.dataset.theme')
                page.get_by_role('link',name='Explore my work →').click()
                assert page.url.endswith('/projects/')
                assert page.evaluate('document.documentElement.dataset.theme')==state
                page.get_by_role('button',name='AI / ML',exact=True).click()
                assert page.locator('#project-grid .project:visible').count()==1
                page.locator('#project-search').fill('not-a-project')
                assert page.locator('#empty').is_visible()
                page.locator('#project-search').fill('')
                page.get_by_role('button',name='All',exact=True).click()
                assert page.locator('#project-grid .project:visible').count()==9
                page.get_by_role('link',name='0xFieldbook ↗').click()
                assert page.locator('h1').inner_text()=='0xFieldbook'
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert not errors, errors
            with browser.new_context(viewport=viewport,java_script_enabled=False) as ctx:
                page=ctx.new_page();page.goto(BASE+'/projects/')
                assert page.locator('#project-grid .project:visible').count()==9
                assert page.locator('.filters').is_hidden()
print('PASS: desktop and mobile, theme persistence, filter positive/negative, project navigation, no-JS content')
