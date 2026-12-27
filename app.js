(function(){
"use strict";
var T=window.TULUM, DAYS=T.DAYS, P=T.P, DAY={}, photos=window.photos||{};
DAYS.forEach(function(d){DAY[d.id]=d;});
function $(s,r){return (r||document).querySelector(s);}
function add(n,c){ if(c==null||c===false) return; if(Array.isArray(c)){c.forEach(function(x){add(n,x);});return;} n.appendChild(c.nodeType?c:document.createTextNode(String(c))); }
function el(tag,attrs){
  var n=document.createElement(tag),k,v,i;
  if(attrs) for(k in attrs){ v=attrs[k]; if(v==null||v===false) continue;
    if(k==="class") n.className=v; else if(k==="text") n.textContent=v;
    else if(k.slice(0,2)==="on") n.addEventListener(k.slice(2),v);
    else n.setAttribute(k,v===true?"":v); }
  for(i=2;i<arguments.length;i++) add(n,arguments[i]);
  return n;
}

/* ---------- saved state ----------
   Every choice is one record keyed "<day>__<item>" (or "<day>__skip_<slot>", "todo__<id>").
   It is kept in this browser first. If a shared store is present it is mirrored there:
   either window.PLANNER_STORE {subscribe(collection,cb), set(collection,key,value), remove(collection,key)}
   or the Claude artifact database. Collections: "picks" {k,on:true,at} and "notes" {k,text,at}. */
var LS="tulum-week-planner", store={mine:{},notes:{}};
try{ var s0=JSON.parse(localStorage.getItem(LS)||"null"); if(s0&&typeof s0==="object"){ store.mine=s0.mine||{}; store.notes=s0.notes||{}; } }catch(e){}
function save(){ try{localStorage.setItem(LS,JSON.stringify(store));}catch(e){} }
var remote={}, remoteNotes={}, db=null, flushed=false, fails=0, syncState="local";
var KEY=/^[a-z0-9]+__[a-z0-9_]+$/;
function picked(k){ return (k in store.mine)? !!store.mine[k] : !!remote[k]; }
function noteVal(d){ return (d in store.notes)? store.notes[d] : (remoteNotes[d]||""); }
var chain={};
function push(path,k,val){
  if(!db||fails>=3) return;
  chain[path+k]=(chain[path+k]||Promise.resolve()).then(function(){
    var ref=db.doc(path+"/"+k);
    if(val===null) return ref.delete();
    return ref.set(val);
  }).then(function(){ fails=0; if(syncState!=="shared"){syncState="shared";paintFoot();} })
    .catch(function(){ fails++; syncState="readonly"; paintFoot(); });
}
function setPick(k,want){
  if(picked(k)===want) return;
  store.mine[k]=want;
  if(!want&&!remote[k]) delete store.mine[k];
  save();
  push("picks",k, want?{k:k,on:true,at:Date.now()}:null);
}
function setNote(d,text){
  text=String(text).slice(0,1500);
  if(text===noteVal(d)) return;
  if(text===""&&!remoteNotes[d]) delete store.notes[d]; else store.notes[d]=text;
  save();
  push("notes",d,{k:d,text:text,at:Date.now()});
}
function onPicks(snap){
  var cache=!!(snap&&snap.metadata&&snap.metadata.fromCache), docs=(snap&&snap.docs)||[], next={};
  docs.forEach(function(s){ var v=null; try{v=s.data();}catch(e){} if(v&&typeof v.k==="string"&&v.on===true&&KEY.test(v.k)) next[v.k]=true; });
  if(cache&&!docs.length) return;
  remote=next;
  for(var k in store.mine){ if(!!store.mine[k]===!!remote[k]) delete store.mine[k]; }
  save(); applyPicks();
  if(!cache&&!flushed){ flushed=true; if(syncState==="local"){syncState="shared";paintFoot();}
    for(var m in store.mine) push("picks",m, store.mine[m]?{k:m,on:true,at:Date.now()}:null);
    for(var d in store.notes) push("notes",d,{k:d,text:store.notes[d],at:Date.now()}); }
}
function onNotes(snap){
  var cache=!!(snap&&snap.metadata&&snap.metadata.fromCache), docs=(snap&&snap.docs)||[], next={};
  docs.forEach(function(s){ var v=null; try{v=s.data();}catch(e){} if(v&&typeof v.k==="string"&&DAY[v.k]&&typeof v.text==="string") next[v.k]=v.text.slice(0,1500); });
  if(cache&&!docs.length) return;
  remoteNotes=next;
  for(var d in store.notes){ if(store.notes[d]===(remoteNotes[d]||"")) delete store.notes[d]; }
  save(); applyNotes();
}
function initShared(){
  var ext=window.PLANNER_STORE;
  if(ext&&typeof ext.subscribe==="function"){
    db={doc:function(path){ var i=path.indexOf("/"), c=path.slice(0,i), k=path.slice(i+1);
      return {set:function(v){return Promise.resolve(ext.set(c,k,v));}, delete:function(){return Promise.resolve(ext.remove(c,k));}}; }};
    var wrap=function(rows){ return {docs:(rows||[]).map(function(r){return {data:function(){return r;}};})}; };
    try{ ext.subscribe("picks",function(rows){try{onPicks(wrap(rows));}catch(e){}}); ext.subscribe("notes",function(rows){try{onNotes(wrap(rows));}catch(e){}}); }catch(e){}
    return;
  }
  try{
    if(!window.claude||typeof window.claude.use!=="function") return;
    Promise.resolve(window.claude.use("db")).then(function(d){
      if(!d) return; db=d;
      try{ db.collection("picks").onSnapshot(function(s){try{onPicks(s);}catch(e){}},function(){}); }catch(e){}
      try{ db.collection("notes").onSnapshot(function(s){try{onNotes(s);}catch(e){}},function(){}); }catch(e){}
    }).catch(function(){});
  }catch(e){}
}

/* ---------- one choice per slot ----------
   A slot shows its first option until another is picked. An optional slot (drinks, a walk)
   shows nothing until one is picked. "Leave this free" is stored as "<day>__skip_<slot>". */
function skipKey(d,s){ return d.id+"__skip_"+s.id; }
/* What was picked by hand: an option id, null for "left free", undefined for nothing yet. */
function explicit(d,s){
  if(picked(skipKey(d,s))) return null;
  for(var i=0;i<s.opts.length;i++){ if(picked(d.id+"__"+s.opts[i])) return s.opts[i]; }
  return undefined;
}
/* With nothing picked, a slot suggests its first option, skipping any whose group ("grp", such as
   the ruins) is already in the day: chosen in an earlier slot, or picked by hand in a later one. */
function chosen(d,s){
  var e=explicit(d,s); if(e!==undefined) return e;
  if(s.optional) return null;
  var taken={}, at=d.slots.indexOf(s);
  d.slots.forEach(function(o,j){
    if(o===s) return;
    var id=j<at?chosen(d,o):explicit(d,o);
    if(id&&P[id].grp) taken[P[id].grp]=1;
  });
  for(var i=0;i<s.opts.length;i++){ var g=P[s.opts[i]].grp; if(!g||!taken[g]) return s.opts[i]; }
  return s.opts[0];
}
function choose(d,s,id){
  s.opts.forEach(function(o,i){ setPick(d.id+"__"+o, o===id&&(i>0||!!s.optional||!!P[o].grp)); });
  setPick(skipKey(d,s), id===null&&!s.optional);
}

function mapUrl(q){ return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q); }
/* Who a stop is for: "IH", "VZ" or "both". */
function whoChips(w){
  if(!w) return null;
  var list=w==="both"?["IH","VZ"]:[w];
  return el("span",{class:"who",role:"img","aria-label":w==="both"?"IH and VZ together":w+" only"},
    list.map(function(x){ return face("span",x); }));
}
/* One traveller's circle: their photo when the trip has one, else their initials. */
function face(tag,x,named){
  var f=T.PEOPLE&&T.PEOPLE[x], hide=named?null:"true";
  return f? el(tag,{class:"av pic "+x.toLowerCase(),"aria-hidden":hide},el("img",{src:"img/"+f+".jpg",alt:named?x:""}))
          : el(tag,{class:"av "+x.toLowerCase(),"aria-hidden":hide,text:x});
}
function eats(p){
  return [p.ih?el("p",{class:"who-eats"},face("b","IH",true),el("span",null,p.ih)):null,
          p.vz?el("p",{class:"who-eats"},face("b","VZ",true),el("span",null,p.vz)):null];
}
function details(p){
  var d=el("div",{class:"details"}), dl=el("dl");
  function row(a,b){ if(b) add(dl,el("div",null,el("dt",{text:a}),el("dd",{text:b}))); }
  row("Hours",p.h); row("Getting there",p.go); row("Booking",p.b);
  (p.x||[]).forEach(function(r){ row(r[0],r[1]); });
  if(dl.childNodes.length) add(d,dl);
  if(p.s){ var ol=el("ol",{class:"steps"}); p.s.forEach(function(s){ add(ol,el("li",null,el("span",{class:"st",text:s[0]}),el("span",{text:s[1]}))); }); add(d,ol); }
  var links=el("p",{class:"links"});
  if(p.m) add(links,el("a",{href:mapUrl(p.m),target:"_blank",rel:"noopener",text:"Open in Maps"}));
  if(p.u) add(links,el("a",{href:p.u,target:"_blank",rel:"noopener",text:p.ul||"Website"}));
  if(p.u2) add(links,el("a",{href:p.u2,target:"_blank",rel:"noopener",text:p.ul2||"Another link"}));
  if(links.childNodes.length) add(d,links);
  return d;
}
const paths={
calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1",
map:"M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15",
book:"M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14",
moon:"M20.5 14A9 9 0 0 1 10 3 9.1 9.1 0 1 0 20.5 14Z",
sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
clock:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
note:"M13 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M18 3a2.2 2.2 0 0 1 3 3L11 16l-4 1 1-4z",
heart:"M12 21S2 15 2 8.5C2 2.7 9 1 12 6c3-5 10-3.3 10 2.5C22 15 12 21 12 21Z",
fork:"M3 3v5q0 4 4 4t4-4V3m-4 0v18M20 21V3q-5 3-5 11h5",
walk:"M16 4a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 1 1 3.6 0M6 12l1-4 5-1 3 5 4 1M12 7l-2 7 5 3 1 5M10 14l-2 5-4 3",
drink:"M3 4h18l-9 10zm9 10v7m-5 0h10M7 8h10",
pin:"M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
money:"M2 5h20v14H2zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 12h.1m13.8 0h.1",
swap:"M3 7h17l-4-4M21 17H4l4 4",
x:"M5 5l14 14M19 5 5 19",
search:"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6",
down:"M6 9l6 6 6-6",check:"M4 12l5 5L20 6",
grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
list:"M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
coffee:"M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 9h2a3 3 0 1 1 0 6h-2M6 2v2m4-2v2m4-2v2",
waves:"M2 7q3-3 6 0t6 0 7 0M2 12q3-3 6 0t6 0 7 0M2 17q3-3 6 0t6 0 7 0",
mask:"M3 8q0-2 2-2h14q2 0 2 2v4q0 3-3 3h-2l-2-3h-4l-2 3H6q-3 0-3-3zM19 6V4q0-1 1-1m-1 12v2q0 3-3 3h-3",
spa:"M12 5c2.5 3 2.5 8 0 13c-2.5-5-2.5-10 0-13zM12 18c-4 0-7-2.5-8-7c3.5 0 6 1.5 8 7zM12 18c4 0 7-2.5 8-7c-3.5 0-6 1.5-8 7zM5 21h14"
};
function icon(name,size=18){
 const ns="http://www.w3.org/2000/svg",i=document.createElementNS(ns,"svg"),p=document.createElementNS(ns,"path");
 for(const [k,v] of Object.entries({viewBox:"0 0 24 24",width:size,height:size,fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}))i.setAttribute(k,v);
 p.setAttribute("d",paths[name]);i.append(p);return i
}
const div=(cls,...a)=>el('div',{class:cls},...a),span=(cls,...a)=>el('span',{class:cls},...a);
function button(cls,label,fn,...a){return el("button",{type:"button",class:cls,"aria-label":label,onclick:fn},...a)}
const main=$("#main"), modal=$("#popup"),theme=$("#theme"),root=document.documentElement;
function pref(key){try{return localStorage.getItem('tulum-'+key)}catch{}}
function remember(key,v){try{localStorage.setItem('tulum-'+key,v)}catch{}}
/* Theme follows the device until the button is used; after that the choice is remembered. */
let themePref=pref('theme'), compact=pref('view')==='list';
const sysDark=()=>!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
const isDark=()=>themePref?themePref==='dark':sysDark();
function paintTheme(){
 if(themePref)root.setAttribute('data-theme',themePref);else root.removeAttribute('data-theme');
 theme.replaceChildren(icon(isDark()?"sun":"moon",21));
 theme.setAttribute('aria-label',isDark()?'Use light theme':'Use dark theme');
}
theme.onclick=()=>{themePref=isDark()?'light':'dark';remember('theme',themePref);paintTheme()};paintTheme();
/* The cover photo comes from the photo list when it has one, else from a free-licence photo. */
const cover=$("#cover");
cover.style.setProperty('--cover','url(img/'+(T.COVER?T.COVER+'.jpg':photos.coast?photos.coast[0]:'ruins.jpg')+')');
if(T.COVER)cover.classList.add('ours');else if(photos.coast)cover.classList.add('flip');
if(T.PEOPLE)document.querySelectorAll('.avatars span').forEach(s=>{const x=s.textContent,f=T.PEOPLE[x];if(f)s.replaceChildren(el('img',{src:'img/'+f+'.jpg',alt:x}))});
let day=DAYS.find(d=>d.ymd.join('-')===new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Cancun'}).format(new Date()).split('-').map(Number).join('-'))||DAYS[0];
let view='plan', filter='all',term='',savedOnly=false;
const titles={dive:'VZ’s dive',dinner:'Dinner',lunch:'Lunch',bar:'Drinks',cafe:'Breakfast',swim:'Snorkeling',trip:'Day trip',class:'Class',spa:'Massage',nye:'New Year’s Eve',beach:'Beach',see:'Sightseeing'};
const kinds={dive:'mask',dinner:'fork',lunch:'fork',cafe:'coffee',bar:'drink',nye:'drink',see:'walk',beach:'sun',swim:'waves',trip:'map',class:'sun',spa:'spa'};
/* A place's photo: its own entry in the photo list, another place's entry (ph), or a credited
   free-licence file (img). With none of those it gets a plain tile with its icon. */
function photoFile(id){const p=P[id],own=photos[p.ph||id];return own?own[0]:p.img?p.img+'.jpg':null}
function picture(id){
 const p=P[id],f=photoFile(id);
 if(!f)return el('span',{class:'tile '+p.k,'aria-hidden':'true'},icon(kinds[p.k],46));
 const own=photos[p.ph||id];
 return el("img",{src:'img/'+f,alt:own?(id==='rincon'?'Chiapas tacos, illustrative photo':p.n):(p.alt||p.n),class:'photo '+id,loading:view==='options'?'lazy':'eager'});
}
function clock(t){const [hh,mm]=t.split(':');return (Number(hh)%12||12)+':'+mm+' '+(+hh<12?'AM':'PM')}
function show(...args){
 modal.replaceChildren(button("close round","Close",()=>modal.close(),icon("x",20)),...args);
 if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('button').focus({preventScroll:true});
}
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function heart(id){
 const key='fav__'+id;
 const b=button('round heart','',()=>{setPick(key,!picked(key));paint();if(view==='options')paintPlaces()},icon('heart',20));
 function paint(){b.setAttribute("aria-pressed",String(picked(key)));b.title=(picked(key)?'Remove from saved':'Save')+' · '+P[id].n;b.setAttribute("aria-label",b.title)}
 paint();return b
}
function meta(p){return div("meta",p.w?span("",icon("pin",16),p.w):null,p.c?span("",icon("money",16),p.c):null)}
/* When a stop starts: a time set for this day, the plan's own fixed start, the place's opening
   time if that is later than the slot, or the slot's time. */
function slotTime(s){
 let t=s.time;
 (s.timeIf||[]).forEach(([sid,oid,when])=>{const o=day.slots.find(z=>z.id===sid);if(o&&chosen(day,o)===oid)t=when});
 return t
}
function stopTime(s,id){
 const base=slotTime(s);
 if(!id)return base;
 const p=P[id];
 if(s.times&&s.times[id])return s.times[id];
 if(p.at)return p.at;
 if(p.open&&p.open>base)return p.open;
 return base
}
const timeText=(s,id)=>s.timeLabel||(id&&P[id].tl)||clock(stopTime(s,id));
const fixed=s=>s.who==='VZ';
function select(s,id){choose(day,s,id);if(modal.open)modal.close();renderDay()}
function typeRow(s,k,label){
 return div('typerow',span('type '+k,icon(kinds[k],17),label,s&&s.optional?span('opt','Optional'):null),s?whoChips(s.who):null)
}
/* The row of options on a card: tap one to switch. Long lists show four and a "more" chip. */
function chips(s,curr){
 const row=el('div',{class:'chips',role:'group','aria-label':s.label+' options'});
 const chip=(text,on,fn,label)=>{const b=button('chip',label||text,fn,text);b.setAttribute('aria-pressed',String(on));return b};
 if(s.optional)add(row,chip('None',curr===null,()=>select(s,null),'No '+s.label.toLowerCase()));
 const max=s.optional?3:4;let ids=s.opts.slice(0,max);
 if(curr&&!ids.includes(curr))ids[max-1]=curr;
 ids.forEach(id=>add(row,chip(P[id].sn||P[id].n,id===curr,()=>select(s,id),'Choose '+P[id].n)));
 if(s.opts.length>ids.length)add(row,button('chip more-chip','See all '+s.opts.length+' options for '+s.label,()=>swap(s),'+'+(s.opts.length-ids.length)+' more'));
 return row
}
function openPlace(id,s,onBack){
 const p=P[id],body=div('inner',typeRow(s,p.k,s?s.label:titles[p.k]),el('h2',{id:"modalTitle"},p.n),p.tag?span('tag',p.tag):null,el('p',null,p.t),meta(p));
 if(id==='rincon'&&photos.rincon)add(body,el('small',null,"Photo shows Chiapas tacos for illustration."));
 if(p.ih||p.vz)add(body,div("menu",el('h3',null,['dinner','lunch','cafe','bar'].includes(p.k)?'What to order':'Good to know'),eats(p)));
 add(body,details(p));
 if(s&&!(fixed(s)&&s.opts.length<2))add(body,div("modalActions",onBack?button("btn","Back to choices",onBack,"All options"):null,
 chosen(day,s)!==id?button("btn primary","Choose "+p.n,()=>select(s,id),"Choose this"):fixed(s)?null:button("btn",(s.optional?"Remove ":"Skip ")+s.label,()=>select(s,null),s.optional?"Remove":"Skip this stop"),
 !onBack&&s.opts.length>1?button("btn primary","Compare options for "+s.label,()=>swap(s),icon('swap'),"Compare all"):null));
 show(div("banner",picture(id)),body);
}
function swap(s){
 let curr=chosen(day,s);
 const body=div("inner choices",typeRow(s,P[s.opts[0]].k,clock(slotTime(s))),el("h2",{id:"modalTitle"},s.label+" options"));
 s.opts.forEach((id,i)=>{const p=P[id];
 add(body,div("choice"+(id===curr?' current':''),
 button("preview","Details for "+p.n,()=>openPlace(id,s,()=>swap(s)),picture(id),div("",el('strong',null,p.n),!i&&!s.optional&&s.opts.length>1?el('small',{class:'sugg'},'Suggested'):null,el("small",null,p.w),el("small",null,p.c),stopTime(s,id)!==slotTime(s)&&!s.timeLabel&&!P[id].tl?el('small',{class:'timing'},'Starts at '+clock(stopTime(s,id))):null,span("more","Details"))),
 button('choose','Choose '+p.n,()=>select(s,id),id===curr?icon("check",19):"Choose")))});
 if(!fixed(s))add(body,button("btn",s.optional?"Leave this out":"Leave this time free",()=>select(s,null),s.optional?"Leave this out":"Leave this time free"));show(body)
}
function card(id,s){
 const p=P[id],open=()=>openPlace(id,s);
 const media=div("media",button("image","View "+p.n,open,picture(id)),s?span("time",icon("clock",16),timeText(s,id)):null,heart(id));
 const body=div("body",typeRow(s,p.k,s?s.label:titles[p.k]),el("h3",null,button("title",p.n,open,p.n)),p.tag?span('tag',p.tag):null,el("p",null,p.t),meta(p));
 if(s&&(s.opts.length>1||s.optional))add(body,chips(s,id));
 const actions=div("actions",button("more","Details for "+p.n,open,"Details"),s?(s.opts.length>1?button("change","Compare all options for "+s.label,()=>swap(s),icon("swap",16),"Compare all ("+s.opts.length+")"):null):p.m?el("a",{class:"change",href:mapUrl(p.m),target:"_blank",rel:"noopener"},icon("pin",16),"Maps"):null);
 add(body,actions);return el("article",{class:"card"+(s&&s.who==='VZ'?' vz':'')},media,body)
}
/* A slot with nothing in it: an optional one waiting to be added, or one that was skipped. */
function emptyCard(s){
 const k=P[s.opts[0]].k;
 return el('article',{class:'card empty-slot'},div('body',typeRow(s,k,s.label),
  el('h3',null,s.optional?s.label+'?':s.label+' · free time'),
  el('p',null,s.optional?'Nothing is planned here. Tap one to add it.':'You left this free. Tap one to put it back.'),
  div('meta',span('',icon('clock',16),'Around '+clock(slotTime(s)))),chips(s,null),
  div('actions',s.optional?span('change','Skipped by default'):button('more','Restore '+s.label,()=>select(s,s.opts[0]),'Restore'),button('change','Compare all options for '+s.label,()=>swap(s),icon('swap',16),'Compare all ('+s.opts.length+')'))))
}
function notes(){
 const ta=el("textarea",{id:"note",maxlength:1500,rows:5,placeholder:"Add a note for this day…","aria-label":"Day notes",oninput:()=>{setNote(day.id,ta.value);const n=$('#notesBtn');n?.classList.toggle("written",!!ta.value)}});
 ta.value=noteVal(day.id);show(div("inner",span("type",day.long),el("h2",{id:"modalTitle"},"Day notes"),ta,el('small',null,syncState==='shared'?"Notes are shared with editors.":"Your notes are saved in this browser."),div("modalActions",button("btn primary","Done",()=>modal.close(),"Done"))));ta.focus()
}
function renderDay(){
 const i=DAYS.indexOf(day);
 const switcher=div("switch",...['grid','list'].map((v,j)=>{const b=button("","Show as "+v,()=>{compact=!!j;remember('view',v);renderDay()},icon(v,18));b.setAttribute("aria-pressed",String(compact===!!j));return b}));
 const noteBtn=button("btn notes"+(noteVal(day.id)?" written":""),"Day notes",notes,icon("note",17),"Day notes");noteBtn.id="notesBtn";
 const lines=div('lines',day.lines.map(([w,t])=>el('p',{class:'line'},whoChips(w),span('',t))));
 const head=div("head",div("",el("h2",null,day.title),lines),div("tools",noteBtn,day.slots.length?switcher:null));
 const grid=div("cards"+(compact?" compact":""));
 /* A day trip or class can take over later slots (its "covers"); those are not shown. */
 const picks=day.slots.map(s=>({s,id:chosen(day,s)})),covered={};
 picks.forEach(x=>{if(x.id)(P[x.id].covers||[]).forEach(c=>covered[c]=P[x.id])});
 const shown=picks.filter(x=>!covered[x.s.id]);
 shown.forEach(x=>add(grid,x.id?card(x.id,x.s):emptyCard(x.s)));
 if(!day.slots.length)add(grid,div('depart',el('img',{src:"img/beach.jpg",alt:"Tulum beach"}),div("",el('h3',null,"Check out and head home"),el("p",null,"No scheduled stops today."))));
 main.replaceChildren(head,grid);
 const hidden=picks.filter(x=>covered[x.s.id]);
 if(hidden.length){const by=covered[hidden[0].s.id];grid.before(div("hint timing",icon("clock"),span("",hidden.map(x=>x.s.label).join(' and ')+(hidden.length>1?' are':' is')+' part of '+(by.sn||by.n)+' today, so '+(hidden.length>1?'they are':'it is')+' not shown.')))}
 const mine=shown.filter(x=>x.id&&x.s.who!=='VZ').map(x=>({x,t:stopTime(x.s,x.id)}));
 const clash=mine.find((m,j)=>j>0&&mine[j-1].t>=m.t);
 if(clash){const a=mine[mine.indexOf(clash)-1];grid.before(div("hint timing",icon("clock"),span("",a.x.s.label+' ('+clock(a.t)+') runs into '+(P[clash.x.id].sn||P[clash.x.id].n)+' ('+clock(clash.t)+'). Pick an earlier option for one of them, or leave one free.')))}
 if(day.note)add(main,div("hint",icon("note"),span("",day.note)));
 const nav=div("next");if(i)add(nav,el('a',{href:'#'+DAYS[i-1].id},"Previous day"));if(i<6)add(nav,el('a',{href:'#'+DAYS[i+1].id},"Next day · "+DAYS[i+1].dow+" "+DAYS[i+1].date));add(main,nav);
}
function places(){
 const input=el('input',{type:'search',value:term,placeholder:'Search places or dishes','aria-label':'Search places or dishes',oninput:()=>{term=input.value;paintPlaces()}});
 const select=el("select",{"aria-label":"Filter by category",onchange:()=>{filter=select.value;paintPlaces()}},...[["all","All categories"],...T.KINDS].map(([v,t])=>el("option",{value:v,selected:filter===v},t)));
 const saved=button("btn","Saved places",()=>{savedOnly=!savedOnly;paintPlaces()},icon("heart"),"Saved");saved.id='saved';
 main.replaceChildren(div("head",el("h2",null,"Places"),div("filters",div("search",icon('search'),input),select,saved)),div('cards results'));
 paintPlaces()
}
function paintPlaces(){
 const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g,"");
 const ids=Object.keys(P).filter(id=>{const p=P[id];return (!savedOnly||picked("fav__"+id))&&(filter==="all"||filter===p.k)&&norm([p.n,p.t,p.ih,p.vz,p.w,titles[p.k]].join(' ')).includes(norm(term.trim()))});
 $("#saved").setAttribute("aria-pressed",String(savedOnly));
 $(".results").replaceChildren(...ids.map(id=>card(id)));
 if(!ids.length)add($(".results"),div("empty",el('h3',null,savedOnly?'No saved places match':'No matching places'),el('p',null,savedOnly?'Use the heart on a place to save it here.':'Try a different name or category.'),button("btn","Show all places",()=>{filter="all";term="";savedOnly=false;places()},"Show all places")))
}
function guide(){
 const todo=div("checklist"),progress=span("count");
 const tally=()=>progress.textContent=T.TODO.filter(t=>picked("todo__"+t.id)).length+" of "+T.TODO.length+" done";tally();
 T.TODO.forEach(t=>{const k="todo__"+t.id;const cb=el('input',{type:"checkbox",checked:picked(k),onchange:()=>{setPick(k,cb.checked);tally()}});
 add(todo,el('label',null,cb,div("",el("strong",null,t.b),el("p",null,t.p))))});
 const info=div("info",el("h3",null,"Travel tips"));
 T.KNOW.forEach(s=>{const dl=el("dl");s.rows.forEach(([k,v])=>add(dl,el("div",null,el("dt",null,k),el("dd",null,v))));
 add(info,el('details',null,el('summary',null,s.h,icon('down')),dl))});
 main.replaceChildren(div('head',el('h2',null,"Travel guide")),div("guide",div("",div("progress",el('h3',null,"Trip checklist"),progress),todo),info))
}
function renderMain(){if(view==='plan')renderDay();else if(view==="options")places();else guide()}
function applyPicks(){if(!modal.open)renderMain()}
function applyNotes(){const t=$("#note");if(t&&document.activeElement!==t)t.value=noteVal(day.id)}
function route(){
 if(modal.open)modal.close();
 const key=location.hash.slice(1);
 if(Object.hasOwn(DAY,key))day=DAY[key];
 view=['options','know'].includes(key)?key:'plan';
 document.body.dataset.view=view;
 $('#tabs').replaceChildren(...[['plan','calendar','Itinerary'],['options','map','Places'],['know','book','Travel guide']].map(([v,i,t])=>el('a',{href:'#'+(v==='plan'?day.id:v),'aria-current':view===v?'page':null},icon(i,18),t)));
 $("#days").replaceChildren(...DAYS.map(d=>el("a",{href:"#"+d.id,"aria-current":d===day?"date":null,"aria-label":d.long+(d.dive?", VZ dives":"")},el('small',null,d.dow),el('b',null,d.date),d.dive?el('i',{class:'divedot',title:'VZ dives','aria-hidden':'true'}):null)));
 renderMain();window.scrollTo(0,0)
}
function paintFoot(){
 const f=$("#foot"),link=(url,t)=>el("a",{href:url,target:"_blank",rel:"noopener"},t);
 const list=el("ul");
 T.CREDITS.forEach(([t,n,l,path,url])=>add(list,el("li",null,link(url||"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(path.replace(/ /g,"_")),t)," by "+n+" ("+l+", cropped and resized)")));
 for(const [id,[file,url]] of Object.entries(photos))add(list,el("li",null,link(url,id==='coast'?'Tulum coast · Spencer Watson via Sovereign':id==='rincon'?'Chiapas tacos · illustrative':P[id]?P[id].n:id)," · "+new URL(url).hostname.replace(/^www\./,'')));
 const extra=Object.keys(photos).length?" Event photos show the venues or past events.":"";
 f.replaceChildren(span("",syncState==='shared'?'Changes shared with editors.':'Changes are saved in this browser.'),el("p",{class:"legend"},whoChips("IH"),"IH only",whoChips("VZ"),"VZ only",whoChips("both"),"together",el('i',{class:'divedot','aria-hidden':'true'}),"VZ dives that day"),el("details",null,el("summary",null,"Sources & photo credits",icon('down',15)),el("p",null,T.CHECKED+extra),list))
}
$("#dates").append(icon('calendar',19),span("","Dec 27, 2026 – Jan 2, 2027"),span("sep"),span("","7 days"));
window.addEventListener("hashchange",route);route();paintFoot();initShared()
})();
