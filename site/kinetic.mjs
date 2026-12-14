const lines={
security:'<path d="M24 5 43 13v16c0 10-9 17-19 22C14 46 5 39 5 29V13Z"/><path d="m15 27 6 6 12-14"/>',
systems:'<path d="m24 4 20 12-20 12L4 16 24 4Zm0 24v21m20-33v22L24 50 4 38V16"/><path d="m4 27 20 12 20-12"/>',
ai:'<path d="m24 4 18 12v22L24 50 6 38V16Z M24 4v23m-18-11 18 11 18-11M6 38l18-11 18 11M24 27v23"/><circle cx="24" cy="27" r="4" fill="currentColor"/>'
};
export const mark=d=>'<svg viewBox="0 0 48 54" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+lines[d]+'</svg>';
export const arrow=()=>'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4"/></svg>';
export const brandMark=()=>'<svg class="brand-glyph" viewBox="0 0 80 44" fill="none" aria-hidden="true"><path d="M4 39V5l19 19L42 5v34M48 39 63 5l15 34M54 25h18" stroke="currentColor" stroke-width="6" stroke-linejoin="bevel"/></svg>';
const diagrams={
'nyx':['LOCAL MODEL','INFERENCE','EVALUATION'],
'nyx-decision-model':['LABELED PAIRS','FINE-TUNING','RANKING'],
'alice-cognitive-architecture':['CONTEXT','STATE MODEL','REVIEW'],
'thinking-framework':['DOMAINS','METHODS','RETRIEVAL'],
'agent-workflow':['TASK','CONTEXT','VERIFICATION'],
'alice-local-integration':['LOCAL RUNTIME','MESSAGE','RECEIPT'],
'alice-world-simulation':['TICK','STATE','EVENT LOG'],
'ai-traffic-systems':['VISION','VEHICLE','RECORD'],
'0xfieldbook':['FIELD NOTES','INDEX','SEARCH'],
'pwnref':['REFERENCE','CATALOG','PLAYBOOKS'],
'testcraft':['LEARN','PRACTICE','PROGRESS'],
'linux':['FOUNDATION','ADMIN','SPECIALISTS'],
'zsh':['FUNDAMENTALS','SCRIPTING','MASTERY'],
'ceh':['CURRICULUM','TOPICS','PROGRESS'],
'pdf-extractor':['PDF','EMBEDDED IMAGE','ORIGINAL BYTES'],
'tokens-saver':['CONTEXT','SELECTIVE RETRIEVAL','HANDOFF'],
'logspire':['LOG SOURCES','FILTER','CONTEXT']
};
const diagramsPaths={
'nyx':'<rect x="110" y="30" width="100" height="91" rx="8"/><path d="M122 43h76v35h-76zM129 60h13l7-7 12 14 9-7h18M122 89h76M128 101h8m12 0h8m12 0h8m12 0h8"/>',
'nyx-decision-model':'<path d="M105 40h28m-28 24h28m-28 24h28m0-48 37 24m-37 0h37m-37 24 37-24m0 0 35-24m-35 24h35m-35 0 35 24"/><g fill="currentColor"><circle cx="133" cy="40" r="4"/><circle cx="133" cy="64" r="4"/><circle cx="133" cy="88" r="4"/><circle cx="170" cy="64" r="5"/><circle cx="205" cy="40" r="4"/><circle cx="205" cy="64" r="4"/><circle cx="205" cy="88" r="4"/></g><path d="M105 111h110" stroke-dasharray="3 5"/>',
'alice-cognitive-architecture':'<path d="M160 30 201 53v46l-41 23-41-23V53Z M160 30v46l41 23M119 53l41 23v46M160 76l41-23m-41 23-41 23"/><circle cx="160" cy="76" r="8"/><circle cx="160" cy="30" r="3" fill="currentColor"/><circle cx="201" cy="53" r="3" fill="currentColor"/>',
'thinking-framework':'<rect x="139" y="27" width="42" height="23" rx="3"/><path d="M160 50v16M115 66h90m-90 0v13m45-13v13m45-13v13"/><rect x="100" y="79" width="30" height="25" rx="3"/><rect x="145" y="79" width="30" height="25" rx="3"/><rect x="190" y="79" width="30" height="25" rx="3"/><path d="M117 106v14m43-14v14m45-14v14"/>',
'agent-workflow':'<rect x="100" y="45" width="35" height="55" rx="4"/><rect x="143" y="45" width="35" height="55" rx="4"/><rect x="186" y="45" width="35" height="55" rx="4"/><path d="M135 72h8m35 0h8m-78-14h18m-18 10h18m33 1h10m25 8 7 7 15-18"/>',
'alice-local-integration':'<rect x="99" y="44" width="47" height="44" rx="5"/><rect x="174" y="44" width="47" height="44" rx="5"/><path d="M111 98h24m51 0h24M122 89v9m76-9v9M146 58h28m-7-6 7 6-7 6m7 14h-28m7-6-7 6 7 6"/>',
'alice-world-simulation':'<path d="m110 70 50-29 50 29-50 29-50-29Zm0 0v25l50 29 50-29V70m-50 29v25M135 56l50 29m0-29-50 29M160 41v-17"/><circle cx="160" cy="24" r="4" fill="currentColor"/>',
'ai-traffic-systems':'<rect x="109" y="37" width="102" height="76" rx="5"/><path d="M122 50h11m-11 0v11m76-11h-11m11 0v11M122 100v-11m0 11h11m65 0h-11m11 0v-11M132 83l10-22h36l10 22v9h-56zM138 78h44"/><circle cx="143" cy="89" r="4"/><circle cx="177" cy="89" r="4"/>',
'0xfieldbook':'<path d="M118 28h45l18 18v74h-63zM163 28v18h18M127 59h43m-43 10h34m-34 10h42"/><circle cx="192" cy="91" r="15"/><path d="m203 102 15 15"/>',
'pwnref':'<rect x="114" y="29" width="92" height="88" rx="6"/><path d="M114 48h92m-69 0v69M147 64h47m-47 15h39m-39 15h44"/>',
'testcraft':'<path d="M104 78h32l16-18 18 34 17-24h31"/><circle cx="104" cy="78" r="7"/><circle cx="218" cy="70" r="7"/><path d="M136 112h54M136 40h54" stroke-dasharray="4 4"/>',
'linux':'<rect x="109" y="32" width="102" height="82" rx="6"/><path d="m130 55 16 15-16 15m29 0h27M109 45h102"/>',
'zsh':'<path d="M117 37h86l-86 78h86M110 28h100M110 124h100"/><path d="M126 52h54m-39 28h44" opacity=".45"/>',
'ceh':'<rect x="111" y="34" width="98" height="80" rx="5"/><path d="M111 54h98m-78 0v60m10-43h53m-53 14h40m-40 14h45"/>',
'pdf-extractor':'<path d="M105 38h46l15 15v61h-61zM151 38v15h15M177 59h43v43h-43zM183 92l11-14 9 9 8-15 9 18"/><circle cx="189" cy="70" r="4"/>',
'tokens-saver':'<path d="M99 42h120l-46 45v29l-27-9V87z"/><path d="M111 52h96m-84 11h72" opacity=".55"/>',
'logspire':'<path d="M108 39h104v73H108zM118 94l15-10 15 5 15-29 15 20 16-8 10-18M108 50h104"/>'
};
export function artwork(p){
const stages=diagrams[p.id]??['INPUT','SYSTEM','OUTCOME'];
return '<div class="project-art '+p.domain+' art-'+p.id+'" aria-hidden="true"><svg viewBox="0 0 320 152" fill="none" preserveAspectRatio="xMidYMid meet"><defs><pattern id="g-'+p.id+'" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="currentColor" opacity=".1"/></pattern></defs><rect width="320" height="152" fill="url(#g-'+p.id+')"/><g stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path opacity=".25" d="M0 76H91m138 0H320M40 22H93v18M227 114v14h53"/><path class="art-signal" d="M0 76H91m138 0H320" stroke-dasharray="5 15"/><g class="diagram-shape">'+(diagramsPaths[p.id]??'<rect x="110" y="32" width="100" height="88" rx="8"/>')+'</g><circle cx="95" cy="76" r="4" fill="currentColor"/><circle cx="225" cy="76" r="4" fill="currentColor"/></g></svg><span class="art-caption">'+stages.join(' <i></i> ')+'</span></div>';
}
export function ambient(){
return '<div class="ambient" aria-hidden="true"><svg viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice"><defs><pattern id="ambient-grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="currentColor" stroke-width=".65" opacity=".16"/></pattern><linearGradient id="ambient-gradient"><stop stop-color="#8d5eff"/><stop offset=".55" stop-color="#24d6e4"/><stop offset="1" stop-color="#eb587e"/></linearGradient></defs><rect width="1400" height="900" fill="url(#ambient-grid)"/><g stroke="url(#ambient-gradient)" fill="none" stroke-width="1.4"><path opacity=".2" d="M-15 160H220l120 120h450l120-120h510M-10 660H200l90-90h640l100 100h380"/><path class="ambient-signal" d="M-15 160H220l120 120h450l120-120h510M-10 660H200l90-90h640l100 100h380" stroke-dasharray="75 1200" opacity=".8"/></g></svg></div>';
}
export function heroVisual(){
const ribbons=Array.from({length:25},(_,i)=>'<path d="M'+(15+i*4)+' '+(292+i*1.6)+' C'+(135+i*5)+' '+(342-i*5)+' '+(284-i*3)+' '+(48+i*4)+' '+(545-i*2)+' '+(30+i*6)+'" opacity="'+(.14+i*.026)+'"/>').join('');
return '<div class="identity-visual" data-tilt><div class="visual-top"><span>MA / SIGNAL ARCHITECTURE</span><span>01<span class="signal-dot"></span></span></div><svg class="kinetic-art" viewBox="0 0 560 370" fill="none" aria-hidden="true"><defs><linearGradient id="ribbon"><stop stop-color="#9b61ff"/><stop offset=".47" stop-color="#2ed7e6"/><stop offset="1" stop-color="#f45b91"/></linearGradient><linearGradient id="ma-fill" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#7d49e7"/><stop offset=".57" stop-color="#46d4e6"/><stop offset="1" stop-color="#ed74ae"/></linearGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="currentColor" opacity=".11"/></pattern><filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs><rect x="18" y="15" width="524" height="340" fill="url(#grid)"/><g class="ribbon-lines" stroke="url(#ribbon)" stroke-width="1.3">'+ribbons+'</g><g class="wire-layout" stroke="currentColor" opacity=".25" stroke-width="1"><path d="M35 85h66l36 36v125l-34 34H35M525 85h-66l-36 36v125l34 34h68"/><path d="M280 42v48m0 195v48M80 185h50m300 0h50"/><path d="M114 105 280 45l166 60v160l-166 60-166-60Z" stroke-dasharray="4 6"/></g><g class="signal-track" stroke="url(#ribbon)" stroke-width="3" stroke-linecap="round"><path d="M35 85h66l36 36v125l-34 34H35M525 85h-66l-36 36v125l34 34h68" stroke-dasharray="23 480"/></g><g class="ma-monogram" transform="translate(102 102)"><path d="M18 154V6l66 73 66-73v148m30 0L254 6l73 148m-122-52H302" stroke="#835aff" stroke-opacity=".3" stroke-width="24" filter="url(#soft-glow)"/><path d="M18 154V6l66 73 66-73v148m30 0L254 6l73 148m-122-52H302" stroke="url(#ma-fill)" stroke-width="22" stroke-linejoin="bevel" stroke-linecap="square"/><path d="M24 148V23l60 66 60-66v125m54-4 56-117 57 117" stroke="#ffffff" stroke-opacity=".3" stroke-width="1.15" stroke-linejoin="bevel"/></g><g stroke="currentColor" opacity=".6"><path d="M25 27h14m-7-7v14M535 341h-14m7-7v14"/><circle cx="35" cy="85" r="3"/><circle cx="525" cy="280" r="3"/></g></svg><div class="visual-bottom"><span><i></i> SECURITY</span><span><i></i> SYSTEMS</span><span><i></i> AI RESEARCH</span></div></div>';
}
export function routeArt(k){
const paths={
'01 / DISCIPLINES':'<g class="route-shape"><path d="M110 75H170m0 0v-50h95m-95 50h95m-95 0v50h95"/><rect x="66" y="52" width="44" height="45" rx="5"/><rect x="265" y="10" width="42" height="30" rx="4"/><rect x="265" y="60" width="42" height="30" rx="4"/><rect x="265" y="110" width="42" height="30" rx="4"/></g>',
'02 / WORK':'<g class="route-shape"><rect x="95" y="14" width="180" height="114" rx="8"/><rect x="118" y="28" width="180" height="114" rx="8"/><path d="M118 43h180M134 58h90m-90 12h55m-55 15h130m-130 12h100"/></g>',
'03 / CAREER':'<g class="route-shape"><path d="M35 126h70V94h70V62h70V30h70"/><circle cx="105" cy="94" r="6"/><circle cx="175" cy="62" r="6"/><circle cx="245" cy="30" r="6"/></g>',
'04 / CONTACT':'<g class="route-shape"><path d="M25 76h60l16-26 20 58 20-85 20 103 18-50h136"/><circle cx="315" cy="76" r="9"/><circle cx="315" cy="76" r="20" opacity=".4"/></g>'
};
return '<div class="route-art" aria-hidden="true"><svg viewBox="0 0 350 150" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">'+(paths[k]??'<path d="M50 75h250M175 15v120M118 18l115 115M118 132 233 17"/>')+'</svg></div>';
}

/* Full-viewport interpretation of the existing MA / SIGNAL artwork.
   All paths are original geometry, with isolated IDs for the shared overlay. */
export function themeSignal(){
 const waves=Array.from({length:23},(_,i)=>`<path d="M-90 ${530+i*8} C 155 ${690-i*7}, 365 ${600-i*13}, 610 ${335+i*2} S 1000 ${65+i*7}, 1510 ${135+i*9}" opacity="${(.27+i*.023).toFixed(2)}"/>`).join('');
 return `<div class="theme-signal" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><linearGradient id="ts-spectrum"><stop stop-color="#9b61ff"/><stop offset=".48" stop-color="#2ed7e6"/><stop offset="1" stop-color="#f45b91"/></linearGradient><pattern id="ts-grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" stroke="currentColor" stroke-width=".75" opacity=".19"/></pattern></defs><rect width="1440" height="900" fill="url(#ts-grid)"/><g class="ts-waves" stroke="url(#ts-spectrum)" stroke-width="2.1">${waves}</g><g class="ts-circuit" stroke="currentColor" stroke-width="1.4"><path d="M0 188h214l86 86h166l60 60h147m94 232h160l94 94h419M0 710h255l117-117h95m504-288h176l75-75h218M720 0v115l-116 116m116 669V785l116-116"/><path d="M405 450h90m450 0h90M720 208v58m0 368v58M410 286 720 162 1030 286v328L720 738 410 614Z" stroke-dasharray="6 9"/><g fill="currentColor"><circle cx="214" cy="188" r="4"/><circle cx="927" cy="566" r="4"/><circle cx="255" cy="710" r="4"/><circle cx="1147" cy="305" r="4"/></g></g><g class="ts-pulses" stroke="url(#ts-spectrum)" stroke-width="4" stroke-linecap="round" stroke-dasharray="38 1160"><path d="M0 188h214l86 86h166l60 60h147M767 566h160l94 94h419M0 710h255l117-117h95m504-288h176l75-75h218"/></g><g class="ts-monogram" stroke="url(#ts-spectrum)" stroke-width="30" stroke-linejoin="bevel"><path d="M535 555V335l92 106 92-106v220m48 0 103-220 103 220m-164-74h122"/></g></svg><div class="ts-label"><span>MA / SIGNAL ARCHITECTURE</span><span>THEME / RECALIBRATION <i></i></span></div></div>`;
}
