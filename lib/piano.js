/* The sound: a grand piano, one recording every four semitones, moved in pitch for the notes in between.
   Recordings: Steinway B from the Versilian Community Sample Library, CC0. */
globalThis.Piano=ctx=>{
const KEYS=[22,24,28,32,36,40,44,48,52,56,60,64,68,72,76,80,84,88,92,96,100,104],bank={},loading={},on=new Set;
// a small room, then a curve that rounds the peaks when many notes ring together (no compressor: it would delay every note)
const SOFT=Float32Array.from({length:8193},(_,i)=>{const x=(i/4096-1)*4,a=Math.abs(x);return Math.sign(x)*(a<.6?a:.6+.4*Math.tanh((a-.6)/.4))});
const bus=ctx.createGain(),lim=ctx.createWaveShaper(),out=ctx.createGain(),wet=ctx.createGain(),cv=ctx.createConvolver(),n=Math.round(ctx.sampleRate*1.3),ir=ctx.createBuffer(2,n,ctx.sampleRate);
for(let k=0;k<2;k++){const d=ir.getChannelData(k);let lp=0;for(let i=Math.round(ctx.sampleRate*.012);i<n;i++){lp+=.25*(Math.random()*2-1-lp);d[i]=lp*Math.exp(-i/ctx.sampleRate/.28)}}
cv.buffer=ir;lim.curve=SOFT;bus.gain.value=.62/4;wet.gain.value=.16;out.gain.value=.9;bus.connect(lim);bus.connect(cv).connect(wet).connect(lim);lim.connect(out).connect(ctx.destination);
const near=p=>KEYS.reduce((a,k)=>Math.abs(k-p)<Math.abs(a-p)?k:a);
function load(k){return loading[k]??=(async()=>{
  const r=await fetch(`sounds/${k}.mp3`);if(!r.ok)throw Error('sound '+k+': '+r.status);const b=await ctx.decodeAudioData(await r.arrayBuffer()),d=b.getChannelData(0);
  // browsers add a different silence when they open an MP3: skip it
  let top=0;for(let i=0;i<d.length;i++)top=Math.max(top,Math.abs(d[i]));let i=0;while(i<d.length&&Math.abs(d[i])<top*.05)i++;bank[k]={b,at:Math.max(0,i/b.sampleRate-.002)}
})().catch(e=>{delete loading[k];throw e})}
/* p: note; when: context time, 0 for now; len: seconds, or nothing to hold it until stop() */
function play(p,when=0,len,vol=1){
  const k=near(p),s=bank[k];if(!s)return null;const t=when||ctx.currentTime,src=ctx.createBufferSource(),g=ctx.createGain(),v={p,t,src,g};
  src.buffer=s.b;src.playbackRate.value=2**((p-k)/12);g.gain.value=vol;src.connect(g).connect(bus);src.start(when,s.at);on.add(v);src.onended=()=>{on.delete(v);g.disconnect()};
  v.stop=(at=ctx.currentTime,fade=p>88?.6:.14)=>{if(v.off)return;v.off=true;at=Math.max(at,t+.03);g.gain.setTargetAtTime(0,at,fade);try{src.stop(at+fade*7)}catch{}};
  if(len)v.stop(t+len);if(on.size>60){const old=on.values().next().value;on.delete(old);old.g.gain.setTargetAtTime(0,ctx.currentTime,.03)}return v
}
return{
  play,
  need:notes=>Promise.all([...new Set(notes.map(near))].map(load)),
  // cut:true drops also the notes that are planned but not heard yet
  hush(){for(const v of[...on]){v.g.gain.cancelScheduledValues(ctx.currentTime);if(v.t>ctx.currentTime){try{v.src.stop()}catch{}v.g.disconnect();on.delete(v)}else{v.g.gain.setTargetAtTime(0,ctx.currentTime,.07);try{v.src.stop(ctx.currentTime+.6)}catch{}}}},
  volume(v){out.gain.setTargetAtTime(v*.9,ctx.currentTime,.02)}
}
};
