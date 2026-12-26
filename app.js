{
const $=i=>document.getElementById(i),PARENT={game:'explore',arena:'explore',warm:'explore',rank:'explore',places:'explore',user:'me',coach:'me',coaches:'me',teach:'me',order:'me',mine:'me',case:'me',help:'me',clubs:'me',club:'me',pals:'me',credit:'me',level:'me',rules:'me',vip:'me',login:'me'};
let last='',pt=[innerWidth/2,innerHeight/2],oldXp=null;
const io=new IntersectionObserver(es=>es.forEach(x=>{const s=x.target;s.classList.toggle('off',!x.isIntersecting);s.querySelectorAll&&s.pauseAnimations&&(x.isIntersecting&&!calm()?s.unpauseAnimations():s.pauseAnimations())}));
const watch=r=>r.querySelectorAll('svg.pic,.pose svg').forEach(s=>io.observe(s));
// 看到 h2 就切成一塊白底，上面的大圖不切
const panels=h=>{const out=[];h.split(/(?=<h2>)/).forEach((c,i)=>{const m=i===0&&c.match(/^<section class="stage[\s\S]*?<\/section>/);if(m){out.push(m[0]);c=c.slice(m[0].length)}if(c.trim())out.push(`<section class="panel">${c}</section>`)});return out.join('')};
function render(keep){
 const[n,...x]=(location.hash.slice(1)||'explore').split('-'),name=Object.hasOwn(V,n)?n:'explore',cur=PARENT[name]||name,f=document.activeElement?.id,m=S.me;
 if(m.st==='restricted'&&Date.now()>m.until)m.st='active';
 const raw=V[name](...x),nw=S.notes.filter(z=>z.nw).length,l=lv(m.xp);
 $('top').innerHTML=(m.in?`<a class="hud" href="#me" aria-label="我的頁面，等級 ${l}">${bust('me')}<b class="lvl">${l}</b><span class="who"><b>${e(m.n)}</b><span class="bar"><i style="width:${m.xp%100}%"></i></span></span></a>`:'<a class="btn p" href="#login">登入</a>')+`<a class="logo" href="#explore" aria-label="湊一場首頁"><i>湊</i><i>一</i><i>場</i></a><a class="hb1" href="#credit" aria-label="信用分 ${m.credit}"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 24 7V14Q23 22 14 26 5 22 4 14V7Z" fill="#19b58b" stroke="#14204a" stroke-width="2.4" stroke-linejoin="round"/><path d="m9 14 4 4 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg><b>${m.credit}</b></a><button type="button" class="hb1" data-a="mute" aria-label="${S.mute?'打開聲音':'靜音'}"><svg viewBox="0 0 28 28" aria-hidden="true"><g stroke="#14204a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M4 11h5l7-6v18l-7-6H4Z" fill="#ffcc2f"/><path d="${S.mute?'m20 11 6 6m0-6-6 6':'M20 10q3 4 0 8M23.5 7q5 7 0 14'}" fill="none"/></g></svg></button><a class="hb1 bell ${nw?'new':''}" href="#notes" aria-label="通知${nw?'，'+nw+' 則新的':''}"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 20Q8 17 8 12 8 5 14 5T20 12Q20 17 23 20Z" fill="#ffcc2f" stroke="#14204a" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 23q3 3 6 0" fill="none" stroke="#14204a" stroke-width="2.6" stroke-linecap="round"/></svg>${nw?`<em>${nw}</em>`:''}</a>`;
 if(!keep||!$('nav').children.length)$('nav').innerHTML=[['explore','地圖'],['create','開團'],['record','戰績'],['me','我的']].map(([h,t])=>`<a class="${h==='create'?'plus':''}" href="#${h}" ${cur===h?'aria-current="page"':''}>${ico(h)}<span>${t}</span></a>`).join('')+[['arena','配對競技'],['mine','行程'],['coaches','陪練'],['clubs','固定團'],['pals','球友'],['places','找場館'],['help','客服'],['vip','會員'],['venue','場館後台'],['admin','管理後台']].filter(x=>!LATER[x[0]]).map(([h,t])=>`<a class="wide" href="#${h}" ${cur===h?'aria-current="page"':''}>${t}</a>`).join('');
 scene(name,x);const M=$('main'),sc=[...document.querySelectorAll('.chips')].map(c=>c.scrollLeft);
 io.disconnect();M.innerHTML=['explore','arena','coaches','places','warm'].includes(name)?raw:panels(raw);M.className='v-'+name+(keep?'':' enter');watch(M);
 M.querySelectorAll('.card,.panel,.stage,.q,.badge,.bars>div').forEach((c,i)=>c.style.setProperty('--i',Math.min(i,12)));
 if(keep){document.querySelectorAll('.chips').forEach((c,i)=>c.scrollLeft=sc[i]||0);if(f)$(f)?.focus({preventScroll:true})}
 document.querySelectorAll('.chat').forEach(c=>c.scrollTop=c.scrollHeight);
 mapHook(name);if(name==='warm')warm($('wc'));const h=location.hash;if(h!==last){if(last)scrollTo(0,0);last=h}
}
// 做完哪些事要跳大畫面。沒成功就不會跳
const G=id=>by(S.games,id),O=id=>by(S.orders,id),art=g=>hero('me',g);
const SHOW={
 join:id=>{const g=G(id);if(g?.my==='pend')return()=>({t:'送出報名',s:'等主揪同意',art:art(g.cat),auto:1300});if(g?.my==='in')return()=>({t:'救援成功',s:'直接加入，打完多拿 30 經驗',art:art(g.cat),conf:1})},
 rot:id=>{const g=G(id);if(g.cur&&!g.hist.length)return()=>({t:'對決開始',s:g.cur.a.map(u=>usr(u).n).join('、')+' 對 '+g.cur.b.map(u=>usr(u).n).join('、'),art:`<div class="arena2 sm">${side(g.cur.a,g.cat,'l')}<em>VS</em>${side(g.cur.b,g.cat,'r')}</div>`,auto:2400,snd:[262,330,392,523]})},
 win:x=>{const g=G(x.split(':')[0]),h=g.hist.at(-1);if(h?.me)return()=>({t:h.me>0?'勝利':'惜敗',s:h.me>0&&S.rk[g.cat].st>1?S.rk[g.cat].st+' 連勝':h.me>0?'繼續保持':'下一場討回來',art:hero('me',g.cat),tone:h.me>0?'':'lose',conf:h.me>0,rows:ranked(g)?[['排位分',h.d,h.me>0?'+':'-'],['目前',S.rk[g.cat].p]]:null,snd:h.me>0?undefined:[392,330,262]})},
 mmgo:id=>G(id).my==='in'?()=>({t:'應戰',snd:[],s:fmt(G(id).t)+' 見真章',art:art(G(id).cat),conf:1}):0,
 club:()=>()=>({t:'固定團成立',s:'每週自動開好',art:art(S.clubs.at(-1).cat),conf:1}),
 urg:id=>()=>({t:'急徵發出',s:'通知了 '+G(id).sent+' 位附近的人（示範）',art:'<div class="stamp">急</div>',auto:1600}),
 simOk:id=>()=>({t:'入隊成功',s:G(id).title,art:art(G(id).cat),conf:1}),
 simOut:id=>{if(G(id).my==='in')return()=>({t:'候補成功',s:G(id).title,art:art(G(id).cat),conf:1})},
 yes:x=>{const[i,u]=x.split(':');if(G(i).mem.includes(u))return()=>({t:left(G(i))?'新隊友':'滿團了',s:usr(u).n+' 加入',art:hero(u,G(i).cat),auto:1500,conf:!left(G(i))})},
 checkin:id=>()=>({t:'打卡成功',s:'好好玩',art:'<div class="stamp">到</div>',auto:1500,snd:[330,660]}),
 finish:id=>()=>({t:'活動結束',s:mvp(G(id))?'MVP '+usr(mvp(G(id)).u).n:'',art:art(G(id).cat),rows:[...(G(id).rd!=null?[['排位分',G(id).rd,G(id).rd>0?'+':'']]:[]),['經驗',60,'+'],['信用分',2,'+'],['目前信用',S.me.credit]],conf:1}),
 create:()=>()=>({t:'開團成功',s:S.games.at(-1).title,art:art(S.games.at(-1).cat),rows:[['經驗',30,'+']],conf:1}),
 book:()=>()=>({t:'預約送出',s:'款項託管中，示範沒有扣款',art:hero(by(S.coaches,S.orders[0].c).u,'bad'),auto:1700}),
 oacc:()=>()=>({t:'接單成功',auto:1200,art:'<div class="stamp">接</div>'}),oin:()=>()=>({t:'開始',s:'雙方都打卡了',art:'<div class="stamp">始</div>',auto:1300,snd:[330,660]}),
 opay:id=>()=>{const o=O(id),c=o.role==='coach';return{t:c?'收到款項':'完成訂單',art:'<div class="coins">'+'<i>$</i>'.repeat(9)+'</div>',rows:[[c?'入帳':'撥款',o.p*o.h-(c?o.fee:0),'$'],['經驗',50,'+']],conf:1}},
 rate:id=>()=>({t:'評價完成',art:'<div class="stars3"><i>★</i><i>★</i><i>★</i></div>',rows:[['經驗',20,'+']]}),
 claim:k=>()=>({t:'任務完成',s:QUEST.find(q=>q[0]===k)[1],art:'<div class="stars3"><i>★</i><i>★</i><i>★</i></div>',rows:[['經驗',QUEST.find(q=>q[0]===k)[3],'+']],conf:1}),
 dice:()=>()=>({t:D('n-game'),s:'骰子選了這款',art:cube(),auto:2300,snd:[220,260,220,300,520]}),
 vip:()=>S.me.vip?()=>({t:'會員開通',s:'示範，沒有扣款',art:art('bad'),conf:1}):0,
 simCoach:()=>()=>({t:'資格通過',s:'還進來一筆預約',art:art('bad'),conf:1}),
 login4:()=>S.me.in?()=>({t:'歡迎上場',s:S.me.n,art:art(S.me.like),conf:1}):0};
const XP={finish:60,create:30,opay:50,rate:20},CNT={join:'join',mmgo:'join',checkin:'ci',rate:'rate',create:'make'};
const mark=()=>JSON.stringify([S.games,S.orders,S.q,S.me.vip,S.me.in,S.me.coach,S.clubs]);
const run=(a,x)=>{const h=location.hash,b=mark(),l0=lv(S.me.xp);A[a](x);const ch=mark()!==b||a==='dice';
 if(ch){if(XP[a])xp(XP[a]);if(CNT[a])S.q[CNT[a]]++}
 save();if(location.hash===h)render(true);
 if(ch&&SHOW[a]){const f=SHOW[a](x);if(f)[].concat(f()).forEach(show);if(S.tu){const p=S.tu;S.tu=0;show({t:'晉升'+TIER[tier(p)][0],s:'繼續往上打',art:emb(p,'xl'),tone:'gold',conf:1,snd:[523,659,784,1047,1319,1568]})}}else if(a!=='pick')beep(440);
 const l1=lv(S.me.xp);if(l1>l0)show({t:'升到 '+l1+' 等',s:rank(l1),art:hero('me',S.me.like),tone:'gold',conf:1,snd:[523,659,784,1047,1319]})};
addEventListener('redraw',()=>render(true));
document.addEventListener('pointerdown',ev=>{pt=[ev.clientX,ev.clientY]},true);
document.addEventListener('click',ev=>{if(ev.target.closest('#fx'))return closeFx();const b=ev.target.closest('[data-a]');if(b)run(b.dataset.a,b.dataset.x);else if(ev.target.closest('a[href^="#"]'))beep(520,680)});
document.addEventListener('keydown',ev=>{if(!FX.on)return;if(ev.key==='Escape')closeFx();if(ev.key==='Tab')ev.preventDefault()});
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target;if(f.dataset.f)run(f.dataset.f,f.dataset.x)});
const live=u=>u.split(',').forEach(k=>{$(k).innerHTML=LIVE[k]();watch($(k))});
document.addEventListener('input',ev=>{const t=ev.target;if(!t.id||t.type==='file')return;S.d[t.id]=t.type==='checkbox'?t.checked:t.value;
 if(t.id==='n-game'){delete S.d['n-max'];delete S.d['n-h']}
 save();const u=t.dataset.u;if(u&&!ev.isComposing)live(u);if('r' in t.dataset)render(true)});
document.addEventListener('compositionend',ev=>{const t=ev.target;if(t.dataset?.u){S.d[t.id]=t.value;live(t.dataset.u)}});
// 點進活動頁，畫面從手指按的地方打開
addEventListener('hashchange',()=>{S.cf='';clr('s-');clr('t-');clr('m-');clr('w-');save();const go=/^#(game|coach|order)-/.test(location.hash)&&!calm(),r=$('iris');if(go){r.style.setProperty('--x',pt[0]+'px');r.style.setProperty('--y',pt[1]+'px');r.className='';void r.offsetWidth;r.className='on';setTimeout(render,190)}else render()});
// 滑鼠移到陪練卡上，卡片會跟著歪
document.addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse'||calm())return;const c=ev.target.closest?.('.hold');document.querySelectorAll('.hold[data-t]').forEach(x=>{if(x!==c){x.style.transform='';delete x.dataset.t}});if(!c)return;const b=c.getBoundingClientRect(),x=(ev.clientX-b.x)/b.width-.5,y=(ev.clientY-b.y)/b.height-.5;c.dataset.t=1;c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*12}deg) translateY(-5px)`});
setInterval(()=>{const k=$('tick');if(k)k.textContent=Math.floor((Date.now()-k.dataset.t)/6e4)+' 分鐘';const c=document.querySelector('[data-cd]');if(c)c.innerHTML=cd(+c.dataset.cd)},1000);
const pick0=A.pick;A.pick=x=>{pick0(x);if(x.startsWith('rt:'))delete S.d['r-cat']};
document.addEventListener('change',ev=>{const t=ev.target;if(t.type!=='file')return;ev.stopPropagation();const f=t.files[0];if(!f)return;if(S.ev.length>=3)return toast('最多 3 張');const im=new Image,u=URL.createObjectURL(f);im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.ev.push(c.toDataURL('image/jpeg',.7));URL.revokeObjectURL(u);save();render(true)};im.onerror=()=>toast('這個檔案不是圖片');im.src=u});
if(DEMO)document.documentElement.classList.add('demo');
if(window.name==='iphone')document.documentElement.classList.add('ip');
let old=null;try{old=JSON.parse(localStorage.getItem(KEY))}catch{}
const boot=d=>{load(d?.v===1&&!d.real===DEMO?d:old);sky();setInterval(sky,18e5);render()};
boot();
}
