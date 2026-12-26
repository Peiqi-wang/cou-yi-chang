// 資料都放 S，按鈕按下去做的事都放 A
// 以後接後端就從 A 這邊一個一個換
const KEY=DEMO?'cou-yi-chang-3':'cou-yi-chang-real-1';let S;
let load=x=>{S=x&&x.v===1?x:seed();S.me.xp??=DEMO?360:0;S.me.look??=[0,0,0,0,2];S.q??={join:0,ci:0,rate:0,make:0,got:{}};S.snd??=1;if(!S.sv2){S.sv2=1;S.snd=1;S.mus=1;S.mute=0}S.ev??=[];const n=Math.round((today()-S.day)/DAY);if(n>0&&DEMO){ // 假資料的日期會過期，隔天打開就整批往後挪
 [...S.games,...S.orders].forEach(g=>{if(!g.club&&!['done','released','refunded','cancel'].includes(g.st))g.t+=n*DAY});S.slots.forEach(s=>s.t+=n*DAY);S.day=today()}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const D=(id,def='')=>S.d[id]??def,clr=p=>Object.keys(S.d).forEach(k=>k.startsWith(p)&&delete S.d[k]);
const uid=p=>p+Date.now().toString(36)+Math.floor(Math.random()*99),by=(a,id)=>a.find(x=>x.id===id);
const usr=id=>id==='me'?S.me:id==='venue'?{n:'合作場館',star:5,att:100,tags:[],credit:100}:S.users[id],ven=id=>by(VENUES,id)||by(REAL,id);
const place=g=>g.priv?(g.host==='me'||g.my==='in'?g.area+' '+g.addr:g.area+'附近（核准後顯示地址）'):ven(g.v).n,area=g=>g.priv?g.area:ven(g.v).a;
const go=h=>{location.hash=h},note=(w,g)=>S.notes.unshift({t:Date.now(),w,go:g,nw:1});
let tt;const toast=m=>{const e=document.getElementById('toast');e.textContent=m;e.className='on';clearTimeout(tt);tt=setTimeout(()=>e.className='',3400)};
const credit=(n,w)=>{S.me.credit=Math.max(0,Math.min(100,S.me.credit+n));S.log.unshift({t:Date.now(),n,w})};
let can=()=>{const m=S.me;if(!m.in){toast('請先登入並驗證手機');go('login');return false}if(m.st!=='active'){toast(m.st==='banned'?'帳號已停權，不能使用這個功能':'帳號暫停中，現在不能開團、報名或預約');go('credit');return false}return true};
const left=g=>g.max-g.mem.length,late=x=>x.t-Date.now()<DAY;
const rate=o=>(o.role==='coach'?S.me.coach.done:by(S.coaches,o.c).orders)>=20?.15:.2;
const other=o=>o.role==='coach'?o.cu:by(S.coaches,o.c).u;
const blocked=id=>S.me.block.includes(id);
// 擋字：賭博的到處都擋，加 LINE、轉帳這種只擋陪練的聊天室
const BAD=[[/賭|現金輸贏|抽頭/,'不能談現金輸贏',1],[/line\s*id|加\s*(我)?\s*(line|賴)|私下|轉帳|匯款|匯給|ig[:：]/i,'請不要私下聯絡或轉帳，付款都走平台才有保障',0]];
// 把「週末中壢羽球新手」這種話拆成條件，搜尋跟客服都用這個
function parse(q){const f={};if(/匹克/.test(q))f.cat='pk';else if(/籃球|三對三/.test(q))f.cat='bk';else if(/羽球|打球|臨打/.test(q))f.cat='bad';if(/桌遊|卡坦|阿瓦隆/.test(q))f.cat='board';if(/麻將|三缺一/.test(q))f.cat='mj';
 f.area=AREAS.find(a=>q.includes(a));if(/新手|初學/.test(q))f.nb=1;
 const w=new Date().getDay();if(/今天|今晚/.test(q))f.days=[0];else if(/明天|明晚/.test(q))f.days=[1];else if(/後天/.test(q))f.days=[2];else if(/週末|周末|假日/.test(q))f.days=w===0?[0]:[6-w,7-w];else{const m=q.match(/(?:週|周|星期|禮拜)([一二三四五六日天])/);if(m){const k='日一二三四五六'.indexOf(m[1]==='天'?'日':m[1]);f.days=[(k-w+7)%7]}}
 if(/早上|上午/.test(q))f.hr=[5,12];else if(/下午/.test(q))f.hr=[12,18];else if(/晚/.test(q))f.hr=[18,24];
 f.any=!!(f.cat||f.area||f.nb||f.days||f.hr);return f}
const fit=(g,f)=>{const t=new Date(g.t);return(!f.cat||g.cat===f.cat)&&(!f.area||area(g)===f.area)&&(!f.nb||/新手/.test(g.rule.level))&&(!f.days||f.days.some(d=>g.t>=today()+d*DAY&&g.t<at(d+1,0)))&&(!f.hr||t.getHours()>=f.hr[0]&&t.getHours()<f.hr[1])};
const openGames=()=>S.games.filter(g=>g.st==='open'&&g.t>Date.now()&&!blocked(g.host)).sort((a,b)=>(b.urg||0)-(a.urg||0)||(b.boost||0)-(a.boost||0)||a.t-b.t);
const search=()=>{const q=D('q').trim(),f=parse(q);if(D('f-cat'))f.cat=D('f-cat');if(D('f-area'))f.area=D('f-area');return openGames().filter(g=>fit(g,f)&&(!D('f-nb')||/新手/.test(g.rule.level))&&(!D('f-teach')||g.rule.teach==='有人會教')&&(!D('f-free')||left(g)>0)&&(!q||f.any||(g.title+place(g)+usr(g.host).n+Object.values(g.rule).join()).includes(q)))};
const addCase=(kind,ref,text,sum)=>{const c={id:uid('k'),kind,ref,text,sum,t:Date.now(),st:'open'};S.cases.unshift(c);return c};
const promote=g=>{while(left(g)>0&&g.wait.length){const u=g.wait.shift();g.mem.push(u);if(u==='me'){g.my='in';note('候補到了，你已經加入「'+g.title+'」','game-'+g.id)}}};
const stamp=(a,b)=>{const t=new Date(a+'T'+b);return isNaN(t)?0:+t};
const A={
 go,pick(x){const i=x.indexOf(':'),k=x.slice(0,i),v=x.slice(i+1);S.d[k]=v},cf(x){S.cf=x},
 reset(){load(null);go('explore');toast('範例資料已重設')},
 login1(){const e=D('l-email','demo@example.com');if(!/^\S+@\S+\.\S+$/.test(e))return toast('Email 格式不對');S.d['l-step']=2},
 login2(){if(!/^09\d{8}$/.test(D('l-tel','0900000000').replace(/\D/g,'')))return toast('請填 09 開頭的 10 碼手機');S.d['l-step']=3},
 login3(){if(D('l-code')!=='246810')return toast('驗證碼不對，再看一次');S.d['l-step']=4},
 login4(){const n=D('l-name','小安').trim();if(!n)return toast('請填暱稱');Object.assign(S.me,{in:1,n,email:D('l-email','demo@example.com'),area:D('l-area','中壢'),like:D('l-like','bad'),level:D('l-level','新手')});clr('l-');go('explore');toast('驗證完成，可以開始找團了')},
 logout(){S.me.in=0;go('login')},
 join(id){if(!can())return;const g=by(S.games,id);if(g.my)return;if(S.games.some(x=>x.my==='in'&&x.st!=='done'&&x.t<g.t+g.h*36e5&&g.t<x.t+x.h*36e5))return toast('這個時間你已經有別的團了');if(left(g)<1){g.wait.push('me');g.my='wait';toast('已排候補第 '+g.wait.length+' 位')}else{g.my='pend';g.pend.push('me');toast('已送出，等主揪同意')}},
 leave(id){const g=by(S.games,id),l=late(g)&&g.my==='in';['mem','pend','wait'].forEach(k=>g[k]=g[k].filter(u=>u!=='me'));g.my=null;S.cf='';if(l)credit(-10,'24 小時內取消「'+g.title+'」');promote(g);toast(l?'已取消，信用分扣 10 分':'已取消，這次不扣分')},
 kill(id){const g=by(S.games,id),l=late(g)&&g.mem.length>1;g.st='cancel';S.cf='';if(l)credit(-10,'24 小時內取消自己開的「'+g.title+'」');go('mine');toast(l?'已取消這團，信用分扣 10 分':'已取消這團')},
 yes(x){const[i,u]=x.split(':'),g=by(S.games,i);if(!g.pend.includes(u))return;g.pend=g.pend.filter(y=>y!==u);if(left(g)>0)g.mem.push(u);else{g.wait.push(u);toast('名額滿了，已改排候補')}},
 no(x){const[i,u]=x.split(':'),g=by(S.games,i);g.pend=g.pend.filter(y=>y!==u)},
 simOk(id){const g=by(S.games,id);g.pend=g.pend.filter(u=>u!=='me');g.mem.push('me');g.my='in';note(usr(g.host).n+'同意你加入「'+g.title+'」','game-'+id);toast('主揪同意了')},
 simOut(id){const g=by(S.games,id),i=g.mem.findIndex(u=>u!==g.host&&u!=='me');if(i>=0)g.mem.splice(i,1);promote(g);toast('有人退出，候補自動遞補')},
 simAsk(id){const g=by(S.games,id),u=Object.keys(S.users).find(k=>![...g.mem,...g.pend,...g.wait].includes(k)&&!blocked(k));if(!u)return toast('範例使用者都報名了');g.pend.push(u);note(usr(u).n+'想加入「'+g.title+'」','game-'+id)},
 simNow(x){const[k,i]=x.split(':');by(S[k],i).t=Date.now();toast('時間快轉到開始，可以打卡了')},
 simMiss(id){const g=by(S.games,id);g.st='done';g.miss=1;credit(-25,'「'+g.title+'」沒到');S.me.st='restricted';S.me.until=Date.now()+7*DAY;note('你有一場沒到，開團和報名暫停 7 天','credit');go('credit')},
 checkin(id){const g=by(S.games,id);g.st='live';g.ci=Date.now();toast('打卡成功')},
 finish(id){const g=by(S.games,id);g.st='done';if(!g.ci)return;credit(2,'準時完成「'+g.title+'」');const r={id:uid('r'),cat:g.cat,t:g.t,h:g.h,fee:g.fee,w:0,l:0,pt:sp(g.cat)?undefined:0,v:g.v||'',draft:1};S.records.unshift(r);g.rec=r.id;note('「'+g.title+'」結束了，記得評價同場的人','game-'+id);toast('已結束，戰績草稿也建好了')},
 tag(x){const k='t-'+x;S.d[k]=!D(k)},
 rate(id){const g=by(S.games,id),us=g.mem.filter(u=>u!=='me');if(!us.some(u=>D('s-'+id+'-'+u)||D('m-'+id+'-'+u)))return toast('至少評一位同場的人');us.forEach(u=>{const p=usr(u),s=+D('s-'+id+'-'+u);if(s){p.star=Math.round((p.star*p.cnt+s)/++p.cnt*10)/10;TAGS[g.cat].forEach((t,i)=>{if(D('t-'+id+'-'+u+'-'+i)&&!p.tags.includes(t))p.tags.push(t)})}if(D('m-'+id+'-'+u))addCase('缺席回報',{k:'user',id:u},'回報 '+p.n+' 沒到「'+g.title+'」',[['回報人數','1 人（滿 2 人才會扣分）'],['活動',g.title]])});g.rated=1;['s-','m-','t-'].forEach(k=>clr(k+id));toast('評價已送出')},
 create(){if(!can())return;const c=D('n-cat','bad'),pv=!!D('n-priv'),t=stamp(D('n-date',iso(at(1,0))),D('n-time','19:00')),vs=VENUES.filter(v=>vc(v,c)),max=+D('n-max',defMax(c)),ti=D('n-title').trim();if(!ti)return toast('幫這團取個標題');if(!pv&&!vs.length)return toast('這個類別還沒有場館，先在地圖上點一個地方');if(t<Date.now())return toast('時間要在現在之後');if(!(max>=2&&max<=20))return toast('人數請填 2 到 20 人');if(pv&&!D('n-addr').trim())return toast('私人場地要填地址，核准的人才看得到');if([ti,D('n-note')].some(z=>BAD[0][0].test(z)))return toast('標題或備註不能談現金輸贏');
  const rule={};if(c==='board')rule.game=D('n-game','璀璨寶石');RULES[c].forEach(([k,,o])=>rule[k]=o.includes(D('n-r-'+k))?D('n-r-'+k):o[0]);
  const g={id:uid('g'),cat:c,title:ti,host:'me',my:'in',t,h:+D('n-h',defH(c))||2,v:pv?'':(vs.find(v=>v.id===D('n-v'))||vs[0]).id,priv:pv?1:0,area:pv?D('n-area',S.me.area):'',addr:D('n-addr'),fee:share(),max,mem:['me'],wait:[],pend:[],rule,note:D('n-note'),inv:D('n-inv',[]),st:'open',boost:S.me.vip&&D('n-boost')?1:0};S.games.push(g);clr('n-');go('game-'+g.id);toast('開團成功')},
 say(k){const id='c-'+k,m=D(id).trim();if(!m)return;const paid=!!by(S.orders,k),b=BAD.find(([r,,all])=>r.test(m)&&(all||paid));if(b){S.me.warn++;if(S.me.warn%3===0){addCase('違規字詞複查',{k:'me'},'聊天室多次出現違規字詞',[['被擋下的次數',S.me.warn+' 次'],['最後一則',m]]);toast('已多次被擋下，會交給真人客服複查')}else toast('這則沒有送出：'+b[1]);return}(S.chat[k]??=[]).push(['me',m]);delete S.d[id]},
 book(id){if(!can())return;const c=by(S.coaches,id),s=c.svc[+D('b-svc',0)]||c.svc[0],t=stamp(D('b-date',iso(at(1,0))),D('b-time','19:00')),vs=VENUES.filter(v=>vc(v,s.cat));if(t<Date.now())return toast('時間要在現在之後');if(c.until>Date.now())return toast('這位陪練暫停接單中');const o={id:uid('o'),role:'client',c:id,svc:s.n,p:s.p,t,h:+D('b-h',1),v:(vs.find(v=>v.id===D('b-v'))||vs[0]).id,st:'held'};S.orders.unshift(o);clr('b-');go('order-'+o.id);toast('已付款，款項託管中（示範，沒有真的扣款）')},
 oacc(id){const o=by(S.orders,id);o.st='accepted';note('預約「'+o.svc+'」已接單','order-'+id)},
 ocancel(id){const o=by(S.orders,id),l=late(o)&&o.st==='accepted';o.st='cancel';S.cf='';if(l)credit(-10,'24 小時內取消「'+o.svc+'」');toast(l?'已取消並退款，信用分扣 10 分':'已取消，款項退回')},
 oin(id){const o=by(S.orders,id);o.st='live';o.ci=Date.now();toast('雙方打卡完成，開始計時')},
 oend(id){const o=by(S.orders,id);o.st='done';o.end=Date.now()},
 opay(id){const o=by(S.orders,id),tot=o.p*o.h;o.fee=Math.round(tot*rate(o));o.st='released';if(o.role==='coach'){S.me.wallet+=tot-o.fee;S.me.coach.done++}else by(S.coaches,o.c).orders++;credit(2,'完成「'+o.svc+'」');toast('已撥款')},
 orate(id){const o=by(S.orders,id),s=+D('s-'+id);if(!s)return toast('請先選星等');const p=usr(other(o));p.star=Math.round((p.star*p.cnt+s)/++p.cnt*10)/10;o.rated=1;clr('s-'+id);toast('評價已送出')},
 apply(){if(!can())return;const n=D('a-n').trim(),p=+D('a-p',300);if(!n||!(p>=100&&p<=3000))return toast('請填服務名稱，時薪在 100 到 3000 元之間');if(BAD[0][0].test(n+D('a-i')))return toast('不能談現金輸贏');S.me.coach={st:'wait',done:0,svc:[{n,cat:D('a-cat','bad'),p}],intro:D('a-i')};clr('a-');toast('申請已送出')},
 simCoach(){S.me.coach.st='on';const s=S.me.coach.svc[0];S.orders.unshift({id:uid('o'),role:'coach',cu:'u5',svc:s.n,p:s.p,t:at(1,19),h:2,v:VENUES.find(v=>vc(v,s.cat)).id,st:'held'});note('陪練資格通過，柏宇想預約你','mine');toast('審核通過，還進來一筆預約')},
 addsvc(){const n=D('a-n').trim(),p=+D('a-p',300);if(!n||!(p>=100&&p<=3000))return toast('請填服務名稱，時薪在 100 到 3000 元之間');S.me.coach.svc.push({n,cat:D('a-cat','bad'),p});clr('a-');toast('已新增服務')},
 delsvc(i){if(S.me.coach.svc.length<2)return toast('至少留一項服務');S.me.coach.svc.splice(+i,1)},
 idv(){S.me.idv=1;toast('範例證件審核通過')},
 draw(){if(!S.me.idv)return toast('先完成身分和存摺審核');if(!S.me.wallet)return toast('錢包目前沒有餘額');toast('已申請提領 '+money(S.me.wallet)+'（示範，沒有真的匯款）');S.me.wallet=0},
 vip(){S.me.vip=S.me.vip?0:1;toast(S.me.vip?'會員已開通（示範，沒有扣款）':'已取消會員')},
 block(u){const b=S.me.block;if(b.includes(u))S.me.block=b.filter(x=>x!==u);else if(!S.me.vip&&b.length>=5)toast('免費版最多封鎖 5 人');else{b.push(u);toast('已封鎖，不會再看到對方開的團')}},
 addrec(){const c=D('r-cat','bad'),t=stamp(D('r-date',iso(today())),'19:00'),h=+D('r-h',2);if(!t||!(h>0))return toast('日期和時數要填');const pt=+D('r-pt',0)||0,b=sp(c);S.records.unshift({id:uid('r'),cat:c,t,h,fee:+D('r-fee',0)||0,v:D('r-v'),w:b?+D('r-w',0)||0:+(pt>0),l:b?+D('r-l',0)||0:+(pt<0),pt:b?undefined:pt});S.d['rt']=b?'bad':'tab';clr('r-');toast('已加入戰績')},
 saverec(id){const r=by(S.records,id);if(sp(r.cat)){r.w=+D('e-w-'+id,r.w)||0;r.l=+D('e-l-'+id,r.l)||0}else{r.pt=+D('e-p-'+id,r.pt)||0;r.w=+(r.pt>0);r.l=+(r.pt<0)}delete r.draft;clr('e-');toast('戰績已存')},
 delrec(id){S.undo=by(S.records,id);S.records=S.records.filter(r=>r.id!==id)},undo(){if(S.undo)S.records.push(S.undo);S.undo=null},
 ask(){const q=D('bq').trim();if(!q)return;delete S.d.bq;S.bot.push(['me',q]);const f=parse(q),h=FAQ.find(([r])=>r.test(q));if(h&&!(f.any&&/找|有沒有|想打|想玩/.test(q)))S.bot.push(['bot',h[1]]);else if(f.any){const r=openGames().filter(g=>fit(g,f)).slice(0,3);S.bot.push(['bot',r.length?'找到 '+r.length+' 團：':'目前沒有符合的團，可以換個時間或地區，或是自己開一團。',r.map(g=>g.id)])}else S.bot.push(['bot','這題我不確定。可以換個說法，或在下面送出案件，由真人客服回覆。'])},
 askq(q){S.d.bq=q;A.ask()},
 dispute(){const r=D('k-ref'),tx=D('k-t').trim();if(!r)return toast('請選有問題的活動或訂單');if(tx.length<5)return toast('請多寫一點發生什麼事');const[k,id]=r.split(':'),x=by(S[k],id),kind=D('k-kind','態度或服務不符');const sum=[['對象',k==='orders'?usr(other(x)).n:'同場成員'],['約定時間',fmt(x.t)+'，'+x.h+' 小時'],['打卡紀錄',x.ci?hm(x.ci)+' 已打卡':'沒有打卡紀錄'],['結束時間',x.end?hm(x.end)+'（服務約 '+Math.max(1,Math.round((x.end-x.ci)/6e4))+' 分鐘）':'沒有紀錄']];if(k==='orders'&&['live','done','accepted'].includes(x.st)){x.st='dispute';sum.push(['款項',money(x.p*x.h)+'，已凍結'])}const c=addCase(kind,{k:k==='orders'?'order':'game',id},tx,sum);c.img=S.ev;S.ev=[];clr('k-');go('case-'+c.id);toast('案件已送出')},
 report(u){const c=addCase('檢舉使用者',{k:'user',id:u},D('p-t').trim()||'未填說明',[['對象',usr(u).n],['目前信用分',usr(u).credit+' 分'],['出席率',usr(u).att+'%']]);clr('p-');go('case-'+c.id);toast('檢舉已送出')},
 appeal(){const x=D('ap').trim();if(x.length<5)return toast('請寫一下申訴理由');addCase('停權申訴',{k:'me'},x,[['目前狀態',S.me.st==='banned'?'永久停權':'暫停 7 天'],['最近處分',S.log[0]?.w||'無']]);clr('ap');toast('申訴已送出，由真人客服處理')},
 judge(x){const[id,ok]=x.split(':'),c=by(S.cases,id),r=c.ref;if(c.st!=='open')return;c.st=+ok?'up':'no';if(r.k==='order'){const o=by(S.orders,r.id);if(o.st==='dispute'){if(+ok){o.st='refunded';if(o.role==='client'){usr(other(o)).credit=Math.max(0,usr(other(o)).credit-30);by(S.coaches,o.c).until=Date.now()+14*DAY}}else{o.st='done';A.opay(o.id)}}}
  if(+ok&&r.k==='user'&&c.kind==='檢舉使用者')usr(r.id).credit=Math.max(0,usr(r.id).credit-30);
  if(+ok&&r.k==='me'){if(c.kind==='停權申訴'){S.me.st='active';S.me.until=0;credit(25,'申訴成立，恢復分數')}else{credit(-50,'違規字詞複查成立');S.me.st='banned'}}
  note('案件「'+c.kind+'」已有結果：'+(+ok?'成立':'不成立'),'case-'+id);toast(+ok?'已判定成立':'已判定不成立')},
 userst(x){const[u,s]=x.split(':');usr(u).st=s;toast(usr(u).n+(s==='banned'?' 已停權':' 已恢復'))},
 push(id){const s=by(S.slots,id),v=ven(s.v),g={id:uid('g'),cat:s.cat,title:v.n+'空場湊團，場地打 '+(100-s.off)/10+' 折',host:'venue',t:s.t,h:s.h,v:s.v,fee:Math.round(s.p*(1-s.off/100)),max:s.max,mem:[],wait:[],pend:[],rule:{level:'新手',ball:'羽毛球（均攤）',floor:'PU 地墊',rot:'雙打輪轉'},st:'open',boost:1,note:'由場館開團，報名後由場館確認。'};S.games.push(g);s.st='on';s.g=g.id;toast('已推到地圖')},
 addslot(){const t=stamp(D('z-date',iso(at(1,0))),D('z-time','14:00')),p=+D('z-p',200),off=+D('z-off',20);if(t<Date.now())return toast('時間要在現在之後');if(!(p>0)||!(off>=0&&off<100))return toast('價格或折扣不對');S.slots.push({id:uid('s'),v:'v1',t,h:+D('z-h',2)||2,cat:'bad',max:+D('z-max',6)||6,p,off,st:'idle'});clr('z-');toast('已新增空場')},
 delslot(id){S.slots=S.slots.filter(s=>s.id!==id)},
 again(id){const g=by(S.games,id);clr('n-');Object.assign(S.d,{'n-cat':g.cat,'n-title':g.title,'n-max':g.max,'n-h':g.h,'n-v':g.v,'n-cost':g.fee*g.max,'n-date':iso(g.t+7*DAY),'n-time':hm(g.t),'n-inv':g.mem.filter(u=>u!=='me'&&!blocked(u))});if(g.rule.game)S.d['n-game']=g.rule.game;RULES[g.cat].forEach(([k])=>S.d['n-r-'+k]=g.rule[k]);go('create')},
 noinv(){delete S.d['n-inv']},
 simInv(id){const g=by(S.games,id);g.inv.forEach(u=>{if(left(g)>0&&!g.mem.includes(u))g.mem.push(u)});g.inv=[];note('受邀的人加入「'+g.title+'」','game-'+id)},
 at(v){const x=ven(v);clr('n-');S.d['n-cat']=x.c;S.d['n-v']=v;go('create')},
 unpic(i){S.ev.splice(+i,1)},
 wipe(){load(null);S.me.in=0;S.me.n='新朋友';go('login');toast('帳號和資料已刪除')},
 copy(t){navigator.clipboard?.writeText(t).then(()=>toast('已複製'),()=>toast('這裡不能複製，請手動選取'))}};
