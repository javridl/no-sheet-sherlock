/* The drawing: the keyboard, and above it the notes that come down to the keys. Black ink on paper made of dots;
   the only colour is on what you have to play: orange for the right hand, blue for the left. */
globalThis.Board=cv=>{
const INK='#121212',PAPER='#fdfdfc',HUE=['#e8541a','#1d5fd8'],g=cv.getContext('2d'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const BLACK=new Set([1,3,6,8,10]),isB=p=>BLACK.has(p%12),SHIFT={1:-.1,3:.1,6:-.13,8:0,10:.13},LO=21,HI=108;
const whites=(a,b)=>{let n=0;for(let p=a;p<=b;p++)n+=!isB(p);return n},down=p=>isB(p)?p-1:p,up=p=>isB(p)?p+1:p;
let W=0,H=0,D=1,lo=48,hi=71,kw=1,x0=0,rollH=0,keyH=0,mapH=0,keys={},range='';
/* halftone: dots of one colour on a see-through ground, darker as d goes from 0 to 1 */
const M4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],tiles={};
function dots(colour,d,y=0){
  const c=Math.max(2,Math.round(2.6*D)),k=colour+d+'/'+c,t=tiles[k]??=(()=>{const t=document.createElement('canvas');t.width=t.height=4*c;const q=t.getContext('2d'),w=Math.max(1,Math.round(c*(d>.8?1:.84)));q.fillStyle=colour;for(let i=0;i<16;i++)if(M4[i]<d*16)q.fillRect((i&3)*c,(i>>2)*c,w,w);return g.createPattern(t,'repeat')})();
  t.setTransform(new DOMMatrix([1,0,0,1,0,Math.round(y)]));return t
}
const R=Math.round,box=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(R(x),R(y),R(x+w)-R(x),R(y+h)-R(y))},frame=(x,y,w,h,t=D)=>{x=R(x);y=R(y);const X=R(x+w),Y=R(y+h);t=Math.max(1,R(t));g.fillStyle=INK;g.fillRect(x,y,X-x,t);g.fillRect(x,Y-t,X-x,t);g.fillRect(x,y,t,Y-y);g.fillRect(X-t,y,t,Y-y)};
const face=n=>{g.font=`${R(11*n*D)}px "Departure Mono",monospace`};
/* a name on a small piece of paper. Returns false when it doesn't fit in max */
function tag(s,cx,cy,max,big=1,plain){
  let n=big;face(n);let w=g.measureText(s).width;while(n>1&&w+4*D>max){n-=.5;face(n);w=g.measureText(s).width}
  if(w>max+1*D)return false;const h=11*n*D;if(!plain)box(cx-w/2-2*D,cy-h/2-1*D,w+4*D,h+2*D,PAPER);g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.fillText(s,R(cx),R(cy+.5*D));return true
}
function size(){
  const b=cv.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1),w=R(b.width*d),h=R(b.height*d);if(!w||!h)return false;
  if(w!==W||h!==H||d!==D){W=cv.width=w;H=cv.height=h;D=d;range='';place()}return true
}
function place(){
  const n=whites(lo,hi);kw=Math.min(W/n,54*D);x0=(W-kw*n)/2;mapH=R(24*D);keyH=R(clamp(H*.44,Math.min(84*D,H*.5),230*D));rollH=H-keyH-mapH-R(4*D);
  keys={};let i=0;for(let p=lo;p<=hi;p++){if(isB(p)){const w=kw*.62;keys[p]={x:x0+i*kw+SHIFT[p%12]*w-w/2,w,b:true}}else keys[p]={x:x0+i++*kw,w:kw}}
}
/* The keys to show: all of a..b, and more around them when there is room. A least number of keys
   keeps their size much the same from one range to the next */
function fit(a,b){
  if(!size())return;a=down(Math.max(LO,a));b=up(Math.min(HI,b));const W1=W/D,n=clamp(Math.max(whites(a,b),Math.floor(W1/(W1<500?19:32))),14,52),k=[a,b,n,W];
  if(range===k.join())return;
  let l=a,h=b;while(whites(l,h)<n){const left=(a-l)<=(h-b);if((left||h>=HI)&&l>LO)l=down(l-1);else if(h<HI)h=up(h+1);else break}
  range=k.join();lo=l;hi=h;place()
}
/* v: {score, now, from, to, seen (beats above the keys), hand (0, 1 or null for both), press, hold: Map key → hand, held: Set of keys under the fingers, wrong: Map key → time, names(p,n) or null, bars} */
function draw(v){
  if(!size())return;const T=performance.now();g.setTransform(1,0,0,1,0,0);g.fillStyle=PAPER;g.fillRect(0,0,W,H);
  // where the black keys are, and the lines of the bars
  const end=x0+(hi===lo?0:whites(lo,hi)*kw);for(let p=lo;p<=hi;p++)if(isB(p))box(keys[p].x,0,keys[p].w,rollH,dots('#d3d3ce',.2));
  for(let p=lo;p<=hi;p++)if(p%12===0&&p>lo)box(keys[p].x-D/2,0,Math.max(1,D),rollH,'#cfcfcb');
  const seen=v.seen,ppb=rollH/seen,Y=t=>rollH-(t-v.now)*ppb;
  const {bars,notes}=v.score;
  for(let i=v.near;i<bars.length&&bars[i].at<v.now+seen;i++){const b=bars[i],inside=b.at>=v.from-.01&&b.at<v.to-.01,y=Y(b.at);
    for(let t=b.at+1;t<b.at+b.len-.05;t++)if(t>v.now)for(let x=x0;x<end;x+=8*D)box(x,Y(t),2*D,D,'#bdbdb8');
    if(y>-20*D&&y<=rollH){box(x0,y-D,end-x0,2*D,inside?INK:'#9a9a95');face(1);const s='Bar '+b.no;const w=g.measureText(s).width;box(x0+2*D,y-15*D,w+6*D,13*D,PAPER);g.fillStyle=inside?INK:'#6b6b67';g.textAlign='left';g.textBaseline='middle';g.fillText(s,R(x0+5*D),R(y-8*D))}}
  // the notes
  g.save();g.beginPath();g.rect(0,0,W,rollH);g.clip();
  const list=[];for(const n of notes){if(n.t>v.now+seen)break;if(n.t+n.d<=v.now+.02||v.hand!==null&&n.h!==v.hand||!keys[n.p])continue;list.push(n)}
  for(const pass of[false,true])for(const n of list){const k=keys[n.p];if(!!k.b!==pass)continue;
    const inside=n.t>=v.from-.02&&n.t<v.to-.02,y2=Y(n.t),h=Math.max(5*D,n.d*ppb-3*D),y1=y2-h,m=k.b?0:Math.max(1,R(k.w*.09)),x=k.x+m,w=k.w-2*m;
    if(inside)box(x+2*D,y1+3*D,w,h,'rgb(0 0 0/.16)');box(x,y1,w,h,PAPER);box(x,y1,w,h,dots(HUE[n.h],inside?.94:.32,y2));if(inside)frame(x,y1,w,h);
    if(v.names&&inside&&kw>=15*D&&h>16*D)tag(v.names(n.p,n),x+w/2,y2-9*D,w-1*D)}
  g.restore();
  // the keys
  const top=rollH+R(4*D),bh=R(keyH*.62),thin=kw<15*D;box(x0,rollH,end-x0,4*D,INK);
  const lit=p=>v.press.has(p)?1:v.hold.has(p)?2:0,ph=p=>v.press.get(p)??v.hold.get(p);
  for(let p=lo;p<=hi;p++){const k=keys[p];if(k.b)continue;const s=lit(p),dn=v.held.has(p)?3*D:0;
    box(k.x,top,k.w,keyH,PAPER);if(s)box(k.x,top,k.w,keyH-(dn?0:5*D),dots(HUE[ph(p)],s===1?.94:.38));else if(dn)box(k.x,top,k.w,keyH,dots(INK,.2));if(!dn)box(k.x,top+keyH-5*D,k.w,5*D,dots(INK,.3));
    box(k.x,top,D/2,keyH,INK);box(k.x+k.w-D/2,top,D/2,keyH,INK);if(!dn)box(k.x,top+keyH-5*D,k.w,D,INK);
    const cy=top+keyH-16*D+dn;if(s&&v.names&&!thin)tag(v.names(p),k.x+k.w/2,cy,k.w-1*D,s===1?2:1);else if(v.names&&(!thin||p%12===0))tag(v.names(p),k.x+k.w/2,cy,thin?20*D:k.w,1,true);if(p===60){g.fillStyle=INK;g.beginPath();g.arc(k.x+k.w/2,cy-17*D,2.4*D,0,7);g.fill()}
    if(v.wrong.has(p))cross(k.x+k.w/2,cy-26*D,k.w,T-v.wrong.get(p))}
  for(let p=lo;p<=hi;p++){const k=keys[p];if(!k.b)continue;const s=lit(p),dn=v.held.has(p),h=bh+(dn?0:0);
    box(k.x+2.5*D,top,k.w,h+(dn?1:4)*D,'rgb(0 0 0/.2)');box(k.x,top,k.w,h,s?PAPER:INK);
    if(s){box(k.x,top,k.w,h,dots(HUE[ph(p)],s===1?.94:.38));frame(k.x,top,k.w,h,2*D);if(v.names&&!thin)tag(v.names(p),k.x+k.w/2,top+h-14*D,Math.max(k.w-1*D,17*D),s===1?1.5:1)}
    else{box(k.x+k.w*.2,top,k.w*.22,h*.84,dots(PAPER,.3));if(!dn)box(k.x+k.w*.12,top+h-6*D,k.w*.76,D,'#8b8b87')}
    if(v.wrong.has(p))cross(k.x+k.w/2,top+h*.55,k.w*1.3,T-v.wrong.get(p),true)}
  if(thin&&v.names)labels(v,top+bh);
  box(x0,H-mapH-Math.max(1,D),end-x0,Math.max(1,D),INK);box(x0,top,Math.max(1,D),keyH,INK);box(end-Math.max(1,D),top,Math.max(1,D),keyH,INK);
  map(v)
}
/* on narrow keys the names of the keys to press sit in rows, so that neighbours don't cover each other */
function labels(v,y){
  const ends=[];face(1);for(const p of[...v.press.keys()].filter(p=>keys[p]).sort((a,b)=>a-b)){const s=v.names(p),k=keys[p],w=g.measureText(s).width+5*D,x=clamp(k.x+k.w/2,x0+w/2,W-x0-w/2);
    let r=ends.findIndex(e=>e<=x-w/2);if(r<0)r=ends.length;ends[r]=x+w/2;tag(s,x,y-8*D-r*15*D,99*D)}
}
function cross(x,y,w,t,light){if(t>450)return;const c=R(3*D),n=clamp(Math.floor(w/c/2.4),2,4);for(let i=-n;i<=n;i++)for(const s of[-1,1]){box(x+i*c-c/2-D,y+i*s*c-c/2-D,c+2*D,c+2*D,PAPER)}for(let i=-n;i<=n;i++)for(const s of[-1,1])box(x+i*c-c/2,y+i*s*c-c/2,c,c,INK)}
/* the whole piano, small, with a frame around the keys shown above */
function map(v){
  const h=R(12*D),y=H-h-R(2*D),w=Math.min(W-2*D,52*9*D)/52,x=(W-w*52)/2,at={};let i=0,a=0,b=0;for(let p=LO;p<=HI;p++){at[p]=isB(p)?i*w-w*.3:i*w;if(!isB(p)){if(p===down(lo))a=i*w;i++;if(p===up(hi))b=i*w}}
  box(x,y,52*w,h,PAPER);const lit=(p,c,d)=>box(x+at[p],y,isB(p)?w*.6:w,isB(p)?h*.62:h,dots(HUE[c],d));
  for(const[p,c]of v.hold)if(!isB(p))lit(p,c,.5);for(const[p,c]of v.press)if(!isB(p))lit(p,c,1);
  for(let p=LO;p<=HI;p++)if(isB(p))box(x+at[p],y,w*.6,h*.6,INK);for(const[p,c]of v.press)if(isB(p))lit(p,c,1);
  box(x,y,a,h,dots(PAPER,.6));box(x+b,y,52*w-b,h,dots(PAPER,.6));
  box(x,y,52*w,Math.max(1,D),INK);box(x,y+h-Math.max(1,D),52*w,Math.max(1,D),INK);box(x,y,Math.max(1,D),h,INK);box(x+52*w-Math.max(1,D),y,Math.max(1,D),h,INK);frame(x+a-1*D,y-3*D,b-a+2*D,h+5*D,2*D)
}
/* the key under a point of the page; null when it is above the keys */
function key(X,Y){
  const b=cv.getBoundingClientRect(),x=(X-b.left)*D,y=(Y-b.top)*D-rollH-4*D;if(y<0||y>keyH)return null;
  if(y<keyH*.62)for(const p in keys){const k=keys[p];if(k.b&&x>=k.x&&x<=k.x+k.w)return+p}
  for(const p in keys){const k=keys[p];if(!k.b&&x>=k.x&&x<k.x+k.w)return+p}return null
}
/* the same, for a finger: on narrow keys it takes the nearest key to press, within the width of a fingertip */
function touch(X,Y,want){
  const p=key(X,Y);if(p===null||want.has(p)||kw>=20*D)return p;const x=(X-cv.getBoundingClientRect().left)*D;let best=p,far=13*D;
  for(const q of want){const k=keys[q],d=k?Math.abs(k.x+k.w/2-x):1/0;if(d<far){far=d;best=q}}return best
}
return{fit,draw,key,touch,forget(){range=''},colours:HUE,get range(){return[lo,hi]},where:p=>{const b=cv.getBoundingClientRect(),k=keys[p];return k&&{x:b.left+(k.x+k.w/2)/D,y:b.top+(rollH+keyH*(k.b?.3:.85))/D}}}
};
