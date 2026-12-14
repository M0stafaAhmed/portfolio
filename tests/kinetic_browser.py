"""Browser-level release regression for the canonical MA / SIGNAL site."""
import json
import os
import statistics
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = os.environ.get("PORTFOLIO_TEST_URL", "http://127.0.0.1:8767")
ENGINE = os.environ.get("PORTFOLIO_BROWSER", "chromium")
IDS = ["0xfieldbook","pwnref","testcraft","linux","zsh","ceh","pdf-extractor","nyx","nyx-decision-model","alice-cognitive-architecture","thinking-framework","agent-workflow","alice-local-integration","alice-world-simulation","ai-traffic-systems","tokens-saver","logspire"]
ROUTES = ["/","/expertise/","/projects/","/experience/","/contact/","/credits/","/404.html"] + ["/projects/"+x+"/" for x in IDS]
OUT = Path("portfolio-browser-results")
OUT.mkdir(exist_ok=True)
results = []
timings = []
with sync_playwright() as pw:
    browser = getattr(pw, ENGINE).launch()
    for width in [390, 768, 1366]:
        for theme in ["dark", "light"]:
            context = browser.new_context(viewport={"width": width, "height": 850})
            context.add_init_script(f"""if(location.origin!=='null'){{localStorage.setItem('atlas-theme','{theme}');localStorage.setItem('ma-motion','off')}}""")
            page = context.new_page()
            for path in ROUTES:
                response = page.goto(BASE+path, wait_until="load")
                assert response and response.ok, (ENGINE,width,theme,path,response.status if response else None)
                page.locator(".site-settings").wait_for(state="visible")
                page.evaluate("document.fonts.ready")
                geometry = page.evaluate("""() => ({width: innerWidth, client: document.documentElement.clientWidth, scroll:document.documentElement.scrollWidth, theme:document.documentElement.dataset.theme, heading:document.querySelector('h1')?.textContent, motion:document.documentElement.dataset.motion})""")
                assert geometry["width"] == width and geometry["scroll"] <= geometry["client"]+1, (path,geometry)
                assert geometry["theme"] == theme and geometry["heading"] and geometry["motion"] == "off", (path,geometry)
                assert page.locator("nav[aria-label=Primary]").count() == 1
                page.locator(".site-settings summary").click()
                panel = page.locator(".settings-panel").bounding_box()
                assert panel and panel["x"] >= -1 and panel["x"]+panel["width"] <= geometry["client"]+1, (path,panel,geometry)
                page.keyboard.press("Escape")
                assert not page.locator(".site-settings").evaluate("(x)=>x.open"), path
                results.append({"width":width,"theme":theme,"path":path})
            context.close()
    context = browser.new_context(viewport={"width":1366,"height":850})
    page = context.new_page()
    page.goto(BASE+"/",wait_until="load")
    page.get_by_role("button",name="Switch to light theme").click()
    page.locator("nav[aria-label=Primary]").get_by_role("link",name="Work",exact=True).click()
    page.locator("#project-grid").wait_for()
    assert page.locator("html").get_attribute("data-theme") == "light"
    page.get_by_role("button",name="AI / ML").click()
    assert page.locator("#filter-result").inner_text() == "9 of 17 projects"
    page.get_by_role("searchbox").fill("impossible-release-query")
    assert page.locator("#empty").is_visible()
    page.get_by_role("searchbox").fill("decision model")
    assert page.locator("#filter-result").inner_text() == "1 of 17 projects"
    page.get_by_role("link",name="NYX — Trained Decision Model",exact=True).click()
    page.wait_for_url("**/projects/nyx-decision-model/")
    page.locator("h1").wait_for()
    assert page.locator("h1").inner_text() == "NYX — Trained Decision Model"
    page.locator("nav[aria-label=Primary]").get_by_role("link",name="Home",exact=True).click()
    page.locator(".kinetic-hero").wait_for()
    assert page.locator("html").get_attribute("data-theme") == "light"
    page.locator(".site-settings summary").click()
    page.locator("#theme-transition").select_option("prism")
    page.locator("#site-motion").uncheck()
    assert page.locator("html").get_attribute("data-motion") == "off"
    page.reload(wait_until="load")
    assert page.locator("#theme-transition").input_value() == "prism" and not page.locator("#site-motion").is_checked()
    assert page.locator(".ambient-signal").evaluate("(x)=>getComputedStyle(x).animationName") == "none"
    # Serial same-context repeated load observations. Not a GPU/FPS benchmark.
    for path in ["/","/projects/","/projects/nyx-decision-model/"]:
        for _ in range(3):
            page.goto(BASE+path,wait_until="load")
            timing=page.evaluate("""() => {const n=performance.getEntriesByType('navigation')[0];return {dcl:n.domContentLoadedEventEnd,duration:n.duration,transfer:n.transferSize}}""")
            timings.append({"path":path,**timing})
    context.close()
    browser.close()
(OUT/f"{ENGINE}.json").write_text(json.dumps({"engine":ENGINE,"checks":results,"timings":timings,"medianDCL":statistics.median(x["dcl"] for x in timings)},indent=2))
print(f"{ENGINE}: {len(results)} page/viewport/theme observations passed; settings, navigation, search, persistence passed.")
