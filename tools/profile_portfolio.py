"""Repeatable Chromium lab measurements; no application changes or telemetry upload."""
import argparse, json, platform, statistics, time
from pathlib import Path
from playwright.sync_api import sync_playwright

INIT = """() => {
 const s = window.__profile = {fcp:null,lcp:null,shifts:[],long:[],frames:[]};
 for (const type of ['paint','largest-contentful-paint','layout-shift','longtask']) {
  try { new PerformanceObserver(list => {
   for(const e of list.getEntries()) {
    if(type==='paint' && e.name==='first-contentful-paint') s.fcp=e.startTime;
    if(type==='largest-contentful-paint') s.lcp=e.startTime;
    if(type==='layout-shift' && !e.hadRecentInput) s.shifts.push({t:e.startTime,v:e.value});
    if(type==='longtask') s.long.push(e.duration);
   }
  }).observe({type,buffered:true}); } catch(_) {}
 }
 window.__sampleFrames = ms => new Promise(resolve => {
  let start, prev; function tick(t) {
   if(start===undefined) start=t;
   if(prev!==undefined) s.frames.push(t-prev);
   prev=t; if(t-start<ms) requestAnimationFrame(tick); else resolve();
  } requestAnimationFrame(tick);
 });
}"""

def cls(shifts):
    best = total = 0; start = prev = None
    for e in shifts:
        t, v = e['t'], e['v']
        if start is None or t-prev >= 1000 or t-start >= 5000:
            start, total = t, 0
        total += v; prev = t; best = max(best, total)
    return best

def main():
    p=argparse.ArgumentParser(); p.add_argument('url'); p.add_argument('--revision', required=True)
    p.add_argument('--runs', type=int, default=5); p.add_argument('--window-ms', type=int, default=3000)
    p.add_argument('--executable'); p.add_argument('--output', default='portfolio-profile.json'); a=p.parse_args()
    if a.runs<1 or a.window_ms<1000: p.error('runs >= 1; window-ms >= 1000')
    result={'url':a.url,'revision_label':a.revision,'os':platform.platform(),'runs':a.runs,'idle_window_ms':a.window_ms,'samples':[]}
    with sync_playwright() as pw:
        kwargs={'headless':True}; kwargs.update({'executable_path':a.executable} if a.executable else {})
        with pw.chromium.launch(**kwargs) as browser:
            result['chromium']=browser.version
            for name, viewport in [('desktop',{'width':1440,'height':900}),('mobile-emulated',{'width':390,'height':844})]:
                for run in range(a.runs):
                    with browser.new_context(viewport=viewport,device_scale_factor=1,is_mobile=name!='desktop',has_touch=name!='desktop') as ctx:
                        page=ctx.new_page(); page.add_init_script('('+INIT+')()'); cdp=ctx.new_cdp_session(page); cdp.send('Performance.enable')
                        for cache in ('cold','warm'):
                            row={'viewport':name,'run':run+1,'cache':cache}
                            try:
                                response=page.goto(a.url,wait_until='load',timeout=30000) if cache=='cold' else page.reload(wait_until='load',timeout=30000)
                                if response is None or not response.ok: raise RuntimeError('navigation failed')
                                before={m['name']:m['value'] for m in cdp.send('Performance.getMetrics')['metrics']}
                                page.evaluate('(ms)=>window.__sampleFrames(ms)',a.window_ms)
                                after={m['name']:m['value'] for m in cdp.send('Performance.getMetrics')['metrics']}
                                data=page.evaluate("""() => ({...window.__profile, nav:performance.getEntriesByType('navigation')[0].toJSON(), resources:performance.getEntriesByType('resource').map(e=>({transfer:e.transferSize,decoded:e.decodedBodySize}))})""")
                                frames=sorted(data['frames']); nav=data['nav']; resources=data['resources']
                                row.update(status='ok',http=response.status,fcp_ms=data['fcp'],lcp_ms=data['lcp'],cls=cls(data['shifts']),load_ms=nav['loadEventEnd'],long_tasks=len(data['long']),long_task_ms=sum(data['long']),raf_p95_ms=frames[min(len(frames)-1,int(.95*len(frames)))] if frames else None,raf_mean_ms=statistics.mean(frames) if frames else None,transfer_reported_bytes=nav['transferSize']+sum(e['transfer'] for e in resources),heap_bytes=after.get('JSHeapUsedSize'),idle_task_ms=(after['TaskDuration']-before['TaskDuration'])*1000 if 'TaskDuration' in before and 'TaskDuration' in after else None)
                            except Exception as exc:
                                row.update(status='error',error=str(exc).splitlines()[0]); result['samples'].append(row); break
                            result['samples'].append(row)
    Path(a.output).write_text(json.dumps(result,indent=2),encoding='utf-8'); print(a.output)
    return int(any(s['status']!='ok' for s in result['samples']))

if __name__=='__main__': raise SystemExit(main())
