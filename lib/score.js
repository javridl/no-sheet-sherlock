/* Reads a score from a MIDI, MusicXML or MXL file and splits it into bars.
   The result: {title, by, sig, tempo:[[beat,bpm]], bars:[{at,len,no,label}], notes:[{t,d,p,h,s,f}]}
   t, d and at are in quarter-note beats; p: MIDI number (60 is middle C); h: 0 right hand, 1 left hand;
   s: the note as written, such as "Db" (MusicXML only); f: the finger (MusicXML only); sig: sharps (+) or flats (-) of the key. */
globalThis.Score=(()=>{
const bad=m=>Object.assign(Error(m),{plain:true}); // a message for the person, not for the console

/* ---------- MIDI ---------- */
function midi(bytes){
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),str=(a,n)=>String.fromCharCode(...bytes.subarray(a,a+n));let o=0;
  if(str(0,4)==='RIFF')for(o=12;o<bytes.length-8&&str(o,4)!=='MThd';o++); // some files are wrapped
  if(str(o,4)!=='MThd')throw bad('This MIDI file is damaged.');
  const count=v.getUint16(o+10),div=v.getUint16(o+12);if(div&0x8000)throw bad('This MIDI file counts time in video frames, not in beats, so it has no bars.');
  o+=8+v.getUint32(o+4);
  const parts=[],tempo=[],meter=[],labels=[];let sig=0,title='';
  for(let k=0;k<count&&o+8<=bytes.length;k++){
    const end=Math.min(bytes.length,o+8+v.getUint32(o+4)),isTrack=str(o,4)==='MTrk';let i=o+8,at=0,run=0,name='';o=end;if(!isTrack)continue;
    const vlq=()=>{let n=0,b;do{b=bytes[i++];n=n<<7|b&127}while(b&128&&i<end);return n},open={},byCh={};
    const off=(ch,p)=>{const a=open[ch*128+p]?.shift();if(a)a.d=at/div-a.t};
    while(i<end){
      at+=vlq();let s=bytes[i];if(s&128)i++;else s=run;
      if(s===0xff){const type=bytes[i++],n=vlq(),a=i;i+=n;const text=()=>{const b=bytes.subarray(a,a+n);try{return new TextDecoder('utf-8',{fatal:true}).decode(b).trim()}catch{return new TextDecoder('windows-1252').decode(b).trim()}};
        if(type===0x51)tempo.push([at/div,6e7/(bytes[a]<<16|bytes[a+1]<<8|bytes[a+2])]);
        else if(type===0x58)meter.push([at/div,bytes[a]*4/2**bytes[a+1]]);
        else if(type===0x59&&at===0)sig=v.getInt8(a);
        else if(type===3){name=text();if(k===0)title=name}
        else if(type===6)labels.push([at/div,text()]);
        else if(type===0x2f)break;
      }else if(s===0xf0||s===0xf7)i+=vlq();
      else{run=s;const op=s>>4,ch=s&15,a=bytes[i++],b=op===12||op===13?0:bytes[i++];
        if(op===9&&b&&ch!==9){off(ch,a);const n={t:at/div,d:0,p:a};(open[ch*128+a]??=[]).push(n);(byCh[ch]??=[]).push(n)}
        else if(op===8||op===9)off(ch,a)}
    }
    for(const q of Object.values(open))for(const n of q)n.d=Math.max(.25,at/div-n.t);
    for(const notes of Object.values(byCh))parts.push({name,notes})
  }
  if(!parts.length)throw bad('There are no notes in this file.');
  hands(parts);
  const notes=parts.flatMap(p=>p.notes),last=Math.max(...notes.map(n=>n.t+n.d)),bars=[];
  if(!meter.length||meter[0][0]>0)meter.unshift([0,4]);
  meter.sort((a,b)=>a[0]-b[0]);
  for(let i=0,at=0;at<last-.02&&bars.length<5000;){while(i+1<meter.length&&meter[i+1][0]<=at+.001)i++;const next=meter[i+1]?.[0]??1/0,len=Math.min(meter[i][1],next-at);bars.push({at,len});at+=len}
  return{title:count>1||parts.length===1&&title?title:'',sig,tempo,bars,labels,notes}
}
/* Which hand plays what. Two or more parts: the highest is the right hand, the lowest the left, the others go with the nearest.
   One part only: cut each chord at its widest gap near middle C. */
function hands(parts){
  const mean=p=>p.notes.reduce((a,n)=>a+n.p,0)/p.notes.length,by=[...parts].sort((a,b)=>mean(b)-mean(a));
  const named=p=>/\b(right|rh|r\.h|upper|treble|destra|m\.?d)\b/i.test(p.name)?0:/\b(left|lh|l\.h|lower|bass|sinistra|m\.?s)\b/i.test(p.name)?1:-1;
  if(parts.length>1){
    const hi=mean(by[0]),lo=mean(by.at(-1)),said=parts.map(named),trust=said.includes(0)&&said.includes(1);
    parts.forEach((p,i)=>{const h=trust&&said[i]>=0?said[i]:mean(p)-lo>hi-mean(p)?0:1;for(const n of p.notes)n.h=h});return;
  }
  const all=parts[0].notes.sort((a,b)=>a.t-b.t||a.p-b.p);
  for(let i=0;i<all.length;){let j=i;while(j<all.length&&all[j].t-all[i].t<.03)j++;const g=all.slice(i,j).sort((a,b)=>a.p-b.p);let cut=60;
    if(g.length>1){let best=0;for(let k=1;k<g.length;k++){const gap=g[k].p-g[k-1].p,mid=(g[k].p+g[k-1].p)/2,score=gap-Math.abs(mid-60)*.5;if(gap>4&&score>best){best=score;cut=mid}}}
    for(const n of g)n.h=n.p>=cut?0:1;i=j}
}

/* ---------- MusicXML ---------- */
function xml(text){
  const doc=new DOMParser().parseFromString(text.replace(/<!DOCTYPE[^>[]*(\[[^\]]*\])?[^>]*>/,''),'text/xml');
  if(doc.querySelector('parsererror'))throw bad('This MusicXML file is damaged.');
  const root=doc.documentElement;if(root.tagName==='score-timewise')throw bad('This MusicXML file is written time by time. Export it again as “partwise”, the usual kind.');
  if(root.tagName!=='score-partwise')throw bad('This file is XML, but not a music score.');
  const kid=(e,...path)=>{for(const n of path){e=e&&[...e.children].find(c=>c.tagName===n)}return e},txt=(e,...path)=>kid(e,...path)?.textContent.trim(),num=(e,...path)=>{const t=txt(e,...path);return t===undefined||t===''?undefined:+t};
  const all=[...root.children].filter(e=>e.tagName==='part'),staves=p=>Math.max(1,...[...p.querySelectorAll('attributes > staves')].map(e=>+e.textContent||1));
  // a piano part has two staves; otherwise take the first two parts, one for each hand
  const piano=all.find(p=>staves(p)>1),use=piano?[piano]:all.slice(0,2);if(!use.length)throw bad('There are no notes in this file.');
  const STEP={C:0,D:2,E:4,F:5,G:7,A:9,B:11},bars=[],tempo=[],labels=[],notes=[];let sig=0,graces=0;
  use.forEach((part,pi)=>{
    let div=1,beats=4,at=0;const tied={};
    [...part.children].filter(e=>e.tagName==='measure').forEach((m,mi)=>{
      if(pi)at=bars[mi]?.at??at;let pos=0,far=0,start=0;
      for(const e of m.children){
        if(e.tagName==='attributes'){div=num(e,'divisions')||div;const b=txt(e,'time','beats'),u=num(e,'time','beat-type');if(b&&u)beats=b.split('+').reduce((a,x)=>a+ +x,0)*4/u;if(!pi&&!bars.length&&num(e,'key','fifths')!==undefined)sig=num(e,'key','fifths')}
        else if(e.tagName==='backup')pos-=(num(e,'duration')||0)/div;
        else if(e.tagName==='forward'){pos+=(num(e,'duration')||0)/div;far=Math.max(far,pos)}
        else if(e.tagName==='direction'||e.tagName==='sound'){
          const s=e.tagName==='sound'?e:kid(e,'sound'),q=s?.getAttribute('tempo'),r=e.querySelector?.('rehearsal'),w=e.querySelector?.('metronome');
          if(!pi){if(+q)tempo.push([at+pos,+q]);else if(w){const u={whole:4,half:2,quarter:1,eighth:.5,'16th':.25}[txt(w,'beat-unit')],n=parseFloat(txt(w,'per-minute'));if(u&&n)tempo.push([at+pos,n*u*(kid(w,'beat-unit-dot')?1.5:1)])}
            if(r)labels.push([at,r.textContent.trim()])}
        }else if(e.tagName==='barline'&&!pi){const g=kid(e,'ending');if(g?.getAttribute('type')==='start'){const n=parseInt(g.getAttribute('number'))||0;labels.push([at,n?n+(['','st','nd','rd'][n]||'th')+' ending':'Ending'])}}
        else if(e.tagName==='note'){
          if(kid(e,'grace')){graces++;continue}
          const d=(num(e,'duration')||0)/div,chord=!!kid(e,'chord');if(!chord){start=pos;pos+=d;far=Math.max(far,pos)}
          const w=kid(e,'pitch');if(!w||kid(e,'cue'))continue;
          const alter=num(w,'alter')||0,p=12*(num(w,'octave')+1)+STEP[txt(w,'step')]+Math.round(alter),h=piano?(num(e,'staff')||1)>1?1:0:pi,ties=[...e.children].filter(c=>c.tagName==='tie').map(c=>c.getAttribute('type')),key=h*128+p;
          let n=ties.includes('stop')&&tied[key];
          if(n&&Math.abs(n.t+n.d-(at+start))<.03)n.d=at+start+d-n.t; // a tied note is held, not played again
          else{n={t:at+start,d,p,h,s:txt(w,'step')+(alter>0?'#'.repeat(alter):'b'.repeat(-alter))};const f=[...e.querySelectorAll('technical > fingering')].map(x=>x.textContent.trim()).find(x=>/^[1-5]$/.test(x));if(f)n.f=+f;notes.push(n)}
          if(ties.includes('start'))tied[key]=n;else if(tied[key]===n)delete tied[key];
        }
      }
      if(!pi){const len=far>.01?(Math.abs(far-beats)<.03||far>beats?far:m.getAttribute('implicit')==='yes'||mi===0||far<beats?far:beats):beats,no=m.getAttribute('number');bars.push({at,len,no});at+=len}
    });
  });
  if(!notes.length)throw bad('There are no notes in this file.');
  return{title:txt(root,'work','work-title')||txt(root,'movement-title')||'',by:[...root.querySelectorAll('identification > creator')].find(c=>c.getAttribute('type')==='composer')?.textContent.trim().split('\n')[0]||'',sig,tempo,bars,labels,notes,graces}
}

/* ---------- MXL: a zip with a MusicXML inside ---------- */
async function unzip(bytes){
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),td=new TextDecoder(),files={};let e=bytes.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw bad('This MXL file is damaged.');
  for(let i=v.getUint32(e+16,true),n=v.getUint16(e+10,true);n--;){const m=v.getUint16(i+10,true),size=v.getUint32(i+20,true),l=v.getUint16(i+28,true),at=v.getUint32(i+42,true);files[td.decode(bytes.subarray(i+46,i+46+l))]={m,size,at};i+=46+l+v.getUint16(i+30,true)+v.getUint16(i+32,true)}
  const get=async f=>{const a=f.at+30+v.getUint16(f.at+26,true)+v.getUint16(f.at+28,true),d=bytes.subarray(a,a+f.size);return f.m?new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()):d};
  return{files,get}
}
async function mxl(bytes){
  const {files,get}=await unzip(bytes);if(Object.keys(files).some(n=>/\.mscx$/.test(n)))throw bad('This is a MuseScore file. Open it in MuseScore and choose File, Export, MusicXML.');
  let name;if(files['META-INF/container.xml'])name=new DOMParser().parseFromString(decode(await get(files['META-INF/container.xml'])),'text/xml').querySelector('rootfile')?.getAttribute('full-path');
  name=files[name]?name:Object.keys(files).find(n=>/\.(musicxml|xml)$/i.test(n)&&!n.startsWith('META-INF'));if(!name)throw bad('There is no music score in this file.');
  return xml(decode(await get(files[name])))
}
const decode=b=>new TextDecoder(b[0]===0xff&&b[1]===0xfe?'utf-16le':b[0]===0xfe&&b[1]===0xff?'utf-16be':'utf-8').decode(b);

/* ---------- any file ---------- */
const read=(buffer,filename)=>parse(buffer,filename).catch(e=>{if(e.plain)throw e;console.error(e);throw bad('This file is damaged, or of a kind that can’t be read here.')});
async function parse(buffer,filename=''){
  const b=new Uint8Array(buffer),head=String.fromCharCode(...b.subarray(0,5));let s;
  if(!b.length)throw bad('This file is empty.');
  if(head.startsWith('%PDF')||/^(\xff\xd8|\x89PNG)/.test(head)||/\.(pdf|jpe?g|png|heic)$/i.test(filename))throw bad('A PDF or a photo is a picture of the notes, and can’t be read here. Open the MusicXML or MIDI version of the score.');
  if(head.startsWith('MThd')||head.startsWith('RIFF'))s=midi(b);
  else if(head.startsWith('PK'))s=await mxl(b);
  else{const t=decode(b.subarray(0,4000));if(!/<\?xml|<score/.test(t))throw bad('This file isn’t a score. Open a MusicXML, MXL or MIDI file.');s=xml(decode(b))}
  // tidy up: whole numbers where rounding left crumbs, notes in order, bars with their number and label
  const r=x=>Math.round(x*1e4)/1e4;
  s.notes=s.notes.filter(n=>n.p>=21&&n.p<=108&&n.d>0).map(n=>({...n,t:r(n.t),d:r(n.d)})).sort((a,b)=>a.t-b.t||a.h-b.h||a.p-b.p);
  const seen=new Map;s.notes=s.notes.filter(n=>{const k=n.t+'/'+n.p,o=seen.get(k);if(o){o.d=Math.max(o.d,n.d);return false}seen.set(k,n);return true}); // two voices on one key: one press
  if(!s.notes.length)throw bad('There are no piano notes in this file.');
  while(s.bars.length>1&&s.bars.at(-1).at>=Math.max(...s.notes.map(n=>n.t+n.d))-.01&&!s.notes.some(n=>n.t>=s.bars.at(-1).at))s.bars.pop(); // empty bars at the end
  const pickup=s.bars.length>1&&s.bars[0].len<s.bars[1].len-.01;
  s.bars=s.bars.map((b,i)=>({at:r(b.at),len:r(b.len),no:/^\d+$/.test(b.no)&&+b.no>0?+b.no:pickup?i:i+1}));
  for(const [at,text]of s.labels??[]){const bar=s.bars.findLast(b=>b.at<=at+.01);if(bar&&text)bar.label??=text.slice(0,24)}
  delete s.labels;s.tempo=(s.tempo.length?s.tempo:[[0,90]]).sort((a,b)=>a[0]-b[0]).map(([a,b])=>[r(a),r(Math.min(300,Math.max(20,b)))]);if(s.tempo[0][0]>0)s.tempo[0][0]=0;
  s.title=(s.title||filename.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ')||'Untitled').slice(0,80);s.by??='';return s
}

/* ---------- names ---------- */
const SHARP=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],FLAT=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'],SOL={C:'Do',D:'Re',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
/* The written name when the score has it, otherwise the one that suits the key. how: 'abc' or 'sol' */
function name(p,how='abc',sig=0,written){const n=written||(sig<0?FLAT:SHARP)[p%12];return(how==='sol'?SOL[n[0]]:n[0])+n.slice(1)}
return{read,name}
})();
