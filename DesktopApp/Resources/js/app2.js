
function emptyTrash(){
 if(!TRASH.length)return toast('Lixeira vazia','Não há nada para apagar.');
 TRASH.length=0;toast('Lixeira esvaziada','Todos os itens foram apagados.');
 if(state.windows.has('trash')){closeWin('trash');openApp('trash')}
}
BUILDERS.trash=function(rec){
 function render(){
  rec.body.innerHTML='<div class="toolbar"><span style="flex:1;color:var(--muted)">'+
   (TRASH.length?TRASH.length+' item(ns)':'Vazia')+'</span>'+
   '<button class="tool-btn" id="trEmpty">Esvaziar</button></div><div class="mainpane"></div>';
  const main=rec.body.querySelector('.mainpane');
  if(!TRASH.length)main.innerHTML='<div class="empty"><div class="big">🗑</div>A Lixeira está vazia.</div>';
  else{
   const g=el('div','filegrid');
   TRASH.forEach((f,i)=>{
    const b=el('button','file-item',svg(FILE_ICON[f.type]||'file')+'<span class="fn">'+esc(f.name)+'</span>');
    b.title='De: '+(f.from||'—');
    b.oncontextmenu=e=>{e.preventDefault();showMenu(e.clientX,e.clientY,[
     {label:'Restaurar para '+(f.from||'Documentos'),fn:()=>{
       TRASH.splice(i,1);const dest=f.from&&FS[f.from]?f.from:'Documentos';
       FS[dest].unshift(f);render();toast('Restaurado','“'+f.name+'” voltou para '+dest+'.')}},
     {label:'Apagar definitivamente',fn:()=>{TRASH.splice(i,1);render()}}])};
    b.onclick=()=>toast(f.name,'De: '+(f.from||'—')+' · botão direito para restaurar ou apagar.');
    g.append(b);
   });
   main.append(g);
  }
  rec.body.querySelector('#trEmpty').onclick=()=>{emptyTrash();render()};
 }
 render();
};

/* ================= Visualizador PDF / Editor ================= */
let docviewShow=null,editorOpen=null;
BUILDERS.docview=function(rec){
 let name='Documento.pdf',page=1;const total=4;
 function render(){
  rec.titleEl.textContent=name;
  rec.body.innerHTML='<div class="toolbar">'+
   '<button class="tool-btn" id="dvPrev">'+svg('chevL')+'</button>'+
   '<span style="font-size:13px;color:var(--muted)">Página '+page+' de '+total+'</span>'+
   '<button class="tool-btn" id="dvNext">'+svg('chevR')+'</button>'+
   '<span style="flex:1"></span><button class="tool-btn" id="dvDl">'+svg('download')+' Baixar cópia</button></div>'+
   '<div class="doc-edit"><div class="doc-page" style="min-height:640px">'+
   '<h1 style="font-size:24px;margin-top:0">'+esc(name.replace(/\.pdf$/i,''))+'</h1>'+
   '<p style="color:#666">Página '+page+' · visualização de exemplo do protótipo</p>'+
   '<p>Este é o visualizador de documentos do desktop. Na versão nativa ele abre os PDFs reais do iPhone, do iCloud Drive e de drives USB, em tela cheia na TV, com zoom, busca no texto e anotações.</p>'+
   '<p>Use as setas acima para navegar entre as páginas e o botão de baixar para salvar uma cópia deste documento.</p>'+
   '</div></div>';
  rec.body.querySelector('#dvPrev').onclick=()=>{page=Math.max(1,page-1);render()};
  rec.body.querySelector('#dvNext').onclick=()=>{page=Math.min(total,page+1);render()};
  rec.body.querySelector('#dvDl').onclick=()=>downloadText(name.replace(/\.pdf$/i,'.txt'),
    name+'\n\nCópia gerada pelo protótipo Desktop para iPhone.');
 }
 docviewShow=n=>{name=n;page=1;render()};
 render();
};
function downloadText(filename,text){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
 a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
BUILDERS.editor=function(rec){
 let name='Sem título.txt';
 rec.body.innerHTML='<div class="toolbar">'+
  '<button class="tool-btn" data-f="bold"><b>B</b></button>'+
  '<button class="tool-btn" data-f="italic"><i>I</i></button>'+
  '<button class="tool-btn" data-f="underline"><u>U</u></button>'+
  '<span style="flex:1"></span><span id="edCount" style="color:var(--muted);font-size:12.5px"></span>'+
  '<button class="tool-btn" id="edDl">'+svg('download')+' Baixar .txt</button></div>'+
  '<div class="doc-edit"><div class="doc-page" contenteditable="true" spellcheck="false"></div></div>';
 const page=rec.body.querySelector('.doc-page');
 function setDoc(n){
  name=n;rec.titleEl.textContent=n;
  page.innerHTML='<h1 style="font-size:24px;margin-top:0">'+esc(n.replace(/\.\w+$/,''))+'</h1>'+
   '<p>Documento de exemplo aberto no editor do desktop. Você pode editar este texto livremente — ele existe só nesta sessão do protótipo — e baixar uma cópia em .txt pelo botão acima.</p>'+
   '<p>Na versão nativa, este editor abre e salva os arquivos reais do iPhone e do iCloud Drive.</p>';
  count();
 }
 function count(){
  const words=page.innerText.trim().split(/\s+/).filter(Boolean).length;
  rec.body.querySelector('#edCount').textContent=words+' palavras';
 }
 page.addEventListener('input',count);
 rec.body.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>document.execCommand(b.dataset.f));
 rec.body.querySelector('#edDl').onclick=()=>downloadText(name.replace(/\.\w+$/,'.txt'),page.innerText);
 editorOpen=setDoc;setDoc(name);
};
/* ================= Navegador ================= */
const FAVORITES=[
 {name:'Wikipédia',url:'https://pt.wikipedia.org',letter:'W',bg:'linear-gradient(160deg,#54545c,#17171c)'},
 {name:'YouTube',url:'https://www.youtube.com',letter:'▶',bg:'linear-gradient(160deg,#ff4e45,#c00)'},
 {name:'Gmail',url:'https://mail.google.com',letter:'M',bg:'linear-gradient(160deg,#ff7a6e,#d93025)'},
 {name:'Google Docs',url:'https://docs.google.com',letter:'D',bg:'linear-gradient(160deg,#4d90fe,#1a56db)'},
 {name:'Planilhas',url:'https://sheets.google.com',letter:'S',bg:'linear-gradient(160deg,#34a853,#137333)'},
 {name:'GitHub',url:'https://github.com',letter:'G',bg:'linear-gradient(160deg,#3a3a42,#0d1117)'},
 {name:'Mapas',url:'https://www.openstreetmap.org',letter:'⌖',bg:'linear-gradient(160deg,#7ed957,#2e7d32)'},
 {name:'Notícias',url:'https://g1.globo.com',letter:'g1',bg:'linear-gradient(160deg,#e63a2e,#a50e0e)'}
];
function normalizeUrl(raw){
 let u=raw.trim();if(!u)return null;
 if(!/^https?:\/\//i.test(u)){
  if(/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(u))u='https://'+u;
  else return 'https://duckduckgo.com/?q='+encodeURIComponent(u);
 }
 return u;
}
function hostOf(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}}
BUILDERS.browser=function(rec){
 let tabs=[{url:'inicio',title:'Página Inicial',hist:['inicio'],hi:0}],active=0;
 rec.body.innerHTML='<div class="tabs"></div>'+
  '<div class="addrbar">'+
   '<button class="tool-btn" data-a="back" aria-label="Voltar">'+svg('chevL')+'</button>'+
   '<button class="tool-btn" data-a="fwd" aria-label="Avançar">'+svg('chevR')+'</button>'+
   '<button class="tool-btn" data-a="reload" aria-label="Recarregar">'+svg('reload')+'</button>'+
   '<div class="addr">'+svg('search')+'<input placeholder="Buscar ou digitar endereço" aria-label="Endereço"></div>'+
   '<button class="tool-btn" data-a="install" title="Instalar site como app" aria-label="Instalar site como app">'+svg('grid')+'</button>'+
   '<button class="tool-btn" data-a="ext" title="Abrir fora do desktop" aria-label="Abrir fora">'+svg('share')+'</button>'+
   '<button class="tool-btn" data-a="newtab" aria-label="Nova aba">'+svg('plus')+'</button>'+
  '</div><div class="bookmarks"></div><div class="webwrap" style="flex:1;display:flex;flex-direction:column;min-height:0"></div>';
 const tabsEl=rec.body.querySelector('.tabs'),wrap=rec.body.querySelector('.webwrap'),
  addr=rec.body.querySelector('.addr input'),bm=rec.body.querySelector('.bookmarks');
 FAVORITES.slice(0,6).forEach(f=>{
  const b=el('button','',esc(f.name));b.onclick=()=>go(f.url);bm.append(b);
 });
 function renderTabs(){
  tabsEl.innerHTML='';
  tabs.forEach((t,i)=>{
   const tab=el('div','tab'+(i===active?' on':''));
   const tt=el('button','tt',esc(t.title));tt.onclick=()=>{active=i;render()};
   const x=el('button','tx','✕');x.setAttribute('aria-label','Fechar aba');
   x.onclick=e=>{e.stopPropagation();
    if(tabs.length===1){tabs=[{url:'inicio',title:'Página Inicial',hist:['inicio'],hi:0}];active=0}
    else{tabs.splice(i,1);active=Math.max(0,active-1)}
    render()};
   tab.append(tt,x);tabsEl.append(tab);
  });
 }
 function render(){
  renderTabs();
  const t=tabs[active];
  addr.value=t.url==='inicio'?'':t.url;
  rec.titleEl.textContent=t.title==='Página Inicial'?'Navegador':t.title;
  wrap.innerHTML='';
  if(t.url==='inicio'){
   const sp=el('div','startpage');
   const h=new Date().getHours();
   sp.innerHTML='<h2>'+(h<5?'Boa madrugada':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite')+', Dione</h2>'+
    '<p>Favoritos — toque para abrir em uma aba. Sites que bloqueiam incorporação abrem pelo botão de compartilhar.</p>';
   const grid=el('div','favgrid');
   FAVORITES.forEach(f=>{
    const b=el('button','fav','<span class="app-icon" style="background:'+f.bg+'">'+esc(f.letter)+'</span><span>'+esc(f.name)+'</span>');
    b.onclick=()=>go(f.url);grid.append(b);
   });
   sp.append(grid);
   const note=el('p','','');
   note.style.cssText='margin-top:26px;font-size:13px';
   note.innerHTML='Dica: abra um site e toque no ícone de grade na barra acima para <b style="color:var(--text)">instalá-lo como app</b> no dock, igual ao XeOS.';
   sp.append(note);wrap.append(sp);
  }else{
   const fr=document.createElement('iframe');
   fr.className='webview';fr.src=t.url;fr.title=t.title;
   fr.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-presentation');
   fr.setAttribute('allow','autoplay; fullscreen; encrypted-media; picture-in-picture');
   wrap.append(fr);
  }
 }
 function go(raw,newTab){
  const url=raw==='inicio'?'inicio':normalizeUrl(raw);if(!url)return;
  const title=url==='inicio'?'Página Inicial':hostOf(url);
  if(newTab){tabs.push({url,title,hist:[url],hi:0});active=tabs.length-1}
  else{const t=tabs[active];t.hist.splice(t.hi+1);t.hist.push(url);t.hi=t.hist.length-1;t.url=url;t.title=title}
  render();
 }
 browserGo=u=>go(u,false);
 addr.addEventListener('keydown',e=>{if(e.key==='Enter'){go(addr.value);addr.blur()}});
 addr.addEventListener('focus',()=>addr.select());
 rec.body.querySelector('[data-a=back]').onclick=()=>{const t=tabs[active];
  if(t.hi>0){t.hi--;t.url=t.hist[t.hi];t.title=t.url==='inicio'?'Página Inicial':hostOf(t.url);render()}};
 rec.body.querySelector('[data-a=fwd]').onclick=()=>{const t=tabs[active];
  if(t.hi<t.hist.length-1){t.hi++;t.url=t.hist[t.hi];t.title=t.url==='inicio'?'Página Inicial':hostOf(t.url);render()}};
 rec.body.querySelector('[data-a=reload]').onclick=render;
 rec.body.querySelector('[data-a=newtab]').onclick=()=>go('inicio',true);
 rec.body.querySelector('[data-a=ext]').onclick=()=>{
  const t=tabs[active];
  if(t.url==='inicio')return toast('Página Inicial','Abra um site primeiro para poder abri-lo fora do desktop.');
  window.open(t.url,'_blank','noopener');
 };
 function installUI(){
  const old=rec.body.querySelector('.install-bar');if(old){old.remove();return}
  const t=tabs[active];
  const bar=el('div','toolbar install-bar');
  bar.innerHTML='<span style="font-size:13px;font-weight:600">Instalar como app</span>';
  const name=el('input');name.placeholder='Nome do app';
  name.value=t.url==='inicio'?'':hostOf(t.url).split('.')[0];
  name.style.cssText='flex:1;background:var(--field);border:0;border-radius:8px;height:32px;padding:0 11px;outline:0;min-width:90px';
  const url=el('input');url.placeholder='https://…';url.value=t.url==='inicio'?'':t.url;
  url.style.cssText='flex:2;background:var(--field);border:0;border-radius:8px;height:32px;padding:0 11px;outline:0;min-width:130px';
  const ok=el('button','btn','Instalar'),cancel=el('button','btn ghost','Cancelar');
  bar.append(name,url,ok,cancel);
  rec.body.insertBefore(bar,wrap);name.focus();
  cancel.onclick=()=>bar.remove();
  ok.onclick=()=>{
   const u=normalizeUrl(url.value);
   if(!u||!name.value.trim())return toast('Falta pouco','Dê um nome e um endereço válido para o app.');
   const id='web'+Date.now();
   state.customApps[id]={name:name.value.trim(),icon:'globe',cls:'ic-web',w:920,h:620,url:u};
   bar.remove();buildDock();
   toast('App instalado','“'+name.value.trim()+'” agora vive no dock e abre em janela própria.');
   openApp(id);
  };
 }
 browserInstallUI=installUI;
 rec.body.querySelector('[data-a=install]').onclick=installUI;
 render();
};
/* janela de site instalado como app */
function buildWebApp(rec,url,name){
 rec.body.innerHTML='<div class="toolbar">'+
  '<button class="tool-btn" data-a="reload" aria-label="Recarregar">'+svg('reload')+'</button>'+
  '<span style="flex:1;color:var(--muted);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(url)+'</span>'+
  '<button class="tool-btn" data-a="ext">'+svg('share')+' Abrir fora</button></div>';
 const fr=document.createElement('iframe');
 fr.className='webview';fr.src=url;fr.title=name;
 fr.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-popups allow-presentation');
 fr.setAttribute('allow','autoplay; fullscreen; encrypted-media; picture-in-picture');
 rec.body.append(fr);
 rec.body.querySelector('[data-a=reload]').onclick=()=>{fr.src=url};
 rec.body.querySelector('[data-a=ext]').onclick=()=>window.open(url,'_blank','noopener');
}

/* ================= Notas ================= */
const NOTES=[
 {title:'Ideias para a TV',body:'<h2>Ideias para a TV</h2><p>Testar o desktop em tela cheia com teclado e mouse Bluetooth.</p><p>Deixar o YouTube e o navegador lado a lado, encaixados nas bordas.</p>',date:'ontem'},
 {title:'Lista de compras',body:'<h2>Lista de compras</h2><p>Cabo USB-C para HDMI<br>Teclado Bluetooth<br>Mouse sem fio<br>Suporte para o iPhone</p>',date:'seg.'},
 {title:'Reunião — anotações',body:'<h2>Reunião</h2><p>Anotações da reunião ficam aqui, ao lado do navegador.</p>',date:'10 de dez.'}
];
BUILDERS.notes=function(rec){
 let active=0;
 rec.body.innerHTML='<div class="toolbar">'+
  '<button class="tool-btn" id="ntNew">'+svg('plus')+' Nova</button>'+
  '<button class="tool-btn" id="ntDel">Apagar</button>'+
  '<span style="flex:1"></span>'+
  '<button class="tool-btn" data-f="bold"><b>B</b></button>'+
  '<button class="tool-btn" data-f="italic"><i>I</i></button>'+
  '<button class="tool-btn" data-f="insertUnorderedList">• Lista</button>'+
  '<button class="tool-btn" id="ntDl">'+svg('download')+'</button></div>'+
  '<div class="split"><aside class="note-list"></aside>'+
  '<div class="note-edit"><div contenteditable="true" spellcheck="false" aria-label="Editor de nota"></div>'+
  '<div class="statusbar"><span id="ntCount"></span><span style="margin-left:auto">Salvo nesta sessão</span></div></div></div>';
 const list=rec.body.querySelector('.note-list'),ed=rec.body.querySelector('[contenteditable]');
 function plain(html){
  const withBreaks=html.replace(/<br\s*\/?>/gi,'\n').replace(/<\/(h\d|p|li|div)>/gi,'\n');
  const d=el('div','',withBreaks);return d.textContent.replace(/\n{2,}/g,'\n').trim()}
 function renderList(){
  list.innerHTML='';
  NOTES.forEach((n,i)=>{
   const lines=plain(n.body).split('\n').filter(Boolean);
   const b=el('button','note-item'+(i===active?' on':''),
     '<b>'+esc(lines[0]||'Nova nota')+'</b><small>'+esc(n.date)+' · '+esc(lines[1]||'Sem texto adicional')+'</small>');
   b.onclick=()=>{save();active=i;renderList();load()};
   list.append(b);
  });
 }
 function load(){ed.innerHTML=NOTES[active]?NOTES[active].body:'';count()}
 function save(){if(NOTES[active]){NOTES[active].body=ed.innerHTML;
   NOTES[active].title=plain(ed.innerHTML).split('\n')[0]||'Nova nota'}}
 function count(){
  const words=ed.innerText.trim().split(/\s+/).filter(Boolean).length;
  rec.body.querySelector('#ntCount').textContent=words+' palavras';
 }
 ed.addEventListener('input',()=>{save();count();
  const item=list.children[active];
  if(item){const lines=plain(ed.innerHTML).split('\n').filter(Boolean);
   item.innerHTML='<b>'+esc(lines[0]||'Nova nota')+'</b><small>agora · '+esc(lines[1]||'Sem texto adicional')+'</small>'}});
 notesNew=()=>{save();NOTES.unshift({title:'Nova nota',body:'<h2>Nova nota</h2><p></p>',date:'agora'});
   active=0;renderList();load();ed.focus()};
 rec.body.querySelector('#ntNew').onclick=()=>notesNew();
 rec.body.querySelector('#ntDel').onclick=()=>{
  if(!NOTES.length)return;
  const gone=NOTES.splice(active,1)[0];active=0;
  if(!NOTES.length)NOTES.push({title:'Nova nota',body:'<h2>Nova nota</h2><p></p>',date:'agora'});
  renderList();load();toast('Nota apagada','“'+gone.title+'” foi removida desta sessão.')};
 rec.body.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.execCommand(b.dataset.f);ed.focus()});
 rec.body.querySelector('#ntDl').onclick=()=>downloadText((NOTES[active].title||'nota')+'.txt',ed.innerText);
 renderList();load();
};
/* ================= Calculadora ================= */
BUILDERS.calc=function(rec){
 let expr='',val='0',fresh=true;
 rec.body.innerHTML='<div class="calc"><div class="calc-display">'+
  '<div class="calc-expr"></div><div class="calc-val">0</div></div><div class="calc-grid"></div></div>';
 const exprEl=rec.body.querySelector('.calc-expr'),valEl=rec.body.querySelector('.calc-val'),
  grid=rec.body.querySelector('.calc-grid');
 const keys=[['AC','fn'],['±','fn'],['%','fn'],['÷','op'],
  ['7'],['8'],['9'],['×','op'],['4'],['5'],['6'],['−','op'],
  ['1'],['2'],['3'],['+','op'],['0','','zero'],[','],['=','op']];
 function show(){exprEl.textContent=expr;valEl.textContent=val;
  valEl.style.fontSize=val.length>11?'34px':val.length>8?'42px':'52px'}
 function press(k){
  if(k==='AC'){expr='';val='0';fresh=true}
  else if(k==='±'){val=val.startsWith('-')?val.slice(1):(val==='0'?'0':'-'+val)}
  else if(k==='%'){val=String(parseFloat(val.replace(',','.'))/100).replace('.',',')}
  else if('÷×−+'.includes(k)){
   expr=(expr&&!fresh?expr:val)+' '+k+' ';fresh=true;
  }
  else if(k==='='){
   if(!expr)return;
   const full=(expr+val).replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');
   const v=evalExpr(full);
   expr=expr+val+' =';
   val=v==null?'Erro':String(Math.round(v*1e10)/1e10).replace('.',',');
   fresh=true;
  }
  else{ /* dígito ou vírgula */
   if(fresh){val=k===','?'0,':k;fresh=false}
   else if(k===','){if(!val.includes(','))val+=','}
   else val=val==='0'?k:val+k;
   if(val.replace('-','').length>15)val=val.slice(0,15);
  }
  show();
 }
 keys.forEach(([k,cls,extra])=>{
  const b=el('button',(cls||'')+' '+(extra||''),k);
  b.onclick=()=>press(k);grid.append(b);
 });
 rec.el.tabIndex=0;
 rec.el.addEventListener('keydown',e=>{
  const map={Enter:'=',Escape:'AC','*':'×','/':'÷','-':'−','+':'+','.':',','%':'%'};
  map['=']='=';map[',']=',';
  if(/^\d$/.test(e.key))press(e.key);
  else if(map[e.key]){e.preventDefault();press(map[e.key])}
  else if(e.key==='Backspace'){val=val.length>1?val.slice(0,-1):'0';show()}
 });
 show();
};

/* ================= Calendário ================= */
const EVENTS={};
(function(){const d=new Date();
 const key=(dt)=>dt.getFullYear()+'-'+dt.getMonth()+'-'+dt.getDate();
 EVENTS[key(d)]=['Testar o desktop na TV'];
 const t=new Date(d);t.setDate(d.getDate()+2);EVENTS[key(t)]=['Comprar cabo USB-C → HDMI'];
 const w=new Date(d);w.setDate(d.getDate()+5);EVENTS[key(w)]=['Reunião','Treino'];
})();
BUILDERS.calendar=function(rec){
 const now=new Date();let y=now.getFullYear(),m=now.getMonth();
 function render(){
  rec.body.innerHTML='<div class="cal-head"><h2><span>'+MONTHS[m]+'</span> '+y+'</h2>'+
   '<span style="flex:1"></span>'+
   '<button class="tool-btn" id="calPrev">'+svg('chevL')+'</button>'+
   '<button class="tool-btn" id="calToday">Hoje</button>'+
   '<button class="tool-btn" id="calNext">'+svg('chevR')+'</button></div>'+
   '<div class="cal-grid"></div>'+
   '<div class="statusbar"><span>Toque em um dia para adicionar um compromisso</span></div>';
  const grid=rec.body.querySelector('.cal-grid');
  ['dom','seg','ter','qua','qui','sex','sáb'].forEach(d=>grid.append(el('div','cal-dow',d)));
  const first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate(),
   prevDays=new Date(y,m,0).getDate();
  for(let i=0;i<42;i++){
   let dn,dim=false,mm=m,yy=y;
   if(i<first){dn=prevDays-first+1+i;dim=true;mm=m-1}
   else if(i>=first+days){dn=i-first-days+1;dim=true;mm=m+1}
   else dn=i-first+1;
   const dt=new Date(yy,mm,dn),key=dt.getFullYear()+'-'+dt.getMonth()+'-'+dt.getDate();
   const isToday=dt.toDateString()===now.toDateString();
   const cell=el('button','cal-day'+(dim?' dim':'')+(isToday?' today':''),
     '<span class="dn">'+dn+'</span>'+(EVENTS[key]||[]).map(ev=>'<div class="cal-ev">'+esc(ev)+'</div>').join(''));
   cell.onclick=()=>addEvent(dt,key);
   grid.append(cell);
  }
  rec.body.querySelector('#calPrev').onclick=()=>{m--;if(m<0){m=11;y--}render()};
  rec.body.querySelector('#calNext').onclick=()=>{m++;if(m>11){m=0;y++}render()};
  rec.body.querySelector('#calToday').onclick=()=>{y=now.getFullYear();m=now.getMonth();render()};
 }
 function addEvent(dt,key){
  const old=rec.body.querySelector('.cal-form');if(old)old.remove();
  const bar=el('div','toolbar cal-form',
   '<span style="font-size:13px;font-weight:600">'+dt.getDate()+' de '+MONTHS[dt.getMonth()]+'</span>');
  const inp=el('input');inp.placeholder='Novo compromisso…';
  inp.style.cssText='flex:1;background:var(--field);border:0;border-radius:8px;height:32px;padding:0 11px;outline:0;min-width:0';
  const ok=el('button','btn','Adicionar'),cancel=el('button','btn ghost','Cancelar');
  bar.append(inp,ok,cancel);rec.body.prepend(bar);inp.focus();
  const commit=()=>{if(!inp.value.trim())return bar.remove();
   (EVENTS[key]=EVENTS[key]||[]).push(inp.value.trim());render();
   toast('Compromisso adicionado',inp.value.trim()+' — '+dt.getDate()+' de '+MONTHS[dt.getMonth()]+'.')};
  ok.onclick=commit;cancel.onclick=()=>bar.remove();
  inp.onkeydown=e=>{if(e.key==='Enter')commit();if(e.key==='Escape')bar.remove()};
 }
 render();
};

/* ================= Fotos ================= */
const PHOTOS=[
 {name:'Cidade costeira ao entardecer',pos:'50% 50%',filter:'none',date:'hoje'},
 {name:'Marina e barcos',pos:'88% 55%',filter:'saturate(1.25)',date:'ontem'},
 {name:'Ponte sobre o rio',pos:'52% 72%',filter:'contrast(1.08)',date:'ontem'},
 {name:'Centro histórico',pos:'18% 68%',filter:'sepia(.25)',date:'dom.'},
 {name:'Colinas de outono',pos:'22% 22%',filter:'hue-rotate(-8deg) saturate(1.3)',date:'dom.'},
 {name:'Baía ao pôr do sol',pos:'82% 30%',filter:'brightness(1.08) saturate(1.2)',date:'sáb.'},
 {name:'Igreja e praça',pos:'38% 62%',filter:'contrast(1.12)',date:'sáb.'},
 {name:'Rio entre árvores',pos:'62% 48%',filter:'saturate(1.35)',date:'sex.'},
 {name:'Telhados dourados',pos:'30% 80%',filter:'sepia(.35) saturate(1.2)',date:'sex.'}
];
BUILDERS.photos=function(rec){
 let view=-1,slideTimer=null;
 function render(){
  clearInterval(slideTimer);
  if(view<0){
   rec.titleEl.textContent='Fotos';
   rec.body.innerHTML='<div class="toolbar"><b style="font-size:15px">Biblioteca</b>'+
    '<span style="color:var(--muted)">'+PHOTOS.length+' fotos</span><span style="flex:1"></span>'+
    '<button class="tool-btn" id="phSlide">▶ Apresentação</button></div>'+
    '<div class="mainpane"><div class="photogrid"></div></div>';
   const g=rec.body.querySelector('.photogrid');
   PHOTOS.forEach((p,i)=>{
    const b=el('button','','<img src="'+WALLPAPER+'" alt="'+esc(p.name)+'" style="object-position:'+p.pos+';filter:'+p.filter+'">');
    b.onclick=()=>{view=i;render()};g.append(b);
   });
   rec.body.querySelector('#phSlide').onclick=()=>{view=0;render(true)};
  }else{
   const p=PHOTOS[view];
   rec.titleEl.textContent=p.name;
   rec.body.innerHTML='<div class="toolbar">'+
    '<button class="tool-btn" id="phBack">'+svg('chevL')+' Biblioteca</button>'+
    '<span style="flex:1;text-align:center;color:var(--muted);font-size:13px">'+(view+1)+' de '+PHOTOS.length+' · '+p.date+'</span>'+
    '<button class="tool-btn" id="phWall">Definir como papel de parede</button></div>'+
    '<div class="photo-view"><img src="'+WALLPAPER+'" alt="'+esc(p.name)+'" style="object-position:'+p.pos+';filter:'+p.filter+'">'+
    '<button class="pv-nav" id="phPrev" style="left:14px" aria-label="Anterior">‹</button>'+
    '<button class="pv-nav" id="phNext" style="right:14px" aria-label="Próxima">›</button>'+
    '<div class="pv-cap">'+esc(p.name)+'</div></div>';
   rec.body.querySelector('#phBack').onclick=()=>{view=-1;render()};
   rec.body.querySelector('#phPrev').onclick=()=>{view=(view-1+PHOTOS.length)%PHOTOS.length;render()};
   rec.body.querySelector('#phNext').onclick=()=>{view=(view+1)%PHOTOS.length;render()};
   rec.body.querySelector('#phWall').onclick=()=>{setWallpaper(0);
     toast('Papel de parede definido','“'+p.name+'” agora é o fundo da área de trabalho.')};
  }
 }
 const origRender=render;
 render=function(slideshow){
  origRender();
  if(slideshow&&view>=0)slideTimer=setInterval(()=>{
   view=(view+1)%PHOTOS.length;const keep=true;origRender();
   slideTimer=setInterval(()=>{view=(view+1)%PHOTOS.length;origRender()},3200);
  },3200);
 };
 rec.onClose=()=>clearInterval(slideTimer);
 render();
};

/* ================= Música (sintetizada ao vivo) ================= */
const TRACKS=[
 {title:'Revoada em Campinas',artist:'Sessão sintetizada · funk leve',art:'linear-gradient(150deg,#bf5af2,#5e2b97)',glyph:'♪',chords:[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,196,246.9]],tempo:430,dur:184},
 {title:'Chuva com trovão',artist:'Para dormir · ambiente',art:'linear-gradient(150deg,#2c4a7c,#101c30)',glyph:'☂',chords:[[196,246.9,293.7],[174.6,220,261.6],[146.8,174.6,220],[164.8,196,246.9]],tempo:640,dur:242},
 {title:'Só as novas',artist:'Lançamentos · eletrônico',art:'linear-gradient(150deg,#0a84ff,#003a75)',glyph:'⚡',chords:[[261.6,329.6,392],[220,261.6,329.6],[246.9,293.7,370],[196,246.9,293.7]],tempo:360,dur:167},
 {title:'Só coisa boa',artist:'Modão · acústico',art:'linear-gradient(150deg,#ff9f0a,#9a4a00)',glyph:'♬',chords:[[196,246.9,293.7],[261.6,329.6,392],[220,261.6,329.6],[293.7,370,440]],tempo:520,dur:205}
];
BUILDERS.music=function(rec){
 let cur=0,playing=false,prog=0,timer=null,stepTimer=null,step=0;
 let ctx=null,gain=null;
 function ensureAudio(){
  if(ctx)return;
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  gain=ctx.createGain();gain.gain.value=state.volume/100*.5;gain.connect(ctx.destination);
  window._musicGain=gain;
 }
 function playStep(){
  const t=TRACKS[cur],chord=t.chords[Math.floor(step/2)%t.chords.length];
  chord.forEach((f,i)=>{
   const o=ctx.createOscillator(),g=ctx.createGain();
   o.type=i===0?'sine':'triangle';o.frequency.value=f*(step%2?2:1);
   const now=ctx.currentTime;
   g.gain.setValueAtTime(0,now);
   g.gain.linearRampToValueAtTime(i===0?.16:.07,now+.04);
   g.gain.exponentialRampToValueAtTime(.0001,now+t.tempo/1000*1.9);
   o.connect(g);g.connect(gain);o.start(now);o.stop(now+t.tempo/1000*2);
  });
  step++;
 }
 function fmt(s){return Math.floor(s/60)+':'+pad(Math.floor(s%60))}
 function render(){
  const t=TRACKS[cur];
  rec.body.innerHTML='<div class="music-hero">'+
   '<div class="music-art" style="background:'+t.art+'">'+t.glyph+'</div>'+
   '<div><div style="font-size:12px;color:#fc8aa0;font-weight:700;letter-spacing:.05em">TOCANDO AGORA</div>'+
   '<h2 style="margin:4px 0 2px;font-size:23px;color:#fff">'+esc(t.title)+'</h2>'+
   '<div style="color:rgba(255,255,255,.72)">'+esc(t.artist)+'</div>'+
   '<div style="color:rgba(255,255,255,.5);font-size:12.5px;margin-top:8px">Áudio gerado ao vivo pelo protótipo — na versão nativa, sua biblioteca real entra aqui.</div></div></div>'+
   '<div class="mainpane" id="muList"></div>'+
   '<div class="playerbar">'+
    '<button class="p-btn" id="muPrev" aria-label="Anterior">⏮</button>'+
    '<button class="p-btn" id="muPlay" aria-label="Tocar ou pausar" style="font-size:25px">'+(playing?'⏸':'▶')+'</button>'+
    '<button class="p-btn" id="muNext" aria-label="Próxima">⏭</button>'+
    '<span id="muTime" style="font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums">'+fmt(prog)+'</span>'+
    '<div class="progress" id="muProg"><i style="width:'+(prog/t.dur*100)+'%"></i></div>'+
    '<span style="font-size:12.5px;color:var(--muted)">'+fmt(t.dur)+'</span></div>';
  const list=rec.body.querySelector('#muList');
  TRACKS.forEach((tr,i)=>{
   const b=el('button','track'+(i===cur?' on':''),
    '<span class="t-art" style="background:'+tr.art+'">'+tr.glyph+'</span>'+
    '<span style="flex:1"><b>'+esc(tr.title)+'</b><small>'+esc(tr.artist)+'</small></span>'+
    '<span style="color:var(--muted);font-size:12.5px">'+fmt(tr.dur)+'</span>');
   b.onclick=()=>{cur=i;prog=0;step=0;start();render()};
   list.append(b);
  });
  rec.body.querySelector('#muPlay').onclick=()=>playing?pause():start();
  rec.body.querySelector('#muPrev').onclick=()=>{cur=(cur-1+TRACKS.length)%TRACKS.length;prog=0;step=0;if(playing)restartSteps();render()};
  rec.body.querySelector('#muNext').onclick=()=>next();
  rec.body.querySelector('#muProg').onclick=e=>{
   const r=e.currentTarget.getBoundingClientRect();
   prog=Math.round((e.clientX-r.left)/r.width*TRACKS[cur].dur);render()};
 }
 function restartSteps(){clearInterval(stepTimer);stepTimer=setInterval(playStep,TRACKS[cur].tempo)}
 function start(){
  ensureAudio();ctx.resume();playing=true;
  playStep();restartSteps();
  clearInterval(timer);
  timer=setInterval(()=>{prog++;
   if(prog>=TRACKS[cur].dur)return next();
   const bar=rec.body.querySelector('#muProg i'),tm=rec.body.querySelector('#muTime');
   if(bar)bar.style.width=(prog/TRACKS[cur].dur*100)+'%';
   if(tm)tm.textContent=fmt(prog);
  },1000);
  render();
 }
 function pause(){playing=false;clearInterval(timer);clearInterval(stepTimer);render()}
 function next(){cur=(cur+1)%TRACKS.length;prog=0;step=0;if(playing)restartSteps();render()}
 rec.onClose=()=>{clearInterval(timer);clearInterval(stepTimer);if(ctx)ctx.close()};
 render();
};
/* ================= Terminal ================= */
BUILDERS.terminal=function(rec){
 rec.body.innerHTML='<div class="term"></div>';
 const term=rec.body.querySelector('.term');
 const hist=[];let hi=0;
 function print(html){const d=el('div','',html);term.insertBefore(d,line);term.scrollTop=term.scrollHeight}
 function printText(t){const pre=el('pre','');pre.textContent=t;term.insertBefore(pre,line);term.scrollTop=term.scrollHeight}
 const line=el('div','term-line','<span><span class="prompt">dione@iphone</span> <span class="path">~</span> %</span>');
 const input=document.createElement('input');
 input.setAttribute('aria-label','Comando do terminal');input.autocomplete='off';
 input.spellcheck=false;
 line.append(input);term.append(line);
 printText('Desktop para iPhone — Terminal\nDigite "ajuda" para ver os comandos.');
 const CMDS={
  ajuda:()=>'Comandos: ajuda · ls · abrir <app> · data · eco <texto> · sistema · papel · tela-cheia · limpar',
  ls:()=>Object.keys(FS).join('   '),
  data:()=>new Date().toLocaleString('pt-BR'),
  sistema:()=>'Desktop para iPhone (protótipo web)\nTela: '+innerWidth+'×'+innerHeight+' · '+(devicePixelRatio||1)+'x\nApps abertos: '+[...state.windows.keys()].map(id=>appDef(id).name).join(', '),
  papel:()=>{cycleWallpaper();return 'Papel de parede trocado.'},
  'tela-cheia':()=>{goFullscreen();return 'Entrando em tela cheia…'},
  quem:()=>'dione'
 };
 function run(raw){
  const cmd=raw.trim();if(!cmd)return;
  hist.push(cmd);hi=hist.length;
  const [head,...rest]=cmd.split(/\s+/),arg=rest.join(' ');
  if(head==='limpar'){term.querySelectorAll(':scope > div:not(.term-line), :scope > pre').forEach(n=>n.remove());return}
  if(head==='eco')return printText(arg);
  if(head==='abrir'){
   const id=allAppIds().find(k=>appDef(k).name.toLowerCase().startsWith(arg.toLowerCase()))||arg.toLowerCase();
   if(appDef(id)){openApp(id);return printText('Abrindo '+appDef(id).name+'…')}
   return printText('App não encontrado: '+arg+'\nApps: '+allAppIds().map(k=>appDef(k).name).join(', '));
  }
  if(CMDS[head])return printText(CMDS[head]());
  printText('comando não encontrado: '+head+' — digite "ajuda"');
 }
 input.addEventListener('keydown',e=>{
  if(e.key==='Enter'){
   print('<span class="prompt">dione@iphone</span> <span class="path">~</span> % '+esc(input.value));
   const v=input.value;input.value='';run(v);term.scrollTop=term.scrollHeight;
  }
  if(e.key==='ArrowUp'){e.preventDefault();if(hi>0)input.value=hist[--hi]||''}
  if(e.key==='ArrowDown'){e.preventDefault();hi=Math.min(hist.length,hi+1);input.value=hist[hi]||''}
 });
 term.addEventListener('click',()=>input.focus());
 setTimeout(()=>input.focus(),120);
};

/* ================= Ajustes ================= */
BUILDERS.settings=function(rec){
 let section='geral';
 const WPS=[
  {name:'Cidade costeira',html:'<img src="'+WALLPAPER+'" alt="">'},
  {name:'Crepúsculo',html:'<i style="background:linear-gradient(160deg,#0b1e4b,#7a3a8c 70%,#e0653a)"></i>'},
  {name:'Floresta',html:'<i style="background:linear-gradient(150deg,#06231f,#1d8a6e 70%,#a8d86e)"></i>'},
  {name:'Noite',html:'<i style="background:radial-gradient(120% 90% at 20% 0%,#3a2a6e,#050510)"></i>'}
 ];
 function row(title,sub,control){
  return '<div class="set-row"><div class="grow"><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div>'+control+'</div>';
 }
 function render(){
  rec.body.innerHTML='<div class="split"><aside class="sidebar"></aside><div class="mainpane"></div></div>';
  const side=rec.body.querySelector('.sidebar'),main=rec.body.querySelector('.mainpane');
  side.innerHTML='<div style="display:flex;align-items:center;gap:11px;padding:6px 8px 14px">'+
   '<div class="avatar" style="width:46px;height:46px;font-size:20px">D</div>'+
   '<div><b>Dione</b><div style="color:var(--muted);font-size:12px">Conta do desktop</div></div></div>';
  [['geral','Geral','gear'],['aparencia','Aparência','moon'],['tela','Tela e TV','expand'],
   ['dock','Dock','grid'],['about','Sobre','help']].forEach(([id,name,icon])=>{
   const b=el('button','side-item'+(section===id?' on':''),svg(icon)+name);
   b.onclick=()=>{section=id;render()};side.append(b);
  });
  if(section==='geral'){
   main.innerHTML='<h2 style="padding:18px 18px 4px;margin:0">Geral</h2>'+
    row('Wi-Fi',state.wifi?'Conectado':'Desligado','<button class="switch'+(state.wifi?' on':'')+'" data-sw="wifi" aria-label="Wi-Fi"></button>')+
    row('Bluetooth','Teclado e mouse sem fio','<button class="switch'+(state.bt?' on':'')+'" data-sw="bt" aria-label="Bluetooth"></button>')+
    row('Modo Avião','Desliga Wi-Fi e Bluetooth','<button class="switch'+(state.plane?' on':'')+'" data-sw="plane" aria-label="Modo Avião"></button>')+
    row('Foco','Silencia notificações','<button class="switch'+(state.focusMode?' on':'')+'" data-sw="focusMode" aria-label="Foco"></button>')+
    row('Armazenamento','44 GB usados de 256 GB','<span style="color:var(--muted)">212 GB livres</span>')+
    '<div style="padding:16px 18px"><div style="height:9px;border-radius:5px;background:var(--field);overflow:hidden;display:flex">'+
    '<i style="width:9%;background:#0a84ff"></i><i style="width:5%;background:#bf5af2"></i><i style="width:3.2%;background:#ff9f0a"></i></div>'+
    '<div style="display:flex;gap:16px;margin-top:9px;font-size:12px;color:var(--muted)">'+
    '<span>● Apps</span><span>● Fotos</span><span>● Documentos</span><span>○ Livre</span></div></div>';
  }
  if(section==='aparencia'){
   main.innerHTML='<h2 style="padding:18px 18px 4px;margin:0">Aparência</h2>'+
    row('Modo claro','Janelas e menus claros','<button class="switch'+(state.light?' on':'')+'" id="setLight" aria-label="Modo claro"></button>')+
    '<div class="set-row"><div class="grow"><b>Cor de destaque</b><small>Botões, seleções e destaques</small></div>'+
    '<div class="accent-pick">'+['#0a84ff','#bf5af2','#ff375f','#ff9f0a','#30d158','#64d2ff'].map(c=>
      '<button data-accent="'+c+'" style="background:'+c+'" class="'+(state.accent===c?'on':'')+'" aria-label="Cor '+c+'"></button>').join('')+'</div></div>'+
    '<h3 style="padding:16px 18px 2px;margin:0">Papel de parede</h3>'+
    '<div class="wp-pick">'+WPS.map((w,i)=>'<button data-wp="'+i+'" class="'+(state.wallpaper===i?'on':'')+'" title="'+w.name+'" aria-label="'+w.name+'">'+w.html+'</button>').join('')+'</div>';
   main.querySelector('#setLight').onclick=()=>{setAppearance(!state.light);render()};
   main.querySelectorAll('[data-accent]').forEach(b=>b.onclick=()=>{
    state.accent=b.dataset.accent;
    document.documentElement.style.setProperty('--accent',state.accent);
    document.documentElement.style.setProperty('--sel',state.accent);
    render()});
   main.querySelectorAll('[data-wp]').forEach(b=>b.onclick=()=>{setWallpaper(+b.dataset.wp);render()});
  }
  if(section==='tela'){
   main.innerHTML='<h2 style="padding:18px 18px 4px;margin:0">Tela e TV</h2>'+
    row('Resolução atual',innerWidth+' × '+innerHeight+' pontos · escala '+(devicePixelRatio||1)+'x','')+
    row('Tela cheia','Oculta as barras do navegador na TV','<button class="btn" id="setFull">Ativar</button>')+
    row('Brilho','Escurece o desktop (não a tela do iPhone)',
      '<input type="range" id="setBright" min="25" max="100" value="'+state.brightness+'" aria-label="Brilho">')+
    '<div style="padding:16px 18px;color:var(--muted);line-height:1.6">'+
    '<b style="color:var(--text)">Para usar na TV:</b> conecte o iPhone com cabo USB-C → HDMI, abra esta página, '+
    'gire o aparelho e ative a tela cheia. O passo a passo completo está no app <b style="color:var(--text)">Ajuda — usar na TV</b>.</div>';
   main.querySelector('#setFull').onclick=goFullscreen;
   main.querySelector('#setBright').oninput=e=>{state.brightness=+e.target.value;
    $('#brightness').style.opacity=((100-state.brightness)/100*.72).toFixed(2)};
  }
  if(section==='dock'){
   main.innerHTML='<h2 style="padding:18px 18px 4px;margin:0">Dock</h2>'+
    row('Tamanho dos ícones','Arraste para ajustar',
      '<input type="range" id="setDock" min="40" max="68" value="'+(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--dock-size'))||52)+'" aria-label="Tamanho do dock">')+
    row('Magnificação','Ícones crescem ao passar o mouse','<span style="color:var(--muted)">Sempre ligada</span>')+
    row('Instalar site como app','Adiciona um site ao dock','<button class="btn ghost" id="setInstall">Instalar…</button>');
   main.querySelector('#setDock').oninput=e=>
    document.documentElement.style.setProperty('--dock-size',e.target.value+'px');
   main.querySelector('#setInstall').onclick=installSitePrompt;
  }
  if(section==='about'){
   main.innerHTML='<div style="text-align:center;padding:34px 24px">'+
    '<div style="font-size:64px;font-weight:200;line-height:1">◆</div>'+
    '<h2 style="margin:12px 0 2px">Desktop para iPhone</h2>'+
    '<div style="color:var(--muted)">Protótipo web · versão 1.0</div>'+
    '<div style="max-width:420px;margin:26px auto 0;text-align:left">'+
    row('Aparelho','iPhone (USB-C)','')+
    row('Tela',innerWidth+' × '+innerHeight+' · '+(devicePixelRatio||1)+'x','')+
    row('Janelas abertas',String(state.windows.size),'')+
    row('Apps instalados',String(allAppIds().length),'')+
    '</div>'+
    '<p style="color:var(--muted);line-height:1.6;max-width:480px;margin:22px auto 0">'+
    'Este protótipo reproduz a experiência de desktop — janelas, dock, busca, arquivos e apps — '+
    'rodando no navegador. Para ocupar a TV de verdade, sem espelhar a tela do celular, o próximo passo é a casca nativa em Swift '+
    'que desenha este mesmo desktop direto na tela externa.</p></div>';
  }
  main.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{
   const k=b.dataset.sw;state[k]=!state[k];
   if(k==='plane'&&state.plane){state.wifi=false;state.bt=false}
   $('#mbWifi').style.opacity=state.wifi?1:.35;render()});
 }
 settingsGo=s=>{section=s;render()};
 render();
};

/* ================= Ajuda ================= */
BUILDERS.help=function(rec){
 rec.body.innerHTML='<div class="help-body">'+
  '<h2>Usar o desktop na TV</h2>'+
  '<p>Este é o seu desktop estilo XeOS rodando no iPhone: janelas que arrastam, redimensionam e encaixam, dock com magnificação, busca inteligente, arquivos, navegador com abas e sites instalados como apps.</p>'+
  '<div class="steps">'+
   '<div class="step"><div class="n">1</div><p><b>Conecte o cabo</b><br>USB-C → HDMI do iPhone para a TV ou monitor. Sem cabo, use AirPlay — a imagem chega espelhada.</p></div>'+
   '<div class="step"><div class="n">2</div><p><b>Abra esta página</b><br>Melhor ainda: Compartilhar → “Adicionar à Tela de Início” e abrir pelo ícone, sem barras do navegador.</p></div>'+
   '<div class="step"><div class="n">3</div><p><b>Tela cheia</b><br>Toque no ícone de controles na barra superior → Tela cheia, e gire o iPhone para paisagem.</p></div>'+
   '<div class="step"><div class="n">4</div><p><b>Teclado e mouse</b><br>Conecte por Bluetooth nas Ajustes do iPhone. O cursor e os atalhos funcionam como num computador.</p></div>'+
  '</div>'+
  '<h3>O que já funciona aqui</h3>'+
  '<ul>'+
   '<li><b>Janelas de verdade:</b> arraste pela barra de título, redimensione pelas bordas, minimize para o dock, maximize no botão verde e encaixe nas laterais arrastando até a borda.</li>'+
   '<li><b>Dock:</b> magnificação com o mouse, ponto indicando app aberto, botão direito com opções e Lixeira funcional.</li>'+
   '<li><b>Busca inteligente:</b> <span class="kbd">Ctrl</span>+<span class="kbd">Espaço</span> encontra apps e arquivos, faz contas e busca na web.</li>'+
   '<li><b>Visão geral:</b> <span class="kbd">Ctrl</span>+<span class="kbd">↑</span> mostra todas as janelas; <span class="kbd">Alt</span>+<span class="kbd">Tab</span> alterna entre apps.</li>'+
   '<li><b>Sites como apps:</b> no Navegador, ícone de grade instala qualquer site no dock, em janela própria.</li>'+
   '<li><b>Apps:</b> Arquivos, Navegador com abas, Notas, Calculadora, Calendário, Fotos com apresentação, Música, Terminal e Ajustes.</li>'+
  '</ul>'+
  '<h3 id="helpKeys">Atalhos de teclado</h3>'+
  '<p><span class="kbd">Ctrl</span>+<span class="kbd">Espaço</span> busca · <span class="kbd">Ctrl</span>+<span class="kbd">↑</span> visão geral · '+
  '<span class="kbd">Alt</span>+<span class="kbd">Tab</span> alternar apps · <span class="kbd">⌘</span>+<span class="kbd">W</span> fechar · '+
  '<span class="kbd">⌘</span>+<span class="kbd">M</span> minimizar · <span class="kbd">Esc</span> fechar painéis</p>'+
  '<h3>Limites honestos deste protótipo</h3>'+
  '<p>Rodando no navegador, ele <b>não</b> consegue desenhar uma imagem diferente na TV e no celular ao mesmo tempo — o iOS só permite isso para um app nativo usando a tela externa. '+
  'Por isso, com cabo ou AirPlay, a TV mostra este desktop espelhado (em tela cheia, ele preenche a TV). '+
  'Arquivos, notas e compromissos aqui são de exemplo e vivem só nesta sessão. '+
  'O passo seguinte para virar “nativo” é a casca Swift: ela detecta a TV, desenha este mesmo desktop nela em resolução total e deixa o iPhone livre como trackpad.</p>'+
  '<p style="margin-top:20px"><button class="btn" id="helpFull">Ativar tela cheia agora</button></p>'+
  '</div>';
 rec.body.querySelector('#helpFull').onclick=goFullscreen;
};

/* ================= Inicialização ================= */
function init(){
 buildDock();buildDeskIcons();tickClock();
 setInterval(tickClock,1000);
 const wide=innerWidth>760;
 if(wide){
  const f=openApp('finder');
  f.el.style.left='204px';f.el.style.top='64px';
  f.el.style.width=Math.min(720,innerWidth*.47)+'px';
  f.el.style.height=Math.min(500,innerHeight-170)+'px';
  const b=openApp('browser');
  b.el.style.left='auto';b.el.style.right='3.5%';
  b.el.style.top='92px';
  b.el.style.width=Math.min(880,innerWidth*.56)+'px';
  b.el.style.height=Math.min(580,innerHeight-180)+'px';
  const n=openApp('notes');
  n.el.style.left='238px';n.el.style.top='auto';
  n.el.style.bottom='104px';
  n.el.style.width='430px';n.el.style.height='300px';
  focusWin('browser');
 }else{
  const b=openApp('browser');
  b.el.style.left='6px';b.el.style.top='38px';
  b.el.style.width=(innerWidth-12)+'px';
  b.el.style.height=(innerHeight-118)+'px';
 }
 setTimeout(()=>toast('Bem-vindo ao seu desktop, Dione',
   wide?'Arraste as janelas, encaixe nas bordas e abra os apps no dock. Ctrl+Espaço busca tudo.'
       :'Toque nos apps do dock para abrir janelas. Na TV, gire o iPhone e ative a tela cheia.'),1500);
}
/* tela de inicialização */
(function boot(){
 init(); /* desktop monta atrás da tela de boot */
 const bar=$('#bootBar');let p=0;
 const iv=setInterval(()=>{
  p=Math.min(100,p+22+Math.random()*20);bar.style.width=p+'%';
  if(p>=100){clearInterval(iv);
   const b=$('#boot');b.style.opacity='0';
   setTimeout(()=>b.remove(),420)}
 },130);
})();
