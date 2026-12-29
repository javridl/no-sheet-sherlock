/* The app: the list of pieces, and the player that goes through one of them bar by bar. */
{
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),calm=matchMedia('(prefers-reduced-motion:reduce)');
const PIECES=[
  {id:'ode-to-joy',title:'Ode to Joy',by:'Beethoven, easy arrangement',bars:16,level:'Easier'},
  {id:'minuet-in-f',title:'Minuet in F, K. 2',by:'Mozart',bars:24,level:'Easier'},
  {id:'melody',title:'Melody, Op. 68 No. 1',by:'Schumann',bars:20,level:'Easier'},
  {id:'minuet-in-g',title:'Minuet in G',by:'Petzold, once given to Bach',bars:32,level:'Easier'},
  {id:'musette-in-d',title:'Musette in D',by:'From Anna Magdalena Bach’s notebook',bars:20,level:'Easier'},
  {id:'minuet-in-g-minor',title:'Minuet in G minor',by:'Petzold, once given to Bach',bars:32,level:'Easier'},
  {id:'minuet-in-g-anh-116',title:'Minuet in G, BWV Anh. 116',by:'From Anna Magdalena Bach’s notebook',bars:40,level:'Easier'},
  {id:'soldiers-march',title:'Soldiers’ March, Op. 68 No. 2',by:'Schumann',bars:32,level:'Easier'},
  {id:'the-blue-danube',title:'The Blue Danube',by:'Johann Strauss II, easy arrangement',bars:34,level:'Easier'},
  {id:'greensleeves',title:'Greensleeves',by:'Traditional',bars:33,level:'Easier'},
  {id:'old-french-song',title:'Old French Song',by:'Tchaikovsky',bars:33,level:'Easier'},
  {id:'morning-prayer',title:'Morning Prayer',by:'Tchaikovsky',bars:24,level:'Easier'},
  {id:'la-candeur',title:'La Candeur, Op. 100 No. 1',by:'Burgmüller',bars:23,level:'Easier'},
  {id:'arabesque-burgmuller',title:'Arabesque, Op. 100 No. 2',by:'Burgmüller',bars:33,level:'Easier'},
  {id:'la-pastorale',title:'La Pastorale, Op. 100 No. 3',by:'Burgmüller',bars:29,level:'Easier'},
  {id:'innocence',title:'Innocence, Op. 100 No. 5',by:'Burgmüller',bars:17,level:'Easier'},
  {id:'march-of-the-wooden-soldiers',title:'March of the Wooden Soldiers',by:'Tchaikovsky',bars:48,level:'Easier'},
  {id:'little-prelude-in-c',title:'Little Prelude in C, BWV 939',by:'J. S. Bach',bars:16,level:'Easier'},
  {id:'the-happy-farmer',title:'The Happy Farmer',by:'Schumann',bars:21,level:'Easier'},
  {id:'prelude-in-a',title:'Prelude in A, Op. 28 No. 7',by:'Chopin',bars:17,level:'Easier'},
  {id:'prelude-in-c-minor-op28',title:'Prelude in C minor, Op. 28 No. 20',by:'Chopin',bars:13,level:'Easier'},
  {id:'gymnopedie-1',title:'Gymnopédie No. 1',by:'Erik Satie',bars:47,level:'Easier'},
  {id:'gymnopedie-2',title:'Gymnopédie No. 2',by:'Erik Satie',bars:65,level:'Easier'},
  {id:'gymnopedie-3',title:'Gymnopédie No. 3',by:'Erik Satie',bars:60,level:'Easier'},
  {id:'of-foreign-lands',title:'Of Foreign Lands and Peoples',by:'Schumann',bars:22,level:'Easier'},
  {id:'prelude-in-c',title:'Prelude in C, BWV 846',by:'J. S. Bach',bars:35,level:'Easier'},
  {id:'fur-elise',title:'Für Elise',by:'Beethoven',bars:106,level:'In between'},
  {id:'prelude-in-e-minor',title:'Prelude in E minor, Op. 28 No. 4',by:'Chopin',bars:26,level:'In between'},
  {id:'prelude-in-b-minor',title:'Prelude in B minor, Op. 28 No. 6',by:'Chopin',bars:26,level:'In between'},
  {id:'the-wild-horseman',title:'The Wild Horseman',by:'Schumann',bars:25,level:'In between'},
  {id:'gnossienne-1',title:'Gnossienne No. 1',by:'Erik Satie',bars:82,level:'In between'},
  {id:'gnossienne-3',title:'Gnossienne No. 3',by:'Erik Satie',bars:54,level:'In between'},
  {id:'ases-death',title:'Åse’s Death',by:'Edvard Grieg',bars:45,level:'In between'},
  {id:'sonatina-in-c',title:'Sonatina in C, Op. 36 No. 1, 1st movement',by:'Clementi',bars:38,level:'In between'},
  {id:'sonatina-op20-1',title:'Sonatina in C, Op. 20 No. 1, 1st movement',by:'Kuhlau',bars:80,level:'In between'},
  {id:'ballade-burgmuller',title:'Ballade, Op. 100 No. 15',by:'Burgmüller',bars:96,level:'In between'},
  {id:'waltz-in-a-flat',title:'Waltz in A flat, Op. 39 No. 15',by:'Brahms',bars:44,level:'In between'},
  {id:'moonlight-sonata',title:'Moonlight Sonata, 1st movement',by:'Beethoven',bars:69,level:'In between'},
  {id:'traumerei',title:'Träumerei',by:'Schumann',bars:25,level:'In between'},
  {id:'moment-musical-3',title:'Moment Musical No. 3',by:'Schubert',bars:78,level:'In between'},
  {id:'invention-1',title:'Invention No. 1 in C',by:'J. S. Bach',bars:22,level:'In between'},
  {id:'invention-4',title:'Invention No. 4 in D minor',by:'J. S. Bach',bars:52,level:'In between'},
  {id:'invention-8',title:'Invention No. 8 in F',by:'J. S. Bach',bars:34,level:'In between'},
  {id:'invention-13',title:'Invention No. 13 in A minor',by:'J. S. Bach',bars:25,level:'In between'},
  {id:'goldberg-aria',title:'Aria from the Goldberg Variations',by:'J. S. Bach',bars:32,level:'In between'},
  {id:'mountain-king',title:'In the Hall of the Mountain King',by:'Edvard Grieg',bars:88,level:'In between'},
  {id:'sonata-in-a-theme',title:'Sonata in A, K. 331, theme',by:'Mozart',bars:18,level:'In between'},
  {id:'sonata-in-c',title:'Sonata in C, K. 545, 1st movement',by:'Mozart',bars:73,level:'In between'},
  {id:'sonata-in-c-2',title:'Sonata in C, K. 545, 2nd movement',by:'Mozart',bars:74,level:'In between'},
  {id:'waltz-in-b-minor',title:'Waltz in B minor, Op. 69 No. 2',by:'Chopin',bars:146,level:'In between'},
  {id:'pathetique-2',title:'Pathétique Sonata, 2nd movement',by:'Beethoven',bars:73,level:'In between'},
  {id:'prelude-in-c-minor-bwv847',title:'Prelude in C minor, BWV 847',by:'J. S. Bach',bars:38,level:'In between'},
  {id:'clair-de-lune',title:'Clair de Lune',by:'Claude Debussy',bars:72,level:'Harder'},
  {id:'arabesque-1',title:'Arabesque No. 1',by:'Claude Debussy',bars:107,level:'Harder'},
  {id:'arabesque-2',title:'Arabesque No. 2',by:'Claude Debussy',bars:110,level:'Harder'},
  {id:'consolation-3',title:'Consolation No. 3',by:'Franz Liszt',bars:61,level:'Harder'},
  {id:'nocturne-op9-2',title:'Nocturne in E flat, Op. 9 No. 2',by:'Chopin',bars:34,level:'Harder'},
  {id:'nocturne-op9-1',title:'Nocturne in B flat minor, Op. 9 No. 1',by:'Chopin',bars:86,level:'Harder'},
  {id:'nocturne-op72-1',title:'Nocturne in E minor, Op. 72 No. 1',by:'Chopin',bars:57,level:'Harder'},
  {id:'nocturne-op27-2',title:'Nocturne in D flat, Op. 27 No. 2',by:'Chopin',bars:77,level:'Harder'},
  {id:'raindrop-prelude',title:'Raindrop Prelude, Op. 28 No. 15',by:'Chopin',bars:89,level:'Harder'},
  {id:'intermezzo-in-a',title:'Intermezzo in A, Op. 118 No. 2',by:'Brahms',bars:117,level:'Harder'},
  {id:'minute-waltz',title:'Minute Waltz, Op. 64 No. 1',by:'Chopin',bars:125,level:'Harder'},
  {id:'grande-valse-brillante',title:'Grande Valse Brillante, Op. 18',by:'Chopin',bars:311,level:'Harder'},
  {id:'rondo-alla-turca',title:'Rondo alla Turca',by:'Mozart',bars:129,level:'Harder'},
  {id:'pathetique-3',title:'Pathétique Sonata, 3rd movement',by:'Beethoven',bars:211,level:'Harder'},
  {id:'tempest-1',title:'Tempest Sonata, 1st movement',by:'Beethoven',bars:229,level:'Harder'},
  {id:'solace',title:'Solace',by:'Scott Joplin',bars:88,level:'Harder'},
  {id:'the-entertainer',title:'The Entertainer',by:'Scott Joplin',bars:92,level:'Harder'},
  {id:'the-easy-winners',title:'The Easy Winners',by:'Scott Joplin',bars:94,level:'Harder'},
  {id:'pineapple-rag',title:'Pineapple Rag',by:'Scott Joplin',bars:89,level:'Harder'},
  {id:'maple-leaf-rag',title:'Maple Leaf Rag',by:'Scott Joplin',bars:85,level:'Harder'},
  {id:'impromptu-in-e-flat',title:'Impromptu in E flat, Op. 90 No. 2',by:'Schubert',bars:284,level:'Harder'},
  {id:'impromptu-in-g-flat',title:'Impromptu in G flat, Op. 90 No. 3',by:'Schubert',bars:86,level:'Harder'},
  {id:'impromptu-in-a-flat',title:'Impromptu in A flat, Op. 90 No. 4',by:'Schubert',bars:277,level:'Harder'},
  {id:'wedding-day-at-troldhaugen',title:'Wedding Day at Troldhaugen',by:'Edvard Grieg',bars:179,level:'Harder'},
  {id:'prelude-in-c-sharp-minor',title:'Prelude in C sharp minor',by:'Rachmaninoff',bars:62,level:'Harder'},
  {id:'aeolian-harp',title:'Aeolian Harp Étude, Op. 25 No. 1',by:'Chopin',bars:50,level:'Harder'},
  {id:'fantaisie-impromptu',title:'Fantaisie-Impromptu',by:'Chopin',bars:138,level:'Harder'},
  {id:'revolutionary-etude',title:'Revolutionary Étude, Op. 10 No. 12',by:'Chopin',bars:84,level:'Harder'},
];
try{for(const k of['options','learnt','place','scores']){const v=localStorage.getItem('halftone-'+k);if(v!==null){localStorage.getItem('sherlock-'+k)??localStorage.setItem('sherlock-'+k,v);localStorage.removeItem('halftone-'+k)}}}catch{} // what was kept under the app's first name
const kept=(k,d)=>{try{return JSON.parse(localStorage.getItem('sherlock-'+k))??d}catch{return d}},keep=(k,v)=>{try{localStorage.setItem('sherlock-'+k,JSON.stringify(v));return true}catch{return false}};
const opt={hand:'both',span:'1',speed:70,names:/^(it|fr|es|pt)/.test(navigator.language)?'sol':'abc',...kept('options',{})},done=kept('learnt',{}),spot=kept('place',{}),levels=kept('levels',{});let mine=kept('scores',[]);
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{} // heard even when the phone is on silent
const ctx=new(window.AudioContext||window.webkitAudioContext)(),piano=Piano(ctx),wake=()=>{if(ctx.state!=='running')ctx.resume().catch(()=>{})};
for(const e of['pointerdown','touchend','click','keydown'])addEventListener(e,wake,true);

/* ---------- the piece being learnt ---------- */
const board=Board($('stage'));
let piece=null,S=null,bar=0,steps=[],at=0,got=new Set,run=null,shown=0,raf=0,cache={};
const held=new Map,wrong=new Map,last=()=>S.bars.length-1,all=()=>opt.span==='all',hand=()=>opt.hand==='both'?null:+opt.hand,mineToPlay=n=>opt.hand==='both'||n.h===+opt.hand;
const span=()=>{const a=all()?0:bar,b=all()?last():Math.min(last(),bar+ +opt.span-1);return{a,b,from:S.bars[a].at,to:S.bars[b].at+S.bars[b].len}};
/* how much is seen above the keys: by the longest bar of the piece, so it stays the same from bar to bar */
const seen=()=>clamp(S.long*(all()?2:+opt.span)*1.15,3.6,8.5);
const barAt=t=>{let i=0;while(i<last()&&S.bars[i+1].at<=t+.01)i++;return i},name=(p,n)=>Score.name(p,opt.names==='sol'?'sol':'abc',S.sig,n?.s);
// seconds from the start of the piece, at full speed, and back
const secs=b=>{let s=0;for(let i=0;i<S.tempo.length;i++){const[t,q]=S.tempo[i],e=Math.min(b,S.tempo[i+1]?.[0]??1/0);if(e>t)s+=(e-t)*60/q}return s};
const beat=s=>{for(let i=0;i<S.tempo.length;i++){const[t,q]=S.tempo[i],d=((S.tempo[i+1]?.[0]??1/0)-t)*60/q;if(s<=d)return t+s*q/60;s-=d}};
/* The keyboard is cut to the notes of four bars at a time (1-4, 5-8 and so on), whichever hand is chosen,
   and moves only on going from one group of four to the next */
function view(){
  const s=span(),a=all()?bar:s.a,b=all()?bar:s.b,A=S.bars[a-a%4].at,e=S.bars[Math.min(last(),b-b%4+3)],B=e.at+e.len;
  let lo=1/0,hi=-1/0;for(const n of S.notes){if(n.t>=B-.02)break;if(n.t+n.d>A+.02){lo=Math.min(lo,n.p);hi=Math.max(hi,n.p)}}
  if(hi<lo)lo=hi=60;board.fit(lo,hi)
}
function build(){ // the moments of the chosen bars: notes that start together are one step
  const w=span();steps=[];for(const n of S.notes){if(n.t<w.from-.02||n.t>=w.to-.02||!mineToPlay(n))continue;const s=steps.at(-1);if(s&&n.t-s.t<.045)s.n.push(n);else steps.push({t:n.t,n:[n]})}
  at=all()?Math.max(0,steps.findIndex(s=>s.t>=S.bars[bar].at-.02)):0;got.clear();
  view()
}
function setBar(b,sound){stop();bar=clamp(b,0,last());spot[piece.id]=bar;keep('place',spot);build();shown=steps[at]?.t??S.bars[bar].at;tell();if(sound)sing()}
const now=()=>steps[at]?.t??S.bars[bar].at;
function sing(){const s=steps[at];if(!s)return;piano.hush();for(const n of s.n)piano.play(n.p,0,clamp(n.d*60/S.tempo[0][1],.4,3),n.h?.7:.85)}
function step(d){
  stop();at+=d;got.clear();
  if(at<0||at>=steps.length){if(all()||!steps.length){at=clamp(at,0,Math.max(0,steps.length-1));if(!steps.length)return setBar(bar+d,true)}else at=d>0?0:steps.length-1}
  if(all()&&steps[at]){const b=barAt(steps[at].t);if(b!==bar){bar=b;spot[piece.id]=b;keep('place',spot);const keepAt=at;build();at=keepAt}}
  tell();
}
function tell(){
  const w=span(),b=S.bars[bar],e=S.bars[w.b],s=steps[at];$('barNo').textContent=all()||w.a===w.b?'Bar '+b.no:`Bars ${b.no}–${e.no}`;
  $('where').textContent=`of ${S.bars.at(-1).no}${b.label?', '+b.label:''}`;$('learnt').setAttribute('aria-pressed',!!done[piece.id]?.includes(bar));
  const line=$('keysNow');line.textContent='';line.setAttribute('aria-live',run?'off':'polite');
  if(!s)line.textContent='Rest: nothing to play here.';else for(const h of[1,0]){const n=s.n.filter(n=>n.h===h);if(!n.length)continue;const p=document.createElement('span'),i=document.createElement('i');i.style.background=board.colours[h];p.append(i,(h?'Left ':'Right ')+n.map(n=>name(n.p,n)+(n.f?` (${n.f})`:'')).join(' '));line.append(p)}
  $('barPick').value=bar;$('barPick').setAttribute('aria-valuetext','Bar '+b.no);$('bPrev').disabled=!bar;$('bNext').disabled=bar===last();strip();draw()
}
/* what is lit at a beat */
function lights(t){const press=new Map,hold=new Map,names=new Map;const s=run?steps.findLast(s=>s.t<=t+.02):steps[at];
  if(s)for(const n of s.n){names.set(n.p,n);if(!run||n.t+n.d>t+.03)if(!got.has(n.p))press.set(n.p,n.h);else hold.set(n.p,n.h)}
  const base=s?s.t:t;for(const n of S.notes){if(n.t>=base-.045)break;if(mineToPlay(n)&&n.t+n.d>t+.06&&!press.has(n.p)){hold.set(n.p,n.h);names.set(n.p,n)}}return{press,hold,names}}
const draw=()=>{raf||=requestAnimationFrame(frame)};
function frame(){
  raf=0;if(!S||$('play').hidden)return;let more=false,t;
  if(run){t=clock();if(!run)t=now();else more=true}else{const to=now();shown=calm.matches||Math.abs(to-shown)>4||Math.abs(to-shown)<.01?to:shown+(to-shown)*.35;t=shown;more=t!==to}
  for(const[p,a]of wrong)if(performance.now()-a>450)wrong.delete(p);else more=true;
  const w=span(),l=lights(run?t:now());board.draw({score:S,now:t,from:w.from,to:w.to,seen:seen(),hand:hand(),press:l.press,hold:l.hold,held,wrong,near:Math.max(0,barAt(t)-1),names:opt.names==='off'?null:(p,n)=>name(p,n||l.names.get(p))});
  if(more)draw()
}

/* ---------- listening ---------- */
const rate=()=>opt.speed/100;
function listen(){
  if(run)return stop();wake();piano.hush();got.clear();const w=span(),from=at||all()?now():w.from;
  run={w,base:secs(w.from),len:secs(w.to)-secs(w.from),t0:ctx.currentTime+.15,s0:secs(from)-secs(w.from),turn:0,i:0,list:S.notes.filter(n=>n.t>=w.from-.02&&n.t<w.to-.02&&mineToPlay(n))};
  while(run.i<run.list.length&&run.list[run.i].t<from-.02)run.i++;run.timer=setInterval(ahead,40);ahead();$('pp').firstElementChild.textContent='Stop';tell()
}
function ahead(){ // plans the notes of the next instants
  const r=run;for(let guard=0;r&&guard<400;guard++){if(r.i>=r.list.length){if(all()||!r.list.length)return;r.i=0;r.turn++}
    const n=r.list[r.i],t=r.t0+(secs(n.t)-r.base-r.s0+r.turn*r.len)/rate();if(t>ctx.currentTime+.3)return;piano.play(n.p,Math.max(t,ctx.currentTime),Math.max(.12,(secs(n.t+n.d)-secs(n.t))/rate()),n.h?.7:.85);r.i++}
}
function clock(){ // the beat being heard: wireless headphones play late, so the lights wait for them
  const r=run,late=Math.min(.5,ctx.outputLatency||0);let s=Math.max(r.s0,(ctx.currentTime-late-r.t0)*rate()+r.s0);
  if(all()&&s>=r.len){at=Math.max(0,steps.length-1);stop();return now()}
  const t=beat(r.base+(r.len?s%r.len:0)),i=Math.max(0,steps.findLastIndex(x=>x.t<=t+.02));if(i!==at){at=i;if(all()){const b=barAt(steps[i].t);if(b!==bar){bar=b;view()}}tell()}return t
}
function stop(){if(!run)return;clearInterval(run.timer);run=null;piano.hush();shown=now();$('pp').firstElementChild.textContent='Listen';tell()}

/* ---------- playing on the screen: the lit keys wait for you ---------- */
const fingers=new Map;
$('stage').addEventListener('pointerdown',e=>{
  if(e.button>0||!S)return;e.preventDefault();const p=board.touch(e.clientX,e.clientY,new Set(run||!steps[at]?[]:steps[at].n.map(n=>n.p).filter(p=>!got.has(p))));if(p===null){step(1);return sing()}
  fingers.set(e.pointerId,{p,v:piano.play(p)});held.set(p,1);try{$('stage').setPointerCapture(e.pointerId)}catch{}
  if(!run&&steps[at]){if(steps[at].n.some(n=>n.p===p)){got.add(p);if(steps[at].n.every(n=>got.has(n.p)))step(1)}else wrong.set(p,performance.now())}draw()
});
const lift=e=>{const f=fingers.get(e.pointerId);if(!f)return;fingers.delete(e.pointerId);f.v?.stop();if(![...fingers.values()].some(x=>x.p===f.p))held.delete(f.p);draw()};
for(const e of['pointerup','pointercancel'])$('stage').addEventListener(e,lift);$('stage').addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- controls ---------- */
$('pp').onclick=listen;$('bPrev').onclick=()=>setBar(bar-1,true);$('bNext').onclick=()=>setBar(bar+1,true);$('nPrev').onclick=()=>{step(-1);sing()};$('nNext').onclick=()=>{step(1);sing()};
$('barPick').oninput=e=>setBar(+e.target.value);
$('learnt').onclick=()=>{const d=done[piece.id]??=[],i=d.indexOf(bar);i<0?d.push(bar):d.splice(i,1);keep('learnt',done);tell()};
function options(){for(const g of document.querySelectorAll('[data-opt]'))for(const b of g.children)b.setAttribute('aria-pressed',opt[g.dataset.opt]===b.dataset.v);$('speed').value=opt.speed;$('speed').style.setProperty('--p',opt.speed-25+'%');$('speedT').textContent=`Speed ${opt.speed}%`;keep('options',opt)}
for(const g of document.querySelectorAll('[data-opt]'))g.onclick=e=>{const v=e.target.dataset.v;if(!v)return;stop();opt[g.dataset.opt]=v;options();if(S)setBar(bar)};
$('speed').oninput=e=>{const on=run;stop();opt.speed=+e.target.value;options();if(on)listen()};
addEventListener('keydown',e=>{if(!S||$('play').hidden||e.ctrlKey||e.metaKey||e.altKey||e.target.type==='range')return;const f={ArrowRight:()=>e.shiftKey?setBar(bar+1,true):(step(1),sing()),ArrowLeft:()=>e.shiftKey?setBar(bar-1,true):(step(-1),sing()),' ':()=>e.target.tagName!=='BUTTON'&&listen()}[e.key];if(f){if(e.key!==' '||e.target.tagName!=='BUTTON')e.preventDefault();f()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
/* all the bars in a row: black when learnt, framed when chosen */
function strip(){
  const c=$('strip').firstElementChild,D=Math.min(3,devicePixelRatio||1),W=c.width=Math.round(c.clientWidth*D),H=c.height=Math.round(c.clientHeight*D),g=c.getContext('2d'),n=S.bars.length,w=W/n,s=span(),d=new Set(done[piece.id]||[]),gap=w>5*D?Math.round(2*D):0,a=all()?bar:s.a,b=all()?bar:s.b;
  for(let i=0;i<n;i++){const x=Math.round(i*w),X=Math.round((i+1)*w)-gap;g.fillStyle=d.has(i)?'#121212':'#cfcfcb';g.fillRect(x,H*.3,Math.max(1,X-x),H*.4)}
  const x=Math.round(a*w),X=Math.max(x+6*D,Math.round((b+1)*w)-gap);g.fillStyle='#121212';for(const y of[0,H-3*D])g.fillRect(x,y,X-x,3*D)
}
new ResizeObserver(()=>{if(S&&!$('play').hidden){board.forget();const k=at;build();at=k;tell()}}).observe($('stage'));

/* ---------- the list, and opening a score ---------- */
const say=t=>{$('note').textContent=t};
function list(){
  let L=$('list');const top=L;L.textContent='';const row=(title,sub,go)=>{const r=document.createElement('div'),b=document.createElement('button'),t=document.createElement('span'),s=document.createElement('small');r.className='row';b.className='big';s.textContent=sub;t.append(title,s);b.append(t);b.onclick=go;r.append(b);L.append(r);return r};
  row('Open your score','MusicXML, MXL or MIDI',()=>$('file').click()).firstElementChild.id='open';
  let level='';for(const p of[...mine.map(p=>({...p,bars:p.score.bars.length,own:true})),...PIECES]){
    if(p.level&&p.level!==level){ // each level is a drop-down, and stays as it was left
      const d=document.createElement('details'),m=document.createElement('summary'),h=document.createElement('h2'),c=document.createElement('small'),l=level=p.level;
      h.textContent=l;c.textContent=PIECES.filter(q=>q.level===l).length+' pieces';m.append(h,c);L=document.createElement('div');L.className='level';d.append(m,L);d.open=!!levels[l];d.ontoggle=()=>{if(d.isConnected){levels[l]=d.open;keep('levels',levels)}};top.append(d)}
    const k=done[p.id]?.length||0,r=row(p.title,[p.by,k?`${k} of ${p.bars} bars learnt`:p.bars+' bars'].filter(Boolean).join(', '),()=>{location.hash=p.id});r.dataset.id=p.id;
    if(p.own){const x=document.createElement('button');x.className='drop';x.textContent='Remove';x.onclick=()=>{if(x.textContent==='Remove'){x.textContent='Sure?';setTimeout(()=>{x.textContent='Remove'},3000)}else{mine=mine.filter(m=>m.id!==p.id);keep('scores',mine);list()}};r.append(x)}}
}
async function add(file){
  if(!file)return;say('Reading the score…');
  try{const s=await Score.read(await file.arrayBuffer(),file.name);let h=5381;for(const c of s.title+s.notes.length+s.notes.slice(0,40).map(n=>n.p))h=h*33+c.charCodeAt(0)>>>0;const p={id:'my-'+h.toString(36),title:s.title,by:s.by,score:s};mine=[p,...mine.filter(m=>m.id!==p.id)];say(keep('scores',mine)?'':'There is no room to keep this score: it stays until you close the page.');list();location.hash=p.id}
  catch(e){if(!e.plain)console.error(e);say(e.plain?e.message:'This file couldn’t be read.')}
}
$('file').onchange=e=>{add(e.target.files[0]);e.target.value=''};
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();stop();if(e.dataTransfer.files[0]){location.hash='';add(e.dataTransfer.files[0])}});
const built=async p=>cache[p.id]??={...await Score.read(await(await fetch('pieces/'+(p.file||p.id+'.mid'))).arrayBuffer(),p.file||p.id),title:p.title,by:p.by};
async function route(){
  const id=location.hash.slice(1),p=mine.find(m=>m.id===id)||PIECES.find(m=>m.id===id);stop();
  if(p)try{const s=p.score||await built(p);if(location.hash.slice(1)!==id)return;S=s;piece=p;s.long=Math.max(...s.bars.map(b=>b.len));$('title').textContent=p.title;$('home').hidden=true;$('play').hidden=false;$('barPick').max=S.bars.length-1;board.forget();setBar(spot[id]||0);piano.need(S.notes.map(n=>n.p)).catch(e=>{console.error(e);$('title').textContent='Some sounds didn’t load. Reload the page.'});return}catch(e){console.error(e);say('This piece didn’t load. Check the connection and try again.')}
  S=null;$('play').hidden=true;$('home').hidden=false;list();demo();
  if(piece)[...$('list').querySelectorAll('.row')].find(r=>r.dataset.id===piece.id)?.scrollIntoView({block:'center'})
}
$('back').onclick=()=>{location.hash=''};addEventListener('hashchange',route);

/* the picture on the first page: the Gymnopédie, played without sound */
const small=Board($('show'));let demoOn=0;
async function demo(){
  if(demoOn)return;demoOn=1;let s;try{s=await built(PIECES.find(p=>p.id==='gymnopedie-1'))}catch{demoOn=0;return}const from=12,to=27,zero=performance.now(),lim=s.notes.filter(n=>n.t>=from&&n.t<to).map(n=>n.p);
  const tick=()=>{if($('home').hidden||!$('show').isConnected){demoOn=0;return}const t=calm.matches?13:from+(performance.now()-zero)/1000*1.05%(to-from),press=new Map,hold=new Map;for(const n of s.notes)if(n.t<=t&&n.t+n.d>t+.05)(t-n.t<.9?press:hold).set(n.p,n.h);
    small.fit(Math.min(...lim),Math.max(...lim));small.draw({score:s,now:t,from,to:to+20,seen:8.5,hand:null,press,hold,held:new Map,wrong:new Map,near:4,names:null});setTimeout(()=>requestAnimationFrame(tick),calm.matches?1000:33)};tick()
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(e=>console.warn(e));
options();document.fonts.ready.then(()=>S&&draw());route();
}
