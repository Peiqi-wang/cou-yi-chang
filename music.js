// 配樂是用程式彈的，旋律自己編的，沒有放音樂檔
// mel 一格是半拍，- 是停，. 是前一個音拉長。想改旋律改這裡就好
const SONG={
 lobby:{bpm:112,ch:'C Am F G C Em F G',lead:'bell',drum:'pop',mel:['E5 - G5 E5 - C5 D5 E5','C5 - E5 C5 - A4 . -','F5 - A5 F5 - C5 D5 F5','D5 - G5 . B4 D5 G5 -','E5 - G5 C6 - G5 E5 G5','B5 . G5 E5 - G5 . -','A5 G5 F5 - C5 D5 F5 A5','G5 . D5 - G5 . . -']},
 bad:{bpm:138,ch:'Am F C G Am F G C',lead:'saw',drum:'fast',mel:['A4 C5 E5 A5 . G5 E5 -','F5 . A5 . G5 F5 C5 -','E5 G5 C6 . B5 G5 E5 G5','D5 . G5 . B5 A5 G5 -','A5 - A5 G5 E5 . C5 D5','F5 - F5 E5 C5 . A4 C5','D5 G5 B5 . D6 B5 G5 B5','C6 . . G5 C6 . - -']},
 board:{bpm:98,sw:.3,ch:'Gm7 C7 FM Dm7 Gm7 C7 FM FM',lead:'vibe',drum:'brush',mel:['- D5 F5 . A5 G5 F5 D5','E5 . - G4 Bb4 D5 E5 -','- A4 C5 E5 . C5 A4 -','F5 . D5 - A4 . - -','- D5 F5 . Bb5 A5 G5 F5','E5 G5 . E5 D5 . Bb4 -','A4 C5 . F5 E5 . C5 -','F5 . . - C5 F5 . -']},
 mj:{bpm:88,ch:'C5 A5m G5 C5 A5m D5 G5 C5',lead:'zheng',drum:'wood',mel:['E5 . G5 A5 . G5 E5 D5','C5 . D5 E5 . . A4 -','G4 . A4 C5 D5 . E5 D5','C5 . . . - G4 A4 C5','E5 . A5 . G5 E5 G5 .','D5 . E5 G5 A5 . . -','G5 E5 D5 . C5 A4 C5 D5','C5 . . . . - - -']}};
SONG.pk=SONG.bk=SONG.bad;
const CH={C:'C E G',Am:'A C E',F:'F A C',G:'G B D',Em:'E G B','Gm7':'G Bb D F','C7':'C E G Bb',FM:'F A C E','Dm7':'D F A C',C5:'C G D','A5m':'A E G',G5:'G D A',D5:'D A E'},NT={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const mid=n=>{const m=n.match(/^([A-G])(b?)(\d)$/);return 12*(+m[3]+1)+NT[m[1]]-(m[2]?1:0)},hz=n=>440*2**((n-69)/12);
let nz;
// 彈一小節。o 是喇叭，fx 是回音
function bar(ac,o,fx,s,i,t0){const L=60/s.bpm/2,at=k=>t0+(k+(s.sw&&k%2?s.sw:0))*L,ch=CH[s.ch.split(' ')[i]].split(' ').map(n=>mid(n+'3')),mel=s.mel[i].split(' ');
 const tone=(f,t,d,v,ty,wet=0,lp=0,a=.006)=>{const x=ac.createOscillator(),g=ac.createGain();x.type=ty;x.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=x;if(lp){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(lp,t);q.frequency.exponentialRampToValueAtTime(lp*.35,t+d);x.connect(q);n=q}n.connect(g);g.connect(o);if(wet){const w=ac.createGain();w.gain.value=wet;g.connect(w).connect(fx)}x.start(t);x.stop(t+d+.03);return x};
 const hit=(t,d,v,f,ty='highpass')=>{if(!nz||nz.sampleRate!==ac.sampleRate){nz=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const b=nz.getChannelData(0);for(let k=0;k<b.length;k++)b[k]=Math.random()*2-1}const x=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();x.buffer=nz;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);x.connect(q).connect(g).connect(o);x.start(t);x.stop(t+d+.02)};
 const kick=(t,v=.5)=>{const x=tone(130,t,.2,v,'sine');x.frequency.setValueAtTime(130,t);x.frequency.exponentialRampToValueAtTime(45,t+.12)};
 mel.forEach((n,k)=>{if(n==='-'||n==='.')return;let len=1;while(mel[k+len]==='.')len++;const f=hz(mid(n)),t=at(k),d=len*L;({
  bell(){tone(f,t,d+.35,.17,'triangle',.35);tone(f*2,t,.18,.05,'sine',.3)},
  saw(){tone(f,t,d*.95,.1,'sawtooth',.25,2600);tone(f*1.005,t,d*.95,.08,'square',0,1800)},
  vibe(){tone(f,t,d+.6,.17,'sine',.4);tone(f*4,t,.12,.025,'sine')},
  zheng(){tone(f*.94,t,.05,.04,'triangle');tone(f,t+.02,Math.max(.7,d+.5),.17,'triangle',.5,3200);tone(f*2,t+.02,.4,.045,'sawtooth',.3,3000)}})[s.lead]()});
 const D=s.drum,up=ch.map(n=>hz(n+12));
 if(D==='pop'){[0,3,4,7].forEach(k=>tone(hz(ch[k===3?2:0]-12),at(k),L*1.3,.26,'triangle'));[1,3,5,7].forEach(k=>up.forEach(f=>tone(f,at(k),.13,.045,'square',.1,1500)));kick(at(0));kick(at(4));kick(at(5),.3);[2,6].forEach(k=>hit(at(k),.13,.13,1700,'bandpass'));for(let k=0;k<8;k++)hit(at(k),.035,k%2?.05:.025,7500)}
 if(D==='fast'){for(let k=0;k<8;k++){tone(hz(ch[0]-12+(k%2?12:0)),at(k),L*.85,.17,'sawtooth',0,700);hit(at(k),.04,k%2?.08:.03,8000)}for(let k=0;k<16;k++)tone(up[k%3]*(k%6>2?2:1),t0+k*L/2,.09,.035,'square',.2,2400);[0,2,4,6].forEach(k=>kick(at(k),.48));[2,6].forEach(k=>hit(at(k),.15,.17,1900,'bandpass'))}
 if(D==='brush'){[0,2,4,6].forEach((k,j)=>tone(hz(ch[j%ch.length]-12+(j===3?-1:0)),at(k),L*1.9,.27,'triangle'));[1,4].forEach(k=>up.forEach(f=>tone(f,at(k),.4,.038,'sine',.3)));[0,2,3,4,6,7].forEach(k=>hit(at(k),k%4===2?.1:.05,.045,5200));kick(at(0),.22)}
 if(D==='wood'){[0,4].forEach(k=>tone(hz(ch[k?1:0]-12),at(k),L*3.6,.2,'sine'));[0,1,2,3,4,5,6,7].forEach(k=>tone(up[[0,1,2,1][k%4]],at(k),.5,.042,'triangle',.4,1800));[0,3,6].forEach(k=>tone(k?920:740,at(k),.055,.1,'sine',.15));hit(at(4),.25,.03,6000)}}
// 音量、壓一下爆音、加一點回音
function rack(ac,out,vol){const m=ac.createGain(),c=ac.createDynamicsCompressor(),d=ac.createDelay(1),b=ac.createGain(),q=ac.createBiquadFilter();m.gain.value=vol;c.threshold.value=-16;c.ratio.value=4;d.delayTime.value=.24;b.gain.value=.32;q.type='lowpass';q.frequency.value=2600;d.connect(q).connect(b).connect(d);q.connect(m);m.connect(c).connect(out);return{m,fx:d}}
const BGM={on:0,cur:'',i:0,t:0,r:null,want:'lobby'};
const audio=()=>{ac??=new(window.AudioContext||window.webkitAudioContext);if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
const wantOn=()=>S.mus&&!S.mute&&!document.hidden;
function bgm(){ // iPhone 一定要先點過畫面才放得出聲音
 if(!wantOn()){if(BGM.on){clearInterval(BGM.on);BGM.on=0;const m=BGM.r.m;m.gain.setTargetAtTime(0,ac.currentTime,.06);BGM.r=null}return}
 try{audio()}catch{return}if(BGM.on)return;BGM.cur=BGM.want;BGM.i=0;BGM.r=rack(ac,ac.destination,.95);BGM.t=ac.currentTime+.08;
 BGM.on=setInterval(()=>{if(ac.state!=='running')return;const n=ac.currentTime;if(BGM.t<n-.2)BGM.t=n+.05;while(BGM.t<n+.35){if(BGM.want!==BGM.cur){BGM.cur=BGM.want;BGM.i=0}const s=SONG[BGM.cur];bar(ac,BGM.r.m,BGM.r.fx,s,BGM.i,BGM.t);BGM.t+=240/s.bpm;BGM.i=(BGM.i+1)%8}},90)}
// 換頁就換歌，不過會等這小節彈完，不然很突兀
const scene=(name,x)=>{BGM.want=name==='game'?by(S.games,x[0])?.cat||'lobby':name==='club'?by(S.clubs,x[0])?.cat||'lobby':name==='create'?D('n-cat','bad'):name==='warm'?'bad':name==='arena'&&S.d.pm?S.d.pm:'lobby'};
const duck=on=>{if(BGM.r)BGM.r.m.gain.setTargetAtTime(on?.35:.95,ac.currentTime,.12)};
A.mute=()=>{S.mute=S.mute?0:1;toast(S.mute?'已靜音':'聲音已打開')};A.mus=()=>{S.mus=S.mus?0:1};
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden){bgm();ac.suspend().catch(()=>{})}else{audio();bgm()}});
window.addEventListener('click',()=>{if(S)bgm()}); // 要掛 window，掛 document 會比靜音鈕先跑，按了沒用
document.addEventListener('touchstart',()=>{},{passive:true});
// 配對的音效，一行一個音：[頻率, 第幾秒開始, 多長, 多大聲, 波形, 最後滑到哪個頻率]
// 頻率寫 0 就是「碰」那種敲擊聲
const SFX={
 tick:[[660,0,.07,.1,'sine']],
 found:[[70,0,.4,.5,'sine',38],[0,0,.3,.25],[523,.05,.14,.16,'square'],[659,.15,.14,.16,'square'],[784,.25,.14,.16,'square'],[1047,.35,.6,.2,'square'],[1319,.35,.6,.12,'triangle'],[1568,.35,.6,.1,'triangle']],
 none:[[392,0,.2,.2,'triangle'],[370,.22,.2,.2,'triangle'],[349,.44,.2,.2,'triangle'],[330,.66,.75,.24,'triangle',247],[82,.66,.6,.3,'sine',55]],
 cancel:[[494,0,.1,.18,'triangle'],[330,.1,.2,.18,'triangle']],
 late:[[220,0,.18,.18,'square'],[220,.25,.18,.18,'square'],[165,.5,.5,.2,'square',110]],
 accept:[[0,0,.12,.3],[180,0,.22,.45,'sine',50],[784,.03,.1,.16,'square'],[1175,.12,.35,.18,'square']]};
function sfxOn(c,out,name,t){SFX[name].forEach(([f,s,d,v,ty,to])=>{const g=c.createGain();let x;g.gain.setValueAtTime(.0001,t+s);g.gain.exponentialRampToValueAtTime(v,t+s+.008);g.gain.exponentialRampToValueAtTime(.0001,t+s+d);if(f){x=c.createOscillator();x.type=ty;x.frequency.setValueAtTime(f,t+s);if(to)x.frequency.exponentialRampToValueAtTime(to,t+s+d)}else{const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;x=c.createBufferSource();x.buffer=b}x.connect(g).connect(out);x.start(t+s);x.stop(t+s+d+.02)})}
const sfxLog=[];
function sfx(name){if(!S.snd||S.mute)return;try{audio();sfxOn(ac,ac.destination,name,ac.currentTime+.01);sfxLog.push(name);if(sfxLog.length>30)sfxLog.shift()}catch{}}
