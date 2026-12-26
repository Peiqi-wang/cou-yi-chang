// 首頁的地圖。圖釘是活動的地點，不是人的位置，我們不追蹤誰在哪
const MID={中壢:[24.9537,121.2256],內壢:[24.9728,121.2583],平鎮:[24.9459,121.2183],板橋:[25.0143,121.4637],公館:[25.0148,121.5343]};
let HOT='',MP=null,MEL=null,MK=null,PO=null,SEL='',MODE='',meMk=null,mePos=null;
// 私人場地不能給正確位置，隨便偏一點放在那一區就好
const off=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return[(h%100-50)/9000,((h/100|0)%100-50)/9000]};
const near=(a,k)=>{const m=MID[a]||MID.中壢,o=off(k);return[m[0]+o[0],m[1]+o[1]]};
const vpos=v=>v.la?[v.la,v.ln]:near(v.a,v.id),gpos=g=>g.priv?near(g.area,g.id):vpos(ven(g.v));
const spots=()=>{for(let i=VENUES.length;i--;)if(VENUES[i].mine)VENUES.splice(i,1);VENUES.push(...S.spots)};
const lm=load;load=x=>{lm(x);S.spots??=[];Object.keys(CAT).forEach(c=>S.rk[c]??={p:1000,st:0});spots();SEL=''};
// 同一間場館的活動疊成一根圖釘
function groups(){const m={};search().forEach(g=>{const k=g.priv?'p-'+g.id:g.v;(m[k]??={k,at:gpos(g),gs:[],v:g.priv?null:ven(g.v)}).gs.push(g)});return m}
const pin=(c,inner,b,x='',t='')=>L.divIcon({className:'mk '+c+' '+x,html:`<div class="mkb">${inner}<i></i></div>${b?`<em>${b}</em>`:''}${t?`<small>${t}</small>`:''}`,iconSize:x.includes('sm')?[38,46]:[64,76],iconAnchor:x.includes('sm')?[19,46]:[32,76]});
function gpin(o){const g=o.gs[0],n=o.gs.reduce((a,g)=>a+Math.max(0,left(g)),0),h=[g.host,...g.mem.filter(u=>u!==g.host)].filter(u=>u==='me'||S.users[u]).slice(0,3);return pin(g.cat,`${h[0]?bust(h[0]):ART[g.cat]}${h.slice(1).map((u,i)=>`<span class="s${i}">${bust(u)}</span>`).join('')}<span class="ct">${ART[g.cat]}</span>`,o.gs.length>1?o.gs.length+' 場':n?'缺 '+n:'滿',o.gs.some(g=>g.urg||g.id===HOT)?'hot':'',fmt(g.t).replace(/（.*?）/,''))}
const near1=v=>v&&(!v.la||v.ap)?'<p class="mut">圖釘是大概位置，請看地址</p>':'';
// 點圖釘跳出來的泡泡
const bub=o=>o.gs.slice(0,3).map(g=>`<div class="bb"><b>${CAT[g.cat]}${left(g)>0?`<strong>缺 ${left(g)}</strong>`:'<strong>滿了</strong>'}</b><h3>${e(g.title)}</h3><p>${fmt(g.t)}</p><p>${e(place(g))}</p>${g.priv?'':near1(o.v)}<div class="row">${g.my||g.host==='me'?lnk('看活動','game-'+g.id,'btn p'):btn(left(g)>0?'預約加入':'排候補','join',g.id,'p')+lnk('詳細','game-'+g.id,'btn')}</div></div>`).join('')+(o.gs.length>3?`<p>還有 ${o.gs.length-3} 場，往下滑列表看</p>`:'');
const vbub=v=>`<div class="bb"><b>${[v.c,...(v.cs||[])].map(c=>CAT[c]).join('、')}</b><h3>${e(v.n)}</h3><p>${e(v.ad||v.a)}</p>${near1(v)}<p class="mut">這裡還沒有人開團</p><div class="row">${btn('在這裡開團','at',v.id,'p')}<a class="btn" target="_blank" rel="noopener" href="${dir(v)}">怎麼去</a></div></div>`;
const dir=v=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(v.ad?v.n+' '+v.ad:vpos(v).join());
function mk(at,ic,name,fn,z=0){L.marker(at,{icon:ic,title:name,alt:name,zIndexOffset:z,riseOnHover:true}).addTo(MK).on('click',fn)}
function openPop(k){const g=groups(),o=g[k],v=!o&&by(VENUES,k);if(!o&&!v)return MP.closePopup();SEL=k;const at=o?o.at:vpos(v);PO=L.popup({className:'bub',offset:[0,o?-66:-38],maxWidth:270,minWidth:210,autoPanPaddingTopLeft:[14,84],autoPanPaddingBottomRight:[14,innerWidth<900?270:210]}).setLatLng(at).setContent(o?bub(o):vbub(v)).openOn(MP)}
function pins(){if(!MP)return;MK.clearLayers();
 if(MODE==='pick'){const c=D('n-cat','bad'),p=D('n-pin',null),s=D('n-v');VENUES.filter(v=>vc(v,c)).forEach((v,i)=>mk(vpos(v),pin(c,ART[c],'','sm'+(!p&&(s?s===v.id:i===0)?' on':'')),v.n,()=>{S.d['n-v']=v.id;delete S.d['n-pin'];save();redraw()}));if(p)mk(p,pin(c,bust('me'),'這裡'),'自訂地點',()=>{},500);return}
 const o=groups(),c=D('f-cat');VENUES.filter(v=>!o[v.id]&&(!c||vc(v,c))).forEach(v=>mk(vpos(v),pin(v.c,ART[v.c],'','sm'),v.n,()=>openPop(v.id)));
 Object.values(o).forEach(x=>mk(x.at,gpin(x),x.gs[0].title,()=>openPop(x.k),300));
 if(SEL&&PO&&MP.hasLayer(PO)){if(o[SEL])PO.setContent(bub(o[SEL]));else if(by(VENUES,SEL))PO.setContent(vbub(by(VENUES,SEL)));else MP.closePopup()}}
// 拉遠就把圖釘縮小，才不會疊成一團
const zf=()=>{MEL.classList.toggle('far',MP.getZoom()<14);MEL.classList.toggle('far2',MP.getZoom()<12.75)};
const redraw=()=>dispatchEvent(new Event('redraw'));
// 整頁會一直重畫，地圖只建一次，搬來搬去就好，不然每按一下都會閃
function mapHook(name){const s=document.getElementById('mapslot');if(!s){MODE='';return}const md=name==='create'?'pick':'home',ch=md!==MODE;MODE=md;
 if(!MEL){MEL=document.createElement('div');MEL.id='map';s.append(MEL);MP=L.map(MEL,{zoomControl:false,zoomSnap:.25,minZoom:9,maxZoom:18}).setView(MID[S.me.area]||MID.中壢,13);MP.attributionControl.setPrefix(false);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).on('tileerror',()=>MEL.classList.add('off')).on('tileload',()=>MEL.classList.remove('off')).addTo(MP);
  MP.on('zoomend',zf);MK=L.layerGroup().addTo(MP);MP.on('popupclose',x=>{if(x.popup===PO)SEL=''});MP.on('click',x=>{if(MODE!=='pick')return;S.d['n-pin']=[+x.latlng.lat.toFixed(5),+x.latlng.lng.toFixed(5)];save();redraw()})}
 else s.append(MEL);
 MP.invalidateSize({pan:false});if(ch){MP.closePopup();SEL='';if(md==='home')home();else{const v=by(VENUES,D('n-v'))||VENUES.find(v=>vc(v,D('n-cat','bad')));MP.setView(D('n-pin',null)||vpos(v),14,{animate:false})}}pins();if(mePos)putMe()}
// 一打開先看自己那一區，把活動都框進來，沒活動就框場館
function home(){const a=MID[S.me.area]||MID.中壢,o=Object.values(groups()).map(o=>o.at),p=(o.length?o:VENUES.map(vpos)).filter(p=>Math.hypot(p[0]-a[0],p[1]-a[1])<.045);MP.fitBounds(L.latLngBounds(p.length?p:[a]),{paddingTopLeft:[56,innerHeight<650?170:(innerWidth<900?250:150)+(window.name==='iphone'?120:76)],paddingBottomRight:[90,innerWidth<900?215:130],maxZoom:14,animate:false});if(MP.getZoom()<12.5)MP.setZoom(12.5,{animate:false});zf()}
function putMe(){meMk?.remove();meMk=L.marker(mePos,{icon:L.divIcon({className:'mk meat',html:`<div class="mkb">${bust('me')}</div>`,iconSize:[52,52],iconAnchor:[26,26]}),title:'你在這裡',alt:'你在這裡',zIndexOffset:400}).addTo(MP)}
Object.assign(A,{
 locate(){if(!navigator.geolocation)return toast('這個瀏覽器不能定位');toast('定位中');navigator.geolocation.getCurrentPosition(p=>{mePos=[p.coords.latitude,p.coords.longitude];if(MODE!=='home')return;putMe();MP.setView(mePos,15);toast('這是你的位置，只有你看得到')},()=>toast('沒有定位權限，到手機設定打開才能用'),{enableHighAccuracy:true,timeout:9000})},
 see(k){const o=groups()[k];if(!o)return;MP.setView(o.at,Math.max(14,MP.getZoom()),{animate:false});openPop(k)},
 nopin(){delete S.d['n-pin']}});
// 場地欄位：可以選場館，也可以直接在地圖上點
const spotPick=c=>{const p=D('n-pin',null);return`${p?`<label class="f">這個地點叫什麼<input id="n-spot" maxlength="20" value="${e(D('n-spot'))}" placeholder="例如：社區活動中心"></label><div>${btn('改選場館','nopin')}</div>`:sel('n-v','場地',VENUES.filter(v=>vc(v,c)).map(v=>[v.id,v.n+'（'+v.a+'）']),'','data-r')}<div><p class="mut">點圖釘選場館，或直接點地圖上任何地方</p><div id="mapslot" class="pick"></div></div>`};
const cm=A.create;A.create=()=>{const p=D('n-pin',null);if(!p||D('n-priv'))return cm();const n=D('n-spot').trim();if(!n)return toast('幫這個地點取個名字');if(BAD[0][0].test(n))return toast('地點不能談現金輸贏');
 const a=Object.entries(MID).sort((x,y)=>Math.hypot(x[1][0]-p[0],x[1][1]-p[1])-Math.hypot(y[1][0]-p[0],y[1][1]-p[1]))[0][0],v={id:uid('x').replace(/-/g,''),n,a,c:D('n-cat','bad'),la:p[0],ln:p[1],ad:'',mine:1},k=S.games.length;S.spots.push(v);spots();S.d['n-v']=v.id;cm();if(S.games.length===k){S.spots.pop();spots();delete S.d['n-v']}};
LIVE.mlist=()=>{setTimeout(pins);const r=search();return r.length?r.map(g=>`<button type="button" class="mc" data-a="see" data-x="${g.priv?'p-'+g.id:g.v}"><span class="mi ${g.cat}">${ART[g.cat]}</span><span><b>${e(g.title)}</b><span>${fmt(g.t)}</span><span>${e(g.priv?g.area+'附近':ven(g.v).n)}</span></span><strong class="${left(g)===1?'hot':''}">${left(g)>0?'缺 '+left(g):'滿'}</strong></button>`).join(''):`<div class="mc none"><span><b>${D('q')||D('f-cat')?'沒有符合的活動':'附近還沒有活動'}</b><span>點圖釘挑個地方，開第一場</span></span>${lnk('開團','create','btn p')}</div>`};
V.explore=()=>`<h1 class="sr">活動地圖</h1><div class="mw"><div id="mapslot"></div><div class="mt0"><input id="q" type="search" data-u="mlist" aria-label="搜尋活動" placeholder="搜尋羽球、匹克球、桌遊、三缺一" value="${e(D('q'))}">${chips('f-cat',[['','全部'],...Object.entries(CAT)]).replace('</div>',`${lnk('陪練','coaches','btn')}</div>`)}</div>
<div class="fab">${btn('<svg viewBox="0 0 28 28" aria-hidden="true"><g fill="none" stroke="#14204a" stroke-width="2.600" stroke-linecap="round"><circle cx="14" cy="14" r="7" fill="#fff"/><circle cx="14" cy="14" r="2.500" fill="#2b6cff"/><path d="M14 2v5M14 21v5M2 14h5M21 14h5"/></g></svg><span class="sr">我的位置</span>','locate')}<a class="btn p go" href="#arena"><b>配對</b></a></div><div class="ml" id="mlist">${LIVE.mlist()}</div></div>`;
// 個人頁最上面的評分
const myStar=()=>{const m=S.me,r=S.records.slice().sort((a,b)=>b.t-a.t).slice(0,4);return`<h2>評分</h2><div class="row">${[1,2,3,4,5].map(n=>`<span class="pst ${m.star&&n<=Math.round(m.star)?'on':''}" aria-hidden="true">★</span>`).join('')}<b>${m.star?m.star+' 星，出席率 '+m.att+'%':'還沒有人評價你'}</b></div><h2>最近玩的</h2>${list(r,r=>`<li class="row sp"><span><b>${CAT[r.cat]}</b> ${r.v&&ven(r.v)?e(ven(r.v).n):'其他場地'}<br><span class="mut">${md(r.t)}，${r.h} 小時</span></span><b>${r.pt==null?r.w+' 勝 '+r.l+' 敗':(r.pt>0?'+':'')+r.pt+' 分'}</b></li>`,'還沒有紀錄，打完一場就會出現')}<p class="mt">${lnk('看完整戰績','record','btn')}</p>`};

// 示範模式：預約後主揪過幾秒會自己同意，地圖上也偶爾有人加入，看起來才像真的在跑
if(DEMO){const j=A.join;A.join=id=>{j(id);if(by(S.games,id).my==='pend')setTimeout(()=>{if(by(S.games,id)?.my!=='pend')return;const b=document.createElement('button');b.hidden=1;b.dataset.a='simOk';b.dataset.x=id;document.body.append(b);b.click();b.remove()},3200)};
 let n=0;const come=()=>{if(MODE!=='home'||FX.on||SEL||document.hidden||n>5)return;const o=openGames().filter(g=>!g.my&&g.host!=='me'&&left(g)>1),g=o[Math.floor(Math.random()*o.length)],u=g&&Object.keys(S.users).find(u=>!g.mem.includes(u)&&!g.pend.includes(u)&&!g.wait.includes(u)&&!blocked(u));if(!u)return;n++;g.mem.push(u);HOT=g.id;save();document.getElementById('mlist').innerHTML=LIVE.mlist();pins();toast(usr(u).n+'剛加入「'+g.title+'」');setTimeout(()=>{HOT='';if(MODE==='home')pins()},4000)};setInterval(come,14000)}
