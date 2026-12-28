
"use strict";
const WALLPAPER=window.__WALLPAPER__;
/* ================= Ícones (SVG originais) ================= */
const P={
finder:'<circle cx="9" cy="10" r="1.6" fill="currentColor"/><circle cx="15" cy="10" r="1.6" fill="currentColor"/><path d="M7 15.5c1.6 1.7 3.3 2.5 5 2.5s3.4-.8 5-2.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M12 3v18" stroke="currentColor" stroke-width="1.2" opacity=".45"/>',
compass:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor"/>',
note:'<path d="M6 5h12M6 9.5h12M6 14h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
calc:'<path d="M7 6.5h10M7.5 11h.01M12 11h.01M16.5 11h.01M7.5 15h.01M12 15h.01M16.5 15h.01M7.5 19h.01M12 19h.01M16.5 19h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
cal:'<rect x="4" y="6" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
photos:'<g opacity=".9"><ellipse cx="12" cy="7" rx="3" ry="4.4" fill="#ff9f0a"/><ellipse cx="16.6" cy="10" rx="3" ry="4.4" fill="#ff375f" transform="rotate(60 16.6 10)"/><ellipse cx="16.6" cy="15" rx="3" ry="4.4" fill="#bf5af2" transform="rotate(120 16.6 15)"/><ellipse cx="12" cy="17.6" rx="3" ry="4.4" fill="#0a84ff"/><ellipse cx="7.4" cy="15" rx="3" ry="4.4" fill="#30d158" transform="rotate(60 7.4 15)"/><ellipse cx="7.4" cy="10" rx="3" ry="4.4" fill="#ffd60a" transform="rotate(120 7.4 10)"/></g>',
music:'<path d="M9 18.5V6l10-2v11.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="6.4" cy="18.5" r="2.7" fill="currentColor"/><circle cx="16.4" cy="15.5" r="2.7" fill="currentColor"/>',
term:'<path d="M5 7l5 5-5 5M12.5 17.5H19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
gear:'<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9L18 18M18 6l-2.1 2.1M8.1 15.9L6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
help:'<path d="M9.5 9.3A2.6 2.6 0 1 1 12 12.4V14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.4" r="1.3" fill="currentColor"/>',
trash:'<path d="M5 7h14M10 7V4.8A.8.8 0 0 1 10.8 4h2.4a.8.8 0 0 1 .8.8V7M7 7l.8 12.2A1.8 1.8 0 0 0 9.6 21h4.8a1.8 1.8 0 0 0 1.8-1.8L17 7M10.2 11v6M13.8 11v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
grid:'<rect x="4.5" y="4.5" width="6.4" height="6.4" rx="1.8" fill="currentColor"/><rect x="13.1" y="4.5" width="6.4" height="6.4" rx="1.8" fill="currentColor" opacity=".75"/><rect x="4.5" y="13.1" width="6.4" height="6.4" rx="1.8" fill="currentColor" opacity=".75"/><rect x="13.1" y="13.1" width="6.4" height="6.4" rx="1.8" fill="currentColor"/>',
folder:'<path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4.2l2 2.4h7.3a1.5 1.5 0 0 1 1.5 1.5v8.6a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z" fill="#4cc3ff"/><path d="M3.5 9.5h16.5v7.9a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z" fill="#7ad4ff"/>',
file:'<path d="M7 3.5h6.5L18 8v12a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7 3.5z" fill="#e8e8ec" stroke="#b9b9c2"/><path d="M13.5 3.5V8H18" fill="#c7c7cc"/>',
pdf:'<path d="M7 3.5h6.5L18 8v12a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7 3.5z" fill="#ff453a"/><path d="M13.5 3.5V8H18" fill="#c1271f"/><text x="12" y="17.5" font-size="5.4" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">PDF</text>',
img:'<rect x="4" y="5" width="16" height="14" rx="2" fill="#30d158"/><circle cx="9" cy="10" r="1.8" fill="#fff"/><path d="M4 17l5-5 3.5 3.5L16 12l4 4v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="#0a7a4a"/>',
audio:'<rect x="4" y="4" width="16" height="16" rx="3.5" fill="#fc5c7d"/><path d="M10 16.5v-7l6-1.2v6.4" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="8.2" cy="16.5" r="1.9" fill="#fff"/><circle cx="14.2" cy="14.7" r="1.9" fill="#fff"/>',
drive:'<rect x="3" y="8" width="18" height="9" rx="2" fill="#d8d8de" stroke="#a8a8b2"/><rect x="3" y="8" width="18" height="3.4" rx="1.6" fill="#f2f2f6"/><circle cx="17.6" cy="14.6" r="1.1" fill="#30d158"/>',
search:'<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
wifi:'<path d="M3.5 10a13 13 0 0 1 17 0M6.2 13.4a9 9 0 0 1 11.6 0M8.9 16.7a5 5 0 0 1 6.2 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="19.6" r="1.5" fill="currentColor"/>',
bt:'<path d="M7 8l10 8-5 4V4l5 4L7 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
plane:'<path d="M21 15.5v-2l-8-4.5V4.2a1.7 1.7 0 0 0-3.4 0V9L1.6 13.5v2l8-2.3v4.6l-2.3 1.6v1.5l3.9-1 3.9 1v-1.5l-2.3-1.6v-4.6z" fill="currentColor" transform="scale(.92) translate(1,0)"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="currentColor"/>',
sliders:'<path d="M5 8h9M18 8h1M5 16h3M12 16h7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="16" cy="8" r="2.4" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="10" cy="16" r="2.4" fill="none" stroke="currentColor" stroke-width="1.9"/>',
chevL:'<path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
chevR:'<path d="M9.5 5.5L16 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
reload:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.7 3.8v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
share:'<path d="M12 15V4M8 7.5L12 3.5l4 4M6 11H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
globe:'<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.4 12h17.2M12 3.4c2.6 2.5 3.9 5.4 3.9 8.6s-1.3 6.1-3.9 8.6c-2.6-2.5-3.9-5.4-3.9-8.6S9.4 5.9 12 3.4z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
clock:'<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
star:'<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z" fill="currentColor"/>',
home:'<path d="M4 11l8-7 8 7M6.5 9.5V20h11V9.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
doc:'<path d="M7 3.5h6.5L18 8v12a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7 3.5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 12.5h5M9.5 16h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
download:'<path d="M12 4v10M7.5 10.5L12 15l4.5-4.5M4.5 19.5h15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
expand:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
gridIco:'<rect x="4" y="4" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="13" y="4" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="4" y="13" width="7" height="7" rx="1.6" fill="currentColor"/><rect x="13" y="13" width="7" height="7" rx="1.6" fill="currentColor"/>',
listIco:'<path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4.8" cy="6" r="1.4" fill="currentColor"/><circle cx="4.8" cy="12" r="1.4" fill="currentColor"/><circle cx="4.8" cy="18" r="1.4" fill="currentColor"/>'
};
const svg=(name,cls)=>'<svg class="'+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(P[name]||P.globe)+'</svg>';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ================= Registro de apps ================= */
const APPS={
 finder:{name:'Arquivos',icon:'finder',cls:'ic-finder',w:860,h:540},
 browser:{name:'Navegador',icon:'compass',cls:'ic-browser',w:960,h:620},
 notes:{name:'Notas',icon:'note',cls:'ic-notes',w:760,h:520},
 calc:{name:'Calculadora',icon:'calc',cls:'ic-calc',w:320,h:500},
 calendar:{name:'Calendário',icon:'cal',cls:'ic-calendar',w:820,h:560},
 photos:{name:'Fotos',icon:'photos',cls:'ic-photos',w:860,h:580},
 music:{name:'Música',icon:'music',cls:'ic-music',w:720,h:560},
 terminal:{name:'Terminal',icon:'term',cls:'ic-terminal',w:720,h:460},
 settings:{name:'Ajustes',icon:'gear',cls:'ic-settings',w:820,h:560},
 help:{name:'Ajuda — usar na TV',icon:'help',cls:'ic-help',w:780,h:600},
 trash:{name:'Lixeira',icon:'trash',cls:'ic-trash',w:640,h:440},
 wiki:{name:'Wikipédia',icon:'globe',cls:'ic-web',w:900,h:620,url:'https://pt.wikipedia.org/wiki/USB-C'},
 maps:{name:'Mapas',icon:'globe',cls:'ic-web',w:900,h:600,url:'https://www.openstreetmap.org/export/embed.html?bbox=-47.12%2C-22.95%2C-46.95%2C-22.82&layer=mapnik'}
};
const DOCK=['finder','launchpad','browser','notes','calendar','photos','music','calc','terminal','settings'];
const state={z:10,windows:new Map(),focused:null,wallpaper:0,light:false,accent:'#0a84ff',
 wifi:true,bt:true,plane:false,focusMode:false,brightness:100,volume:70,customApps:{}};
function appDef(id){return APPS[id]||state.customApps[id]}
function appIcon(id){const a=appDef(id);const d=el('div','app-icon '+a.cls,svg(a.icon));return d}
function toast(title,body){const t=$('#toast');t.innerHTML='<b>'+esc(title)+'</b><p>'+esc(body)+'</p>';
 t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),5200)}

/* ================= Dock ================= */
function buildDock(){
 const dock=$('#dock');dock.innerHTML='';
 const ids=[...DOCK];
 state.windows.forEach((w,id)=>{if(!ids.includes(id)&&id!=='trash')ids.push(id)});
 ids.forEach(id=>{
  if(id==='launchpad'){
   const item=el('button','dock-item');item.dataset.app=id;item.setAttribute('aria-label','Apps');
   const ic=el('div','app-icon ic-launchpad',svg('grid'));item.append(ic,el('span','dock-tip','Apps'),el('span','dock-dot'));
   item.onclick=()=>toggleLaunchpad(true);dock.append(item);return;
  }
  const a=appDef(id);if(!a)return;
  const item=el('button','dock-item'+(state.windows.has(id)?' running':''));item.dataset.app=id;
  item.setAttribute('aria-label',a.name);
  item.append(appIcon(id),el('span','dock-tip',esc(a.name)),el('span','dock-dot'));
  item.onclick=()=>{item.classList.remove('bounce');void item.offsetWidth;
    if(!state.windows.has(id))item.classList.add('bounce');openApp(id)};
  item.oncontextmenu=e=>{e.preventDefault();showMenu(e.clientX,e.clientY,[
    {label:'Abrir '+a.name,fn:()=>openApp(id)},
    ...(state.windows.has(id)?[{label:'Minimizar',fn:()=>minimizeWin(id)},{label:'Fechar janela',fn:()=>closeWin(id)}]:[]),
    {sep:1},{label:'Ver todos os apps',fn:()=>toggleLaunchpad(true)}])};
  dock.append(item);
 });
 dock.append(el('div','dock-sep'));
 const tr=el('button','dock-item'+(state.windows.has('trash')?' running':''));tr.dataset.app='trash';
 tr.setAttribute('aria-label','Lixeira');
 tr.append(appIcon('trash'),el('span','dock-tip','Lixeira'),el('span','dock-dot'));
 tr.onclick=()=>openApp('trash');
 tr.oncontextmenu=e=>{e.preventDefault();showMenu(e.clientX,e.clientY,[
   {label:'Abrir Lixeira',fn:()=>openApp('trash')},{label:'Esvaziar Lixeira…',fn:emptyTrash}])};
 dock.append(tr);
}
/* magnificação do dock (mouse) */
$('#dock').addEventListener('mousemove',e=>{
 $$('#dock .dock-item .app-icon').forEach(ic=>{
  const r=ic.getBoundingClientRect(),cx=r.left+r.width/2;
  const d=Math.abs(e.clientX-cx),s=1+Math.max(0,0.55*(1-d/110));
  ic.style.transform='scale('+s.toFixed(3)+') translateY('+(-(s-1)*14).toFixed(1)+'px)';
 });
});
$('#dock').addEventListener('mouseleave',()=>$$('#dock .app-icon').forEach(ic=>ic.style.transform=''));

/* ================= Ícones da área de trabalho ================= */
function buildDeskIcons(){
 const wrap=$('#deskIcons');wrap.innerHTML='';
 const items=[
  {label:'iPhone de Dione',icon:'drive',fn:()=>openApp('finder')},
  {label:'Documentos',icon:'folder',fn:()=>{openApp('finder');setTimeout(()=>finderGo&&finderGo('Documentos'),60)}},
  {label:'Downloads',icon:'folder',fn:()=>{openApp('finder');setTimeout(()=>finderGo&&finderGo('Downloads'),60)}},
  {label:'Ajuda — TV',icon:'help',fn:()=>openApp('help')}
 ];
 items.forEach(it=>{
  const b=el('button','desk-icon',svg(it.icon)+'<span class="lbl">'+esc(it.label)+'</span>');
  b.onclick=()=>{$$('.desk-icon').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')};
  b.ondblclick=it.fn;
  let last=0;b.addEventListener('click',()=>{const n=Date.now();if(n-last<380)it.fn();last=n});
  wrap.append(b);
 });
}

/* ================= Relógio / widget ================= */
const DAYS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const DAYS_S=['dom.','seg.','ter.','qua.','qui.','sex.','sáb.'];
const MONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const MONTHS_S=['jan.','fev.','mar.','abr.','mai.','jun.','jul.','ago.','set.','out.','nov.','dez.'];
const pad=n=>String(n).padStart(2,'0');
function tickClock(){
 const d=new Date(),time=pad(d.getHours())+':'+pad(d.getMinutes());
 $('#mbClock').innerHTML='<span class="mb-date">'+DAYS_S[d.getDay()]+' '+d.getDate()+' de '+MONTHS_S[d.getMonth()]+'&nbsp;&nbsp;</span>'+time;
 $('#widget').innerHTML='<div class="w-day">'+DAYS[d.getDay()]+'</div><div class="w-num">'+d.getDate()+'</div>'+
  '<div class="w-sub">'+MONTHS[d.getMonth()]+' de '+d.getFullYear()+'</div>'+
  '<div class="w-clock">'+time+':'+pad(d.getSeconds())+' · Campinas</div>';
 $('#lkDate').textContent=DAYS[d.getDay()]+', '+d.getDate()+' de '+MONTHS[d.getMonth()];
 $('#lkTime').textContent=time;
}
$('#widget').onclick=()=>openApp('calendar');
$('#mbSearch').innerHTML=svg('search','mb-ico');
$('#mbWifi').innerHTML=svg('wifi','mb-ico');
$('#mbControl').innerHTML=svg('sliders','mb-ico');
function setBattery(level,charging){
 const pct=Math.round(level*100);
 $('#mbBattery').innerHTML='<span style="font-size:12px">'+pct+'%</span>'+
  '<svg class="mb-ico" viewBox="0 0 28 24" style="width:26px"><rect x="1.5" y="7" width="21" height="10" rx="3.2" fill="none" stroke="currentColor" opacity=".5"/><rect x="3.2" y="8.7" width="'+(17.6*level).toFixed(1)+'" height="6.6" rx="1.8" fill="'+(pct<=20?'#ff453a':'currentColor')+'"/><path d="M25 10v4a2.2 2.2 0 0 0 0-4z" fill="currentColor" opacity=".5"/></svg>'+
  (charging?'<span style="font-size:11px">⚡</span>':'');
}
setBattery(.82,false);
if(navigator.getBattery)navigator.getBattery().then(b=>{
 const upd=()=>setBattery(b.level,b.charging);upd();
 b.addEventListener('levelchange',upd);b.addEventListener('chargingchange',upd);
}).catch(()=>{});

/* ================= Gerenciador de janelas ================= */
const layer=$('#winLayer');
let cascade=0;
function openApp(id,opts){
 opts=opts||{};
 const existing=state.windows.get(id);
 if(existing){restoreWin(id);focusWin(id);return existing}
 const a=appDef(id);if(!a)return;
 const W=innerWidth,H=innerHeight,small=W<700;
 const w=Math.min(a.w,W-16),h=Math.min(a.h,H-110);
 cascade=(cascade+1)%6;
 const x=small?8:Math.max(10,Math.min(W-w-16,(W-w)/2+(cascade-2.5)*34));
 const y=small?38:Math.max(40,Math.min(H-h-96,(H-h)/2-26+(cascade-2.5)*26));
 const win=el('section','win opening');
 win.dataset.app=id;win.setAttribute('role','dialog');win.setAttribute('aria-label',a.name);
 win.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+(++state.z);
 const tb=el('div','titlebar');
 const traffic=el('div','traffic');
 traffic.innerHTML='<button class="t-close" aria-label="Fechar"><span>✕</span></button>'+
  '<button class="t-min" aria-label="Minimizar"><span>−</span></button>'+
  '<button class="t-max" aria-label="Tela cheia"><span>⤢</span></button>';
 const title=el('div','win-title',esc(opts.title||a.name));
 tb.append(traffic,title);
 const body=el('div','win-body');
 win.append(tb,body);
 ['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const r=el('div','rsz '+d);r.dataset.dir=d;win.append(r)});
 layer.append(win);
 const rec={id,el:win,body,titleEl:title,minimized:false,maximized:false,prev:null};
 state.windows.set(id,rec);
 BUILDERS[id]?BUILDERS[id](rec,opts):buildWebApp(rec,a.url,a.name);
 traffic.querySelector('.t-close').onclick=e=>{e.stopPropagation();closeWin(id)};
 traffic.querySelector('.t-min').onclick=e=>{e.stopPropagation();minimizeWin(id)};
 traffic.querySelector('.t-max').onclick=e=>{e.stopPropagation();toggleMax(id)};
 tb.addEventListener('dblclick',e=>{if(!e.target.closest('.traffic'))toggleMax(id)});
 win.addEventListener('pointerdown',()=>focusWin(id),true);
 makeDraggable(rec,tb);makeResizable(rec);
 focusWin(id);buildDock();
 setTimeout(()=>win.classList.remove('opening'),280);
 return rec;
}
function focusWin(id){
 const rec=state.windows.get(id);if(!rec)return;
 state.focused=id;rec.el.style.zIndex=++state.z;
 state.windows.forEach((w,k)=>w.el.classList.toggle('focused',k===id));
 $('#mbAppName').textContent=appDef(id).name;
}
function closeWin(id){
 const rec=state.windows.get(id);if(!rec)return;
 if(rec.onClose)rec.onClose();
 rec.el.remove();state.windows.delete(id);
 if(state.focused===id){const rest=[...state.windows.keys()];state.focused=null;
  if(rest.length)focusWin(rest[rest.length-1]);else $('#mbAppName').textContent='Finder'}
 buildDock();
}
function minimizeWin(id){
 const rec=state.windows.get(id);if(!rec||rec.minimized)return;
 rec.minimized=true;rec.el.classList.add('minimizing');
 setTimeout(()=>{rec.el.style.display='none';rec.el.classList.remove('minimizing')},350);
 const rest=[...state.windows.entries()].filter(([,w])=>!w.minimized&&w.id!==id);
 if(rest.length)focusWin(rest[rest.length-1][0]);
}
function restoreWin(id){
 const rec=state.windows.get(id);if(!rec)return;
 if(rec.minimized){rec.minimized=false;rec.el.style.display='flex';
  rec.el.classList.add('opening');setTimeout(()=>rec.el.classList.remove('opening'),280)}
}
function toggleMax(id){
 const rec=state.windows.get(id);if(!rec)return;const e=rec.el;
 if(rec.maximized){
  rec.maximized=false;e.classList.remove('maximized');
  if(rec.prev)Object.assign(e.style,rec.prev);
 }else{
  rec.prev={left:e.style.left,top:e.style.top,width:e.style.width,height:e.style.height};
  rec.maximized=true;e.classList.add('maximized');
  e.style.left='0px';e.style.top='30px';e.style.width=innerWidth+'px';
  e.style.height=(innerHeight-30)+'px';
 }
 focusWin(id);
}
function snapWin(rec,zone){
 const e=rec.el,W=innerWidth,H=innerHeight-30;
 if(!rec.maximized)rec.prev={left:e.style.left,top:e.style.top,width:e.style.width,height:e.style.height};
 rec.maximized=zone==='full';e.classList.toggle('maximized',zone==='full');
 const rects={full:[0,30,W,H],left:[0,30,W/2,H],right:[W/2,30,W/2,H],
  tl:[0,30,W/2,H/2],tr:[W/2,30,W/2,H/2],bl:[0,30+H/2,W/2,H/2],br:[W/2,30+H/2,W/2,H/2]};
 const r=rects[zone];if(!r)return;
 e.style.left=r[0]+'px';e.style.top=r[1]+'px';e.style.width=r[2]+'px';e.style.height=r[3]+'px';
}
function makeDraggable(rec,handle){
 handle.addEventListener('pointerdown',e=>{
  if(e.target.closest('button')||rec.maximized&&e.pointerType==='mouse'&&e.clientY>44)return;
  if(e.target.closest('button'))return;
  const win=rec.el,sx=e.clientX,sy=e.clientY;
  const ox=win.offsetLeft,oy=win.offsetTop;let moved=false,zone=null;
  const preview=$('#snapPreview');
  handle.setPointerCapture(e.pointerId);
  const move=ev=>{
   const dx=ev.clientX-sx,dy=ev.clientY-sy;
   if(Math.abs(dx)+Math.abs(dy)>3)moved=true;
   if(rec.maximized&&moved){ /* soltar do maximizado arrastando */
    rec.maximized=false;win.classList.remove('maximized');
    const pw=rec.prev?parseInt(rec.prev.width):720,ph=rec.prev?parseInt(rec.prev.height):480;
    win.style.width=pw+'px';win.style.height=ph+'px';
    win.style.left=(ev.clientX-pw/2)+'px';win.style.top='40px';
    return;
   }
   win.style.left=Math.max(-win.offsetWidth+120,Math.min(innerWidth-90,ox+dx))+'px';
   win.style.top=Math.max(30,Math.min(innerHeight-70,oy+dy))+'px';
   const W=innerWidth,H=innerHeight;
   zone=ev.clientY<=34?'full':ev.clientX<=6?(ev.clientY<H/2?'tl':'bl'):
        ev.clientX>=W-6?(ev.clientY<H/2?'tr':'br'):null;
   if(ev.clientX<=6&&Math.abs(ev.clientY-H/2)<H/4)zone='left';
   if(ev.clientX>=W-6&&Math.abs(ev.clientY-H/2)<H/4)zone='right';
   if(zone){const Hh=H-30;
    const rects={full:[0,30,W,Hh],left:[0,30,W/2,Hh],right:[W/2,30,W/2,Hh],
     tl:[0,30,W/2,Hh/2],tr:[W/2,30,W/2,Hh/2],bl:[0,30+Hh/2,W/2,Hh/2],br:[W/2,30+Hh/2,W/2,Hh/2]};
    const r=rects[zone];
    preview.style.cssText='display:block;left:'+(r[0]+5)+'px;top:'+(r[1]+5)+'px;width:'+(r[2]-10)+'px;height:'+(r[3]-10)+'px';
   }else preview.style.display='none';
  };
  const up=()=>{
   handle.removeEventListener('pointermove',move);
   handle.removeEventListener('pointerup',up);
   preview.style.display='none';
   if(zone&&moved)snapWin(rec,zone);
  };
  handle.addEventListener('pointermove',move);
  handle.addEventListener('pointerup',up);
 });
}
function makeResizable(rec){
 rec.el.querySelectorAll('.rsz').forEach(h=>{
  h.addEventListener('pointerdown',e=>{
   e.preventDefault();e.stopPropagation();focusWin(rec.id);
   const win=rec.el,dir=h.dataset.dir,sx=e.clientX,sy=e.clientY;
   const ox=win.offsetLeft,oy=win.offsetTop,ow=win.offsetWidth,oh=win.offsetHeight;
   h.setPointerCapture(e.pointerId);
   const move=ev=>{
    const dx=ev.clientX-sx,dy=ev.clientY-sy;let l=ox,t=oy,w=ow,hh=oh;
    if(dir.includes('e'))w=Math.max(300,ow+dx);
    if(dir.includes('s'))hh=Math.max(210,oh+dy);
    if(dir.includes('w')){w=Math.max(300,ow-dx);l=ox+ow-w}
    if(dir.includes('n')){hh=Math.max(210,oh-dy);t=Math.max(30,oy+oh-hh);hh=oy+oh-t}
    win.style.left=l+'px';win.style.top=t+'px';win.style.width=w+'px';win.style.height=hh+'px';
   };
   const up=()=>{h.removeEventListener('pointermove',move);h.removeEventListener('pointerup',up)};
   h.addEventListener('pointermove',move);h.addEventListener('pointerup',up);
  });
 });
}
addEventListener('resize',()=>{
 state.windows.forEach(rec=>{
  if(rec.maximized){rec.el.style.width=innerWidth+'px';rec.el.style.height=(innerHeight-30)+'px'}
  else{
   rec.el.style.left=Math.max(0,Math.min(rec.el.offsetLeft,innerWidth-120))+'px';
   rec.el.style.top=Math.max(30,Math.min(rec.el.offsetTop,innerHeight-90))+'px';
  }
 });
});
/* ================= Menus ================= */
let openMenuEl=null;
function closeMenus(){if(openMenuEl){openMenuEl.remove();openMenuEl=null}
 $$('#menubar .mb-item').forEach(b=>b.classList.remove('open'))}
function showMenu(x,y,items){
 closeMenus();
 const m=el('div','menu');
 items.forEach(it=>{
  if(it.sep){m.append(el('div','sep'));return}
  if(it.head){m.append(el('div','mhead',esc(it.head)));return}
  const b=el('button','',esc(it.label)+(it.sc?'<span class="sc">'+esc(it.sc)+'</span>':''));
  b.onclick=()=>{closeMenus();it.fn&&it.fn()};
  m.append(b);
 });
 document.body.append(m);
 m.style.left=Math.max(6,Math.min(x,innerWidth-m.offsetWidth-8))+'px';
 m.style.top=Math.max(34,Math.min(y,innerHeight-m.offsetHeight-8))+'px';
 openMenuEl=m;return m;
}
document.addEventListener('pointerdown',e=>{
 if(openMenuEl&&!e.target.closest('.menu')&&!e.target.closest('#menubar'))closeMenus();
 if(!e.target.closest('.panel')&&!e.target.closest('#mbControl')&&!e.target.closest('#mbClock')&&!e.target.closest('#mbWifi'))
  $$('.panel').forEach(p=>p.classList.remove('show'));
});
function goFullscreen(){
 const de=document.documentElement;
 const req=de.requestFullscreen||de.webkitRequestFullscreen;
 if(req){Promise.resolve(req.call(de)).then(()=>{
   if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{});
  }).catch(()=>toast('Tela cheia indisponível','No iPhone, adicione esta página à Tela de Início e abra por lá para usar sem as barras do navegador.'))}
 else toast('Tela cheia no iPhone','Toque em Compartilhar → “Adicionar à Tela de Início” e abra por lá: o desktop ocupa a tela inteira, sem barras do navegador.');
}
function lockScreen(){$('#lock').style.display='flex';tickClock()}
$('#lock').addEventListener('click',()=>{$('#lock').style.display='none';
 toast('Bem-vindo de volta, Dione','Suas janelas continuam exatamente onde você deixou.')});
$('#mbApple').onclick=e=>{
 const r=e.currentTarget.getBoundingClientRect();e.currentTarget.classList.add('open');
 showMenu(r.left,34,[
  {label:'Sobre este desktop',fn:()=>{openApp('settings');setTimeout(()=>settingsGo&&settingsGo('about'),60)}},
  {sep:1},
  {label:'Ajustes do Sistema…',fn:()=>openApp('settings')},
  {label:'Apps',fn:()=>toggleLaunchpad(true)},
  {label:'Busca inteligente',sc:'⌃Espaço',fn:()=>toggleSpotlight(true)},
  {sep:1},
  {label:'Tela cheia na TV',fn:goFullscreen},
  {label:'Como conectar na TV',fn:()=>openApp('help')},
  {sep:1},
  {label:'Repouso',fn:lockScreen},
  {label:'Reiniciar…',fn:()=>location.reload()}
 ]);
};
$('#mbAppName').onclick=e=>{
 const r=e.currentTarget.getBoundingClientRect(),id=state.focused;
 showMenu(r.left,34,[
  {head:appDef(id||'finder').name},
  {label:'Sobre',fn:()=>openApp('settings')},
  {sep:1},
  ...(id?[{label:'Minimizar',sc:'⌘M',fn:()=>minimizeWin(id)},
          {label:'Tela cheia',fn:()=>toggleMax(id)},
          {label:'Fechar janela',sc:'⌘W',fn:()=>closeWin(id)}]
        :[{label:'Nenhuma janela aberta',fn:()=>{}}])
 ]);
};
$$('#menubar .mb-menu').forEach(btn=>{
 btn.onclick=()=>{
  const r=btn.getBoundingClientRect(),kind=btn.dataset.menu,id=state.focused;
  btn.classList.add('open');
  const menus={
   file:[{label:'Nova nota',fn:()=>{openApp('notes');setTimeout(()=>notesNew&&notesNew(),60)}},
     {label:'Nova janela do Navegador',fn:()=>openApp('browser')},
     {label:'Nova pasta',fn:()=>{openApp('finder');setTimeout(()=>finderNewFolder&&finderNewFolder(),60)}},
     {sep:1},{label:'Instalar site como app…',fn:installSitePrompt},
     {sep:1},{label:'Fechar janela',sc:'⌘W',fn:()=>id&&closeWin(id)}],
   edit:[{label:'Desfazer',sc:'⌘Z',fn:()=>document.execCommand('undo')},
     {label:'Refazer',sc:'⇧⌘Z',fn:()=>document.execCommand('redo')},
     {sep:1},{label:'Recortar',sc:'⌘X',fn:()=>document.execCommand('cut')},
     {label:'Copiar',sc:'⌘C',fn:()=>document.execCommand('copy')},
     {label:'Colar',sc:'⌘V',fn:()=>document.execCommand('paste')},
     {sep:1},{label:'Selecionar tudo',sc:'⌘A',fn:()=>document.execCommand('selectAll')}],
   view:[{label:'Visão geral das janelas',sc:'⌃↑',fn:()=>toggleMission(true)},
     {label:'Apps',fn:()=>toggleLaunchpad(true)},
     {label:'Busca inteligente',sc:'⌃Espaço',fn:()=>toggleSpotlight(true)},
     {sep:1},
     {label:state.light?'Aparência escura':'Aparência clara',fn:()=>setAppearance(!state.light)},
     {label:'Trocar papel de parede',fn:()=>cycleWallpaper()},
     {sep:1},{label:'Tela cheia',fn:goFullscreen}],
   window:[{label:'Minimizar',sc:'⌘M',fn:()=>id&&minimizeWin(id)},
     {label:'Maximizar',fn:()=>id&&toggleMax(id)},
     {label:'Encaixar à esquerda',fn:()=>id&&snapWin(state.windows.get(id),'left')},
     {label:'Encaixar à direita',fn:()=>id&&snapWin(state.windows.get(id),'right')},
     {sep:1},{head:'Janelas abertas'},
     ...[...state.windows.keys()].map(k=>({label:appDef(k).name,fn:()=>{restoreWin(k);focusWin(k)}}))],
   help:[{label:'Como usar na TV',fn:()=>openApp('help')},
     {label:'Atalhos de teclado',fn:()=>{openApp('help');setTimeout(()=>{const h=document.getElementById('helpKeys');h&&h.scrollIntoView({behavior:'smooth'})},80)}},
     {label:'Sobre este desktop',fn:()=>{openApp('settings');setTimeout(()=>settingsGo&&settingsGo('about'),60)}}]
  };
  showMenu(r.left,34,menus[kind]);
 };
});
/* menu de contexto da área de trabalho */
$('#desktop').addEventListener('contextmenu',e=>{
 if(e.target.closest('.win')||e.target.closest('#dock')||e.target.closest('#menubar'))return;
 e.preventDefault();
 showMenu(e.clientX,e.clientY,[
  {label:'Nova nota',fn:()=>{openApp('notes');setTimeout(()=>notesNew&&notesNew(),60)}},
  {label:'Abrir Arquivos',fn:()=>openApp('finder')},
  {label:'Abrir Navegador',fn:()=>openApp('browser')},
  {sep:1},
  {label:'Trocar papel de parede',fn:cycleWallpaper},
  {label:state.light?'Aparência escura':'Aparência clara',fn:()=>setAppearance(!state.light)},
  {label:'Ajustes do Sistema…',fn:()=>openApp('settings')},
  {sep:1},
  {label:'Visão geral das janelas',fn:()=>toggleMission(true)},
  {label:'Tela cheia na TV',fn:goFullscreen}
 ]);
});
function cycleWallpaper(){setWallpaper((state.wallpaper+1)%4)}
function setWallpaper(i){
 state.wallpaper=i;const d=$('#desktop');
 d.className=i?'wp-'+i:'';
 $$('.wp-pick button').forEach((b,k)=>b.classList.toggle('on',k===i));
}
function setAppearance(light){
 state.light=light;document.body.classList.toggle('light',light);
 const sw=document.getElementById('setLight');if(sw)sw.classList.toggle('on',light);
}

/* ================= Launchpad ================= */
function allAppIds(){return [...Object.keys(APPS).filter(id=>!APPS[id].hidden),...Object.keys(state.customApps)]}
function toggleLaunchpad(show){
 const lp=$('#launchpad');lp.classList.toggle('show',show);
 if(show){renderLaunchpad('');$('#lpInput').value='';
  if(matchMedia('(pointer:fine)').matches)setTimeout(()=>$('#lpInput').focus(),60)}
}
function renderLaunchpad(q){
 const grid=$('#lpGrid');grid.innerHTML='';
 allAppIds().filter(id=>appDef(id).name.toLowerCase().includes(q.toLowerCase())).forEach(id=>{
  const b=el('button','lp-app');b.append(appIcon(id),el('span','',esc(appDef(id).name)));
  b.onclick=()=>{toggleLaunchpad(false);openApp(id)};
  grid.append(b);
 });
 const add=el('button','lp-app');
 add.append(el('div','app-icon ic-web',svg('plus')),el('span','','Instalar site'));
 add.onclick=()=>{toggleLaunchpad(false);installSitePrompt()};
 grid.append(add);
}
$('#lpInput').addEventListener('input',e=>renderLaunchpad(e.target.value));
$('#launchpad').addEventListener('click',e=>{if(e.target.id==='launchpad'||e.target.id==='lpGrid')toggleLaunchpad(false)});

/* ================= Busca inteligente (Spotlight) ================= */
let spotSel=0,spotItems=[];
function toggleSpotlight(show){
 $('#spotlight').classList.toggle('show',show);
 if(show){$('#spotInput').value='';renderSpot('');
  setTimeout(()=>$('#spotInput').focus(),60)}
}
$('#mbSearch').onclick=()=>toggleSpotlight(true);
$('#spotIco').innerHTML=svg('search');
/* avaliador aritmético simples (+ − × ÷ parênteses %) */
function evalExpr(src){
 const s=src.replace(/,/g,'.').replace(/\s+/g,'');let i=0;
 function parseExpr(){let v=parseTerm();while(s[i]==='+'||s[i]==='-'){const op=s[i++];const r=parseTerm();v=op==='+'?v+r:v-r}return v}
 function parseTerm(){let v=parseFactor();while(s[i]==='*'||s[i]==='/'){const op=s[i++];const r=parseFactor();v=op==='*'?v*r:v/r}return v}
 function parseFactor(){
  if(s[i]==='-'){i++;return -parseFactor()}
  if(s[i]==='+'){i++;return parseFactor()}
  if(s[i]==='('){i++;const v=parseExpr();if(s[i]!==')')throw 0;i++;return pct(v)}
  const m=/^\d*\.?\d+/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return pct(parseFloat(m[0]));
 }
 function pct(v){while(s[i]==='%'){i++;v/=100}return v}
 try{const v=parseExpr();if(i!==s.length||!isFinite(v))return null;return v}catch(e){return null}
}
function spotData(q){
 const items=[];
 allAppIds().forEach(id=>items.push({label:appDef(id).name,sub:'Aplicativo',iconId:id,
   fn:()=>openApp(id)}));
 FILES_FLAT().forEach(f=>items.push({label:f.name,sub:'Arquivo · '+f.folder,icon:'file',
   fn:()=>{openApp('finder');setTimeout(()=>finderGo&&finderGo(f.folder),60)}}));
 items.push({label:'Tela cheia na TV',sub:'Ação',icon:'expand',fn:goFullscreen});
 items.push({label:'Trocar papel de parede',sub:'Ação',icon:'photos',fn:cycleWallpaper});
 items.push({label:'Repouso',sub:'Ação',icon:'moon',fn:lockScreen});
 items.push({label:'Como conectar na TV',sub:'Ajuda',icon:'help',fn:()=>openApp('help')});
 if(!q)return items.slice(0,8);
 const ql=q.toLowerCase();
 const found=items.filter(i=>i.label.toLowerCase().includes(ql));
 if(/^[\d\s+\-*/().,%]+$/.test(q)&&/\d/.test(q)){
  const v=evalExpr(q);
  if(v!=null)found.unshift({label:q+' = '+(Math.round(v*1e8)/1e8),sub:'Calculadora',iconId:'calc',fn:()=>openApp('calc')});
 }
 found.push({label:'Buscar “'+q+'” na web',sub:'Navegador',iconId:'browser',
   fn:()=>{openApp('browser');setTimeout(()=>browserGo&&browserGo('https://duckduckgo.com/?q='+encodeURIComponent(q)),80)}});
 return found.slice(0,9);
}
function renderSpot(q){
 spotItems=spotData(q);spotSel=0;
 const box=$('#spotResults');box.innerHTML='';
 spotItems.forEach((it,i)=>{
  const b=el('button','spot-item'+(i===0?' sel':''));
  b.append(it.iconId?appIcon(it.iconId):el('div','app-icon ic-settings',svg(it.icon||'file')));
  b.append(el('span','',esc(it.label)),el('small','',esc(it.sub)));
  b.onclick=()=>{toggleSpotlight(false);it.fn()};
  b.onmouseenter=()=>{spotSel=i;$$('.spot-item').forEach((x,k)=>x.classList.toggle('sel',k===i))};
  box.append(b);
 });
}
$('#spotInput').addEventListener('input',e=>renderSpot(e.target.value.trim()));
$('#spotInput').addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();
  spotSel=(spotSel+(e.key==='ArrowDown'?1:-1)+spotItems.length)%spotItems.length;
  $$('.spot-item').forEach((x,k)=>x.classList.toggle('sel',k===spotSel))}
 if(e.key==='Enter'&&spotItems[spotSel]){toggleSpotlight(false);spotItems[spotSel].fn()}
});
$('#spotlight').addEventListener('click',e=>{if(e.target.id==='spotlight')toggleSpotlight(false)});

/* ================= Visão geral / alternador ================= */
function toggleMission(show){
 const m=$('#mission');m.classList.toggle('show',show);
 if(!show)return;
 const grid=$('#mcGrid');grid.innerHTML='';
 if(!state.windows.size){grid.innerHTML='<p style="color:#fff">Nenhuma janela aberta. Abra um app no dock.</p>';return}
 state.windows.forEach((rec,id)=>{
  const card=el('button','mc-card');
  const th=el('div','mc-thumb');
  th.innerHTML='<div class="mc-bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>';
  th.append(appIcon(id));
  card.append(th,el('span','',esc(appDef(id).name)+(rec.minimized?' · minimizada':'')));
  card.onclick=()=>{toggleMission(false);restoreWin(id);focusWin(id)};
  grid.append(card);
 });
}
$('#mission').addEventListener('click',e=>{if(e.target.id==='mission')toggleMission(false)});
let swIndex=0;
function showSwitcher(){
 const ids=[...state.windows.keys()];if(!ids.length)return;
 swIndex=(ids.indexOf(state.focused)+1)%ids.length;
 const box=$('#swBox');box.innerHTML='';
 ids.forEach((id,i)=>{
  const it=el('div','sw-item'+(i===swIndex?' sel':''));
  it.append(appIcon(id),el('span','',esc(appDef(id).name)));box.append(it);
 });
 $('#switcher').classList.add('show');
 const target=ids[swIndex];
 setTimeout(()=>{$('#switcher').classList.remove('show');restoreWin(target);focusWin(target)},650);
}

/* ================= Central de Controle / Notificações ================= */
function renderCC(){
 const p=$('#ccPanel');
 const tile=(key,icon,name,sub)=>'<button class="cc-tile'+(state[key]?' on':'')+'" data-cc="'+key+'">'+
  '<span class="cc-ico">'+svg(icon)+'</span><span><b>'+name+'</b><small>'+sub+'</small></span></button>';
 p.innerHTML='<div class="cc-grid">'+
  tile('wifi','wifi','Wi-Fi',state.wifi?'Conectado':'Desligado')+
  tile('bt','bt','Bluetooth',state.bt?'Ligado':'Desligado')+
  tile('plane','plane','Modo Avião',state.plane?'Ligado':'Desligado')+
  tile('focusMode','moon','Foco',state.focusMode?'Não Perturbe':'Desligado')+
  '<div class="cc-wide"><label>Brilho <span>'+state.brightness+'%</span></label>'+
  '<input type="range" id="ccBright" min="25" max="100" value="'+state.brightness+'" aria-label="Brilho"></div>'+
  '<div class="cc-wide"><label>Volume <span>'+state.volume+'%</span></label>'+
  '<input type="range" id="ccVol" min="0" max="100" value="'+state.volume+'" aria-label="Volume"></div>'+
  '<button class="cc-tile" id="ccFull"><span class="cc-ico">'+svg('expand')+'</span><span><b>Tela cheia</b><small>Para a TV / monitor</small></span></button>'+
  '<button class="cc-tile" id="ccLight"><span class="cc-ico">'+svg('moon')+'</span><span><b>Aparência</b><small>'+(state.light?'Clara':'Escura')+'</small></span></button>'+
  '</div>';
 p.querySelectorAll('[data-cc]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.cc;state[k]=!state[k];
  if(k==='plane'&&state.plane){state.wifi=false;state.bt=false}
  $('#mbWifi').style.opacity=state.wifi?1:.35;
  renderCC();
 });
 $('#ccBright').oninput=e=>{state.brightness=+e.target.value;
  $('#brightness').style.opacity=((100-state.brightness)/100*.72).toFixed(2);
  e.target.previousElementSibling.querySelector('span').textContent=state.brightness+'%'};
 $('#ccVol').oninput=e=>{state.volume=+e.target.value;
  e.target.previousElementSibling.querySelector('span').textContent=state.volume+'%';
  if(window._musicGain)_musicGain.gain.value=state.volume/100*.5};
 $('#ccFull').onclick=()=>{p.classList.remove('show');goFullscreen()};
 $('#ccLight').onclick=()=>{setAppearance(!state.light);renderCC()};
}
$('#mbControl').onclick=()=>{renderCC();$('#ncPanel').classList.remove('show');$('#ccPanel').classList.toggle('show')};
$('#mbWifi').onclick=()=>{renderCC();$('#ccPanel').classList.toggle('show')};
$('#mbClock').onclick=()=>{
 const d=new Date(),p=$('#ncPanel');
 p.innerHTML='<div style="font-size:19px;font-weight:700;margin-bottom:2px">'+DAYS[d.getDay()]+'</div>'+
  '<div style="color:var(--muted);margin-bottom:14px">'+d.getDate()+' de '+MONTHS[d.getMonth()]+' de '+d.getFullYear()+'</div>'+
  '<div class="notif"><time>agora</time><b>Desktop pronto</b><p>Conecte o iPhone na TV com cabo USB-C → HDMI, abra esta página e toque em Tela cheia.</p></div>'+
  '<div class="notif"><time>hoje</time><b>Dica de uso</b><p>Arraste uma janela para a borda da tela para encaixar lado a lado. ⌃Espaço abre a busca.</p></div>'+
  '<button class="btn ghost" style="width:100%" onclick="openApp(\'calendar\')">Abrir Calendário</button>';
 $('#ccPanel').classList.remove('show');p.classList.toggle('show');
};

/* ================= Instalar site como app ================= */
function installSitePrompt(){
 const rec=openApp('browser');
 setTimeout(()=>{if(browserInstallUI)browserInstallUI()},80);
 toast('Instalar site como app','No Navegador, toque no ícone de grade na barra de ferramentas, dê um nome e o site ganha ícone próprio no dock.');
}

/* ================= Atalhos de teclado ================= */
document.addEventListener('keydown',e=>{
 const mod=e.metaKey||e.ctrlKey;
 if(e.key==='Escape'){closeMenus();toggleLaunchpad(false);toggleSpotlight(false);toggleMission(false);
  $$('.panel').forEach(p=>p.classList.remove('show'));return}
 if(e.ctrlKey&&e.code==='Space'){e.preventDefault();
  toggleSpotlight(!$('#spotlight').classList.contains('show'));return}
 if(e.ctrlKey&&e.key==='ArrowUp'){e.preventDefault();toggleMission(true);return}
 if(e.key==='F3'){e.preventDefault();toggleMission(true);return}
 if(e.altKey&&e.key==='Tab'){e.preventDefault();showSwitcher();return}
 if(mod&&e.key.toLowerCase()==='w'&&state.focused){e.preventDefault();closeWin(state.focused)}
 if(mod&&e.key.toLowerCase()==='m'&&state.focused){e.preventDefault();minimizeWin(state.focused)}
 if(mod&&e.key.toLowerCase()==='k'){e.preventDefault();toggleSpotlight(true)}
});
/* ================= Dados: arquivos ================= */
APPS.docview={name:'Visualizador',icon:'doc',cls:'ic-doc',w:760,h:600,hidden:true};
APPS.editor={name:'Editor de Texto',icon:'doc',cls:'ic-doc',w:760,h:600,hidden:true};
const FS={
 'Recentes':[
  {name:'Contrato.pdf',type:'pdf',size:'412 KB',date:'hoje, 09:14'},
  {name:'Ideias para a TV.txt',type:'txt',size:'3 KB',date:'ontem, 21:40'},
  {name:'Foto da viagem.jpg',type:'img',size:'4,2 MB',date:'ontem, 18:02'},
  {name:'Orçamento.xlsx',type:'doc',size:'88 KB',date:'seg., 11:20'}],
 'Documentos':[
  {name:'Trabalho',type:'folder',size:'—',date:'hoje, 08:31'},
  {name:'Contrato.pdf',type:'pdf',size:'412 KB',date:'hoje, 09:14'},
  {name:'Currículo.pdf',type:'pdf',size:'196 KB',date:'12 de dez.'},
  {name:'Orçamento.xlsx',type:'doc',size:'88 KB',date:'seg., 11:20'},
  {name:'Apresentação.pptx',type:'doc',size:'2,1 MB',date:'10 de dez.'},
  {name:'Ideias para a TV.txt',type:'txt',size:'3 KB',date:'ontem, 21:40'}],
 'Trabalho':[
  {name:'Relatório mensal.pdf',type:'pdf',size:'640 KB',date:'hoje, 08:31'},
  {name:'Planilha de custos.xlsx',type:'doc',size:'124 KB',date:'ontem, 16:47'}],
 'Downloads':[
  {name:'instalador.dmg',type:'file',size:'148 MB',date:'hoje, 07:52'},
  {name:'fotos-backup.zip',type:'file',size:'1,3 GB',date:'ontem, 23:10'},
  {name:'manual-da-tv.pdf',type:'pdf',size:'5,6 MB',date:'9 de dez.'}],
 'Imagens':[
  {name:'Foto da viagem.jpg',type:'img',size:'4,2 MB',date:'ontem, 18:02'},
  {name:'Pôr do sol.jpg',type:'img',size:'3,8 MB',date:'dom., 19:24'},
  {name:'Captura de tela.png',type:'img',size:'1,1 MB',date:'sáb., 14:03'}],
 'Música':[
  {name:'playlist-revoada.mp3',type:'audio',size:'9,4 MB',date:'8 de dez.'},
  {name:'gravação-ensaio.m4a',type:'audio',size:'22 MB',date:'5 de dez.'}],
 'Área de Trabalho':[
  {name:'Documentos',type:'folder',size:'—',date:'hoje'},
  {name:'Downloads',type:'folder',size:'—',date:'hoje'}]
};
const TRASH=[{name:'rascunho-antigo.txt',type:'txt',size:'1 KB',date:'2 de dez.',from:'Documentos'}];
function FILES_FLAT(){const out=[];Object.entries(FS).forEach(([folder,items])=>
 items.forEach(f=>{if(f.type!=='folder')out.push({name:f.name,folder})}));return out}
const FILE_ICON={folder:'folder',pdf:'pdf',img:'img',audio:'audio',doc:'file',txt:'file',file:'file'};
let finderGo=null,finderNewFolder=null,notesNew=null,browserGo=null,browserInstallUI=null,settingsGo=null;

const BUILDERS={};

/* ================= Arquivos ================= */
BUILDERS.finder=function(rec){
 let cur='Recentes',view='grid',sel=null,query='';
 rec.body.innerHTML=
  '<div class="toolbar">'+
   '<button class="tool-btn" data-a="back" aria-label="Voltar">'+svg('chevL')+'</button>'+
   '<button class="tool-btn" data-a="fwd" aria-label="Avançar">'+svg('chevR')+'</button>'+
   '<div class="crumbs" style="flex:1"></div>'+
   '<button class="tool-btn" data-a="grid" aria-label="Ícones">'+svg('gridIco')+'</button>'+
   '<button class="tool-btn" data-a="list" aria-label="Lista">'+svg('listIco')+'</button>'+
   '<button class="tool-btn" data-a="new" aria-label="Nova pasta">'+svg('plus')+'</button>'+
   '<div class="searchbox" style="flex:0 1 190px">'+svg('search')+'<input placeholder="Buscar" aria-label="Buscar arquivos"></div>'+
  '</div>'+
  '<div class="split"><aside class="sidebar"></aside><div class="mainpane"></div></div>'+
  '<div class="statusbar"></div>';
 const side=rec.body.querySelector('.sidebar'),main=rec.body.querySelector('.mainpane'),
  crumbs=rec.body.querySelector('.crumbs'),status=rec.body.querySelector('.statusbar');
 const hist=['Recentes'];let hi=0;
 function renderSide(){
  side.innerHTML='<h4>Favoritos</h4>';
  [['Recentes','clock'],['Área de Trabalho','home'],['Documentos','doc'],['Downloads','download'],['Imagens','img'],['Música','music']]
  .forEach(([name,icon])=>{
   const b=el('button','side-item'+(cur===name?' on':''),svg(icon)+esc(name));
   b.onclick=()=>go(name);side.append(b);
  });
  side.append(el('h4','','Locais'));
  const drive=el('button','side-item',svg('drive')+'iPhone de Dione');
  drive.onclick=()=>go('Documentos');side.append(drive);
  const icloud=el('button','side-item',svg('globe')+'iCloud Drive');
  icloud.onclick=()=>toast('iCloud Drive','Na versão nativa, suas pastas do iCloud e drives USB aparecem aqui. Neste protótipo, os arquivos são de exemplo.');
  side.append(icloud);
  side.append(el('h4','','Etiquetas'));
  [['Importante','#ff453a'],['Trabalho','#ff9f0a'],['Pessoal','#30d158']].forEach(([n,c])=>{
   const b=el('button','side-item','<span style="width:11px;height:11px;border-radius:50%;background:'+c+';flex:0 0 auto;margin:0 2px"></span>'+n);
   b.onclick=()=>toast('Etiqueta “'+n+'”','Nenhum arquivo com esta etiqueta ainda.');side.append(b);
  });
 }
 function items(){
  let list=FS[cur]||[];
  if(query)list=FILES_FLAT().filter(f=>f.name.toLowerCase().includes(query.toLowerCase()))
    .map(f=>({name:f.name,type:'file',size:'—',date:f.folder}));
  return list;
 }
 function openItem(f){
  if(f.type==='folder'&&FS[f.name])return go(f.name);
  if(f.type==='img')return openApp('photos');
  if(f.type==='audio')return openApp('music');
  if(f.type==='pdf'){const r=openApp('docview');setTimeout(()=>docviewShow&&docviewShow(f.name),40);return}
  const r=openApp('editor');setTimeout(()=>editorOpen&&editorOpen(f.name),40);
 }
 function render(){
  renderSide();
  crumbs.innerHTML='<button data-c="root">iPhone de Dione</button><span>›</span><button><b style="color:var(--text)">'+esc(cur)+'</b></button>';
  crumbs.querySelector('[data-c]').onclick=()=>go('Documentos');
  rec.titleEl.textContent=cur;
  const list=items();
  main.innerHTML='';
  if(!list.length)main.innerHTML='<div class="empty"><div class="big">🗂</div>Nenhum item aqui.</div>';
  else if(view==='grid'){
   const g=el('div','filegrid');
   list.forEach(f=>{
    const b=el('button','file-item'+(sel===f.name?' sel':''),svg(FILE_ICON[f.type]||'file')+'<span class="fn">'+esc(f.name)+'</span>');
    b.onclick=()=>{sel=f.name;render()};
    b.ondblclick=()=>openItem(f);
    let last=0;b.addEventListener('click',()=>{const n=Date.now();if(n-last<380)openItem(f);last=n});
    b.oncontextmenu=e=>{e.preventDefault();fileMenu(e,f)};
    g.append(b);
   });
   main.append(g);
  }else{
   const t=el('table','filelist','<tr><th>Nome</th><th>Tamanho</th><th>Modificado</th></tr>');
   list.forEach(f=>{
    const tr=el('tr',sel===f.name?'sel':'','<td>'+svg(FILE_ICON[f.type]||'file')+esc(f.name)+'</td><td>'+f.size+'</td><td>'+f.date+'</td>');
    tr.onclick=()=>{sel=f.name;render()};
    tr.ondblclick=()=>openItem(f);
    tr.oncontextmenu=e=>{e.preventDefault();fileMenu(e,f)};
    t.append(tr);
   });
   main.append(t);
  }
  status.innerHTML='<span>'+list.length+' itens</span>'+(sel?'<span>“'+esc(sel)+'” selecionado</span>':'')+
   '<span style="margin-left:auto">212 GB disponíveis de 256 GB</span>';
 }
 function fileMenu(e,f){
  showMenu(e.clientX,e.clientY,[
   {label:'Abrir',fn:()=>openItem(f)},
   {label:'Renomear…',fn:()=>renameFile(f)},
   {label:'Duplicar',fn:()=>{FS[cur].push({...f,name:f.name.replace(/(\.\w+)?$/,' cópia$1')});render()}},
   {sep:1},
   {label:'Mover para a Lixeira',fn:()=>{FS[cur]=FS[cur].filter(x=>x!==f);
     TRASH.unshift({...f,from:cur});sel=null;render();
     toast('Movido para a Lixeira','“'+f.name+'” pode ser restaurado na Lixeira do dock.')}}]);
 }
 function renameFile(f){
  const bar=el('div','toolbar','<span style="font-size:13px">Novo nome:</span>');
  const inp=el('input');inp.value=f.name;
  inp.style.cssText='flex:1;background:var(--field);border:0;border-radius:8px;height:32px;padding:0 11px;outline:0;min-width:0';
  const ok=el('button','btn','Renomear'),cancel=el('button','btn ghost','Cancelar');
  bar.append(inp,ok,cancel);rec.body.prepend(bar);inp.focus();inp.select();
  ok.onclick=()=>{if(inp.value.trim())f.name=inp.value.trim();bar.remove();render()};
  cancel.onclick=()=>bar.remove();
  inp.onkeydown=e=>{if(e.key==='Enter')ok.onclick();if(e.key==='Escape')bar.remove()};
 }
 function go(name){
  cur=name;sel=null;query='';
  if(hist[hi]!==name){hist.splice(hi+1);hist.push(name);hi=hist.length-1}
  render();
 }
 finderGo=go;
 finderNewFolder=()=>{
  let n='Nova pasta',i=2;
  while((FS[cur]||[]).some(f=>f.name===n))n='Nova pasta '+(i++);
  FS[cur]=FS[cur]||[];FS[cur].unshift({name:n,type:'folder',size:'—',date:'agora'});
  if(!FS[n])FS[n]=[];
  sel=n;render();toast('Pasta criada','“'+n+'” em '+cur+'. Toque com o botão direito para renomear.');
 };
 rec.body.querySelector('[data-a=back]').onclick=()=>{if(hi>0){hi--;cur=hist[hi];render()}};
 rec.body.querySelector('[data-a=fwd]').onclick=()=>{if(hi<hist.length-1){hi++;cur=hist[hi];render()}};
 rec.body.querySelector('[data-a=grid]').onclick=e=>{view='grid';render()};
 rec.body.querySelector('[data-a=list]').onclick=()=>{view='list';render()};
 rec.body.querySelector('[data-a=new]').onclick=()=>finderNewFolder();
 rec.body.querySelector('.searchbox input').addEventListener('input',e=>{query=e.target.value;render()});
 main.addEventListener('contextmenu',e=>{
  if(e.target.closest('.file-item')||e.target.closest('tr'))return;
  e.preventDefault();
  showMenu(e.clientX,e.clientY,[{label:'Nova pasta',fn:finderNewFolder},
   {label:'Nova nota',fn:()=>{openApp('notes');setTimeout(()=>notesNew&&notesNew(),60)}},
   {sep:1},{label:view==='grid'?'Ver como lista':'Ver como ícones',
     fn:()=>{view=view==='grid'?'list':'grid';render()}}]);
 });
 render();
};

/* ================= Lixeira ================= */