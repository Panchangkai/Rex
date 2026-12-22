const $=s=>document.querySelector(s),main=$('main'),foot=$('footer'),D=$('#film'),S=$('#sheet'),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),store=(() => {
  const cache = new Map()
  return new Proxy({}, {
    get(_,key) {
      if(cache.has(key)) return cache.get(key)
      try { return localStorage.getItem(key) ?? undefined } catch { return undefined }
    },
    set(_,key,value) {
      cache.set(key,String(value))
      try { localStorage.setItem(key,value) } catch { /* 本次会话继续使用内存 */ }
      return true
    }
  })
})()
function restore(key,fallback){
  try {
    const v=JSON.parse(store[key])
    if(Array.isArray(fallback)) return Array.isArray(v)?v.filter(i=>Number.isInteger(i)&&i>=0&&i<names.length):fallback
    if(v && typeof v==='object' && !Array.isArray(v))
      return Object.fromEntries(Object.entries(v).filter(([k,n])=>/^\d+(-\d+)?$/.test(k)&&Number.isFinite(n)&&n>=0))
  } catch {}
  return fallback
}
const titles='远星彼岸 雾港回声 沙海行者 夏日列车 暗夜追踪 深蓝之下 竹影 极速边界 黄昏来信 极夜'.split(' '),genres='科幻 悬疑 冒险 动画 犯罪 纪录片 武侠 运动 爱情 科幻'.split(' '),times=[148,48,136,105,117,52,121,109,115,130],desc=['地球最后一座灯塔熄灭后，一名宇航员穿越遥远星系，追寻一段来自故乡的神秘信号。','一场暴雨封锁了港口，失踪多年的电台主持人再次出现在午夜广播里。','一名旅人带着失落的星图，独自踏入无人归来的沙海。','暑假最后一天，两个少年搭上了开往昨天的海边列车。','一份匿名名单，让隐退多年的调查员再次走入城市的暗面。','跟随鲸群穿越寒暖洋流，聆听海面之下的声音。','一纸旧约，让久别的师兄弟重逢于竹海深处。','最后一圈，车手必须在冠军和队友之间做出选择。','两位陌生人沿着旧信上的地址，走遍了黄昏中的巴黎。','极夜来临之前，科考站收到了一封来自未来的求救信。']
const virtual=!location.pathname.endsWith('portrait.html')
const orient=matchMedia('(orientation: landscape)')
const movie=i=>virtual&&(i<9||i===19),idx=i=>i===19?9:i
function poster(i,wide=orient.matches){
 if(i===0||i===3)return wide?i+'.webp':'art/'+i+'-p.png'
 return 'art/'+i+(wide?'-w':'-p')+'.svg'
}
const names='空枪 蜘蛛侠：崭新之日 八仙！ 火遮眼 浴血黑帮：不朽传奇 河狸变身计划 镖人：风起大漠 东北警察故事3 捕风追影 三体 唐朝诡事录 士兵突击 唐朝诡事录之西行 大江大河 武林外传 剑来 雾山五行 爱情公寓 遮天 尖峰时刻 人民的名义 漫长的季节 极限挑战 黑夜告白'.split(' '),year=i=>movie(i)?2026:i<9?2026:[2023,2022,2006,2024,2018,2006,2024,2020,2009,2023,1998,2017,2023,2015,2026][i-9]
const films=[0,1,2,3,4,5,6,7,8],tv=[9,10,11,12,13,14,15,16,17],hist=[11,15,19,14,20,21,22],slides=virtual?[0,3,2,1,4,5,6,7,8]:[23,0,9,11,15,6,4,2,10],art=i=>movie(i)?poster(i,false):i<19?'p'+i+'.webp':i==19?'rush.webp':i==23?'night.webp':'h'+hist.indexOf(i)+'.webp'
if(virtual){films.push(19);films.forEach(i=>names[i]=titles[idx(i)])}
const paths={back:'M15 4L7 12L15 20',next:'M9 4L17 12L9 20',search:'M17 17L22 22 M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10',user:'M23 12A11 11 0 1 0 1 12A11 11 0 1 0 23 12M16 9A4 4 0 1 1 8 9A4 4 0 1 1 16 9M5 19Q12 11 19 19Q12 25 5 19',drive:'M2 13L5 5Q6 3 8 3H16Q18 3 19 5L22 13ZM5 15H19A3 3 0 0 1 19 22H5A3 3 0 0 1 5 15M20 18.5A1.5 1.5 0 1 1 17 18.5A1.5 1.5 0 1 1 20 18.5',gear:'M10 1H14L15 4L18 5L21 4L23 8L20 10V14L23 16L21 20L18 19L15 20L14 23H10L9 20L6 19L3 20L1 16L4 14V10L1 8L3 4L6 5L9 4ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',add:'M2 12L6 4H18L22 13V19H13M3 13H21M6 14V22M2 18H10M17 16H18',play:'M5 3L21 12L5 21Z',heart:'M12 22C-12 7 7 -3 12 6C17 -3 36 7 12 22Z',list:'M4 6H20V21H4ZM6 3H18M8 1H16M9 13H15M12 10V16',sort:'M2 6H22M5 12H19M8 18H16',expand:'M5 2H19Q22 2 22 5V19Q22 22 19 22H5Q2 22 2 19V5Q2 2 5 2M8 16L16 8M9 8H16V15',tune:'M2 5H14M19 5H22M2 12H6M11 12H22M2 19H13M18 19H22M14 3H19V7H14ZM6 10H11V14H6ZM13 17H18V21H13Z',video:'M2 4H22V20H2ZM10 9L15 12L10 15Z',hand:'M6 14L3 11Q0 11 2 15L9 22H17Q22 21 21 14L19 9Q17 7 16 10L14 8Q12 7 12 10L8 2Q5 1 5 4L9 15',sub:'M2 5H16M2 5V20H22V10M7 10H16L12 13V17H10M7 14H17M20 1V7M17 4H23',switch:'M8 9L12 5L16 9M8 15L12 19L16 15'}
function icon(n,fill=['drive','user','gear','play'].includes(n)){return '<svg viewBox="0 0 24 24" stroke="currentColor" fill="'+(fill?'currentColor':'none')+'" fill-rule="evenodd" stroke-width="'+(fill?0:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const btn=(a,l,c='')=>'<button class="'+c+'" onclick="'+a+'">'+l+'</button>',orb=(a,n,label)=>'<button class="orb" aria-label="'+label+'" onclick="'+a+'">'+icon(n)+'</button>',img=(url,alt='')=>'<img draggable="false" src="'+url+'" alt="'+alt+'">',info=()=>btn('feedback()','<i>i</i> 问题反馈','info'),back=()=>orb('go(tab)','back','返回'),cap=(n,l)=>btn('go('+n+')',l+icon('next'),'cap')
let tab=0,pg=0,slide=0,day=2,range=0,sort=0,target,active,playing,interval,drag,closing=false,queue=restore('queue',[0,9,6,2,3,8]),fav=restore('faves',[0,9]),saved=restore('times',{})
function dock(){if(pg>3){foot.className='hidden';return}foot.className='';foot.style.setProperty('--tab',tab);if(!$('.dock'))foot.innerHTML='<div class="dock">'+['发现','我的','资源库','设置'].map((n,i)=>btn('go('+i+')',(i?icon(['','user','drive','gear'][i]):'<span class="robot">🤖</span>')+n)).join('')+'</div><span></span>';foot.lastElementChild.remove();foot.insertAdjacentHTML('beforeend',tab==2?orb('editServer()','add','添加资源'):orb('go(7)','search','搜索'));foot.querySelector('.info')?.remove();if(tab>=2)foot.insertAdjacentHTML('afterbegin',info());foot.querySelectorAll('.dock button').forEach((b,i)=>b.classList.toggle('active',tab==i))}
function grid(ids,mini=false){return '<div class="wall '+(mini?'shelf':'')+'">'+ids.map(i=>btn('openFilm('+i+',this)',img(art(i),names[i])+(mini?'':'<b>'+names[i]+'</b><small>'+year(i)+'</small>'),'poster')).join('')+'</div>'}
function topBar(title){return '<div class="top">'+back()+'<strong>'+title+'</strong></div>'}
function go(n){pg=n;if(n<4)tab=n;dock();scrollTo(0,0);main.style.animation='none';void main.offsetHeight;main.style.animation='';document.title='映屿 · '+['发现','我的','资源库','设置','电影','电视剧','继续观看','搜索','待看','收藏'][n]
if(!n){main.innerHTML='<div class="banner"></div>'+cap(6,'继续观看')+'<div class="rail">'+hist.slice(0,6).map((i,j)=>btn('openFilm('+i+',this)',img(movie(i)?poster(i,true):'h'+j+'.webp')+'<div class="row"><b>'+names[i]+'</b><small>'+['第 1 季 · 第 24 集','第 1 季 · 第 1 集','电影','第 1 季 · 第 1 集','第 1 季 · 第 5 集','第 1 季 · 第 7 集'][j]+'</small></div><small>'+['3小时前','4小时前','4小时前','2天前','2天前','2天前'][j]+'</small>','resume')).join('')+'</div>'+cap(5,'电视剧')+grid([9,11,13,15,10,12,14,16],true)+cap(4,'电影')+grid(virtual?films:[0,2,4,6,1,3,5,7],true);banner(slide)}
if(n==1)mine()
if(n==2)servers()
if(n==3)settings()
if([4,5,8,9].includes(n)){let ids=[...(n==4?films:n==5?tv:n==8?queue:fav)];if(sort)ids.sort((a,b)=>sort==1?year(a)-year(b):names[a].localeCompare(names[b],'zh'));main.innerHTML=topBar(({4:'电影',5:'电视剧',8:'待看',9:'收藏'})[n])+(ids.length?grid(ids):'暂时没有影片')+'<div class="fog"></div>'+orb('sorting()','sort','排序').replace('class="orb','class="orb filter')}
if(n==6)main.innerHTML=topBar('继续观看')+'<div class="history">'+hist.map((i,j)=>btn('openFilm('+i+',this)',img(movie(i)?poster(i,true):'h'+j+'.webp')+'<span><span class="row"><b>'+names[i]+'</b>'+(j&&!movie(i)?img('l'+j+'.webp'):'')+'</span><small>'+['3小时前','4小时前','4小时前','2天前','2天前','2天前','4天前'][j]+(j?' · Drivemby':'')+'</small><small>'+(j==2?'01:37:00':'第 1 季 集 '+[24,1,0,1,5,7,2][j]+'/'+[30,26,1,81,52,12,12][j]+' · 剧集')+'</small>'+(j==2?'':'<progress value="'+[80,4,0,1,10,58,16][j]+'" max="100"></progress>')+'</span>','entry')).join('')+'</div>'
if(n==7){main.innerHTML=topBar('搜索')+'<input id="query" placeholder="搜索电影、电视剧" style="width:100%;background:var(--glass);border-radius:16px;padding:15px;margin-bottom:22px"><div id="results"></div>';let q=$('#query');q.oninput=()=>{$('#results').innerHTML=grid(names.map((_,i)=>i).filter(i=>names[i].includes(q.value.trim()))) };q.oninput();q.focus()}}
function ratings(i){return '<div class="ratings"><span><i>IMDb</i> '+(i==23?'8.3':'7.0')+'</span><span><b>TMDB</b> '+(i==23?'7.7':'6.7')+'</span><span style="color:#bb49a6">◉</span> '+(i==23?'7.5':'7.3')+' <span style="background:#008521;color:white">豆</span></div>'}
const meta=i=>movie(i)?year(i)+' 年 · '+genres[idx(i)]+' · '+times[idx(i)]+' 分钟':i==0?'2026年8月19日 · 中国大陆 / 香港 · 2小时40分钟':i==23?'中国大陆 · 悬疑 犯罪 · 2026-04-26 · 28 集':year(i)+' 年 · '+(i<9||i==19?'电影':'电视剧')
const synopsis=i=>movie(i)?desc[idx(i)]:i==0?'「空枪」20 世纪 90 年代初的香港，打工仔万梓强一心渴望改变命运，在结识空姐骆嘉苑后，两人决定铤而走险，联手实施了一场巨额劫案。':i==23?'「黑夜告白」1997 年，元龙里小区，一对父女在电梯口离奇消失。两代刑警接力追寻，跨越岁月揭开失踪案背后的秘密。':i==9?'「三体」一连串科学界的反常事件，让纳米科学家汪淼和警官史强走进了神秘的三体世界。':'「'+names[i]+'」 · '+meta(i)+' · Drivemby'
function pager(n,v,f){return '<div class="pager">'+arr(n,i=>'<button aria-label="第 '+(i+1)+' 页" class="'+(v==i?'chosen':'')+'" onclick="'+f+'('+i+')"></button>')+'</div>'}
function posterPage(k){let page=(k+9)%9,i=slides[page],src=movie(i)?poster(i):i==0?(!location.pathname.endsWith('portrait.html')?'gun.webp':'gunfull.webp'):art(i);return {src,html:btn('openFilm('+i+',this)',img(src,names[i])+(movie(i)?'<strong class=filmname>'+names[i]+'</strong>':'')+'<div>'+meta(i)+'</div><p>'+synopsis(i)+'</p>'+ratings(i),'feature')}}
function banner(k){
 const b=$('.banner')
 if(!b)return
 slide=(k+9)%9
 const {src,html}=posterPage(slide)
 b.style.setProperty('--pic','url('+src+')')
 b.innerHTML=html+pager(9,slide,'banner')
}
let sx;main.ontouchstart=e=>sx=e.touches[0].clientX;main.ontouchend=e=>{let dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>48){if(!window.followBanner&&e.target.closest('.banner'))banner(slide-Math.sign(dx));if(e.target.closest('#daily'))daily((range+3-Math.sign(dx))%3)}}
function panel(title,content){S.innerHTML='<div class="row"><h2>'+title+'</h2>'+btn('S.close()','✕','orb')+'</div>'+content;if(!S.open)S.showModal()}
function options(t,labels,acts){panel(t,labels.map((x,i)=>btn('S.close();'+acts[i],x+icon('next'),'pref')).join(''))}
function sorting(){options('排序',['默认顺序','上映年份','片名'],[0,1,2].map(i=>'sort='+i+';go(pg)'))}
function feedback(){panel('问题反馈','<textarea rows="4" placeholder="描述遇到的问题"></textarea>'+btn('store.draft=$(&quot;textarea&quot;).value;S.close()','保存本地草稿','glass'));$('textarea').value=store.draft||''}
function editServer(){panel('媒体服务器','<input placeholder="服务器名称" maxlength="32"><small>仅用于原型展示，不会连接服务器。</small><br><br>'+btn('store.server=S.querySelector(&quot;input&quot;).value;S.close();go(2)','保存','glass'));S.querySelector('input').value=store.server||'Drivemby'}
function servers(){main.innerHTML='<div class="server"><div class="top" style="justify-content:end">'+btn('editServer()','编辑','glass')+'</div><h1>资源库</h1><div class="label">　媒体服务器　⇅</div>'+btn('options(&quot;媒体库&quot;,[&quot;电影&quot;,&quot;电视剧&quot;],[&quot;go(4)&quot;,&quot;go(5)&quot;])','<div class="row">'+icon('drive')+'<span class="green">●</span></div><span id="serverName"></span><small>主线路<br>电影:137　剧集:49</small>','box')+'</div>';$('#serverName').textContent=store.server||'Drivemby'}
function stripe(a,c){return '<div class="stripe">'+a.map((v,i)=>'<i style="flex:'+v+';background:'+c[i]+'"></i>').join('')+'</div>'}
const colors=['#6155f6','#ff9228','#0090ff','#31c56c','#0bbdd9','#96959a'],prefs=['播放','音画','操控','AI 字幕','数据与资源','模块','外观与交互','剧集提醒','iCloud 同步','Trakt']
function settings(){main.innerHTML='<div class="settings"><h1>设置</h1><div class="tile"><div class="row"><span class="mut">空间占用</span><b>1.74 GB</b></div>'+stripe([74,20,1.5,1.5,.4,1.6],colors)+'<div class="row" style="font-size:12px;gap:2px">'+['视频','图片','资源库','下载','AI 模型','其他'].map((n,i)=>'<span><b style="color:'+colors[i]+'">●</b> '+n+'</span>').join('')+'</div></div><div class="duo" style="margin-top:13px">'+[8,9].map(i=>btn('pref('+i+')',(i==8?'<svg viewBox="0 0 40 32" style="width:40px;height:32px;fill:#469ffe"><path d="M9 30C-3 30 -1 14 7 14Q9 6 14 9C18 -2 34 2 34 15C43 17 41 30 32 30Z"/></svg>':'<img src="trakt.webp" style="width:32px;display:inline;border-radius:8px">')+'<br><br><b>'+prefs[i]+'</b><br><span class="green">●</span> '+(i==8?'正常':'已连接'),'tile')).join('')+'</div><div class="label">播放体验</div><div class="tools">'+['tune','video','hand','sub'].map((p,i)=>btn('pref('+i+')',icon(p)+prefs[i],'tile')).join('')+'</div><div class="label">使用偏好</div><div class="tile" style="padding-block:0">'+[4,5,6,7].map(i=>btn('pref('+i+')',icon(['list','add','tune','sub'][i-4])+prefs[i]+icon('next'),'pref')).join('')+'</div></div>'}
function pref(i){let a=[['原速','1.25 倍','1.5 倍','2 倍'],['原画','1080P','720P'],['下拉关闭','仅按钮关闭'],['关闭','简体中文','英文'],['资源库','继续观看'],['电影','电视剧'],['浅色','深色'],['开启','关闭'],['同步正常 · 示例'],['已连接 · 示例']][i];options(prefs[i],a.map((x,k)=>x+(k==+(store['pref'+i]||0)?'　✓':'')),a.map((_,k)=>i==4?'go('+(k?6:2)+')':i==5?'go('+(4+k)+')':'savePref('+i+','+k+')'))}
function savePref(i,k){store['pref'+i]=k;document.body.classList.toggle('dark',store.pref6=='1')}
function chart(n){return '<div class="chart">'+arr(n,i=>{let v=n==31?([5,30,46,35,60,82,4,5,4,14,17,5,19,4,4,5,5,5,47,99,69,26,19,6,6,6,6,6,6,6,6][i]):n==7?[22,99,52,13,5,5,5][i]:n==24?({8:36,9:92,12:56}[i]||5):i==18?99:Math.abs(Math.sin(i*.43))**6*67+6;return '<i style="height:'+v+'%;background:'+(v==5?'#8884':n==31&&i%10==0?'#6954ff':'#ffb117')+'"></i>'})+'</div><div class="row"><small>'+(n==24?'00:00':n==7?'周日':'12/1')+'</small><small>'+(n==24?'12:00':n==7?'周三':'12/15')+'</small><small>'+(n==24?'24:00':n==7?'周六':'12/31')+'</small></div>'}
function daily(r){range=r;let v=[[[1.3,0,3],[2,1,2],[2.6,1,6],[0,0,0],[0,0,0],[0,0,0],[0,0,0]][day],[9.5,4,12],[52.6,9,48]][r];$('#daily').innerHTML='<div class="box"><div class="row">'+[day==2?'今天':'当日','本周','本月'][r]+'<span>2026 年 12 月 '+(20+day)+' 日</span></div><div class="row" style="margin-top:12px"><div class="digits">'+v.map((x,i)=>x+'<small>'+['小时','部电影','集剧'][i]+'</small>').join('<br>')+'</div><div style="width:67%;opacity:'+(v[0]?1:0)+'">'+chart([24,7,31][r])+'</div></div></div>'+pager(3,r,'daily')}
function mine(){main.innerHTML='<div class="top">'+btn('options(&quot;默认环境&quot;,[&quot;资源库&quot;,&quot;设置&quot;],[&quot;go(2)&quot;,&quot;go(3)&quot;])',img('user.webp')+' 默认环境 '+icon('switch'))+btn('options(&quot;我的片单&quot;,[&quot;待看&quot;,&quot;收藏&quot;],[&quot;go(8)&quot;,&quot;go(9)&quot;])','编辑','glass')+'</div><div class="columns"><div class="group"><div class="dates">'+arr(7,i=>btn('day='+i+';mine()','<b>'+(20+i)+'</b><small>周'+'日一二三四五六'[i]+'</small>',day==i?'chosen':''))+btn('go(5)',icon('expand'))+'</div>'+(day==2?btn('openFilm(18,this)',img('p18.webp','遮天 S1 E195'),'today'):'<small>当日暂无更新</small>')+'<div id="daily"></div><div class="box">历史观看<div class="heat">'+arr(70,i=>'<i style="background:'+['#e8dfea','#cfc5ff','#8275f7','#6252f4'][i<16?0:'0000000000000000111111111211312000011012011011112212112311111111122311'[i]]+'"></i>')+'</div></div><div class="row">'+cap(8,'待看　'+queue.length)+btn('go(8)','•••')+'</div><div class="stack">'+queue.slice(0,3).reverse().map(i=>btn('openFilm('+i+',this)',img(art(i))+'<span><b>'+names[i]+'</b><br><small>'+(movie(i)?genres[idx(i)]+' · '+times[idx(i)]+' 分钟':i==0?'剧情，犯罪<br>2026-08-19 上映':year(i)+' 年')+'</small><br>ᵀᴹᴰᴮ 6.7　⭐ 7.0</span>','stub')).join('')+'</div></div><div class="group"><div class="pair">'+[fav,[11,15,19]].map((a,k)=>btn('go('+(k?6:9)+')','<div class="row"><strong>'+(k?24:fav.length)+'</strong><small>•••</small></div>'+(k?'在看':'收藏')+a.slice(0,3).map(i=>img(art(i))).join(''),'box coll')).join('')+'</div><div class="box"><div class="row">本月观看<span>十二月</span></div><span class="digits">52.6 小时</span> <span style="color:#ef4661">↓1.6 小时</span><p>🟠 剧集　🟣 电影</p>'+chart(31)+'<br>刷剧 TOP3'+['极限挑战','士兵突击','漫长的季节'].map((n,i)=>'<div class="rank"><span>'+n+'</span><i style="width:'+[56,23,7][i]+'%"></i>'+[28.8,11.9,3.4][i]+'h</div>').join('')+'</div><div class="box duo split"><div>类型分布<br><br><br><b style="font-size:36px">111</b> h<br><small>18 部电影 · 16 部剧</small></div><div><h2>真人秀 19%</h2>'+stripe([19,18,17,45],['#6555f8','#887bfa','#a69cfb','#cdc6fd'])+['真人秀 19%','剧情 18%','动作 17%','其他 45%'].map((x,i)=>'<div style="font-size:13px"><span style="color:#6455fb;opacity:'+(1-i*.22)+'">■</span> '+x+'</div>').join('')+'</div></div><div class="pair">'+arr(2,i=>'<div class="box trend"><div class="row"><h2>'+(i?'剧情':'真人秀')+'</h2><small style="color:'+(i?'#1cbd65':'#ef4661')+'">'+(i?'↑12':'↓4.7')+'小时</small></div><b>'+(i?37:42)+' 小时</b><svg viewBox="0 0 200 125"><path fill="#c7beff" stroke="#6355ff" stroke-width="2" d="M-2 130V'+(i?'35 Q80 145 202 33':'83 C78 80 64 -14 144 66 Q166 80 202 83')+'V130"/><circle cx="190" cy="'+(i?43:82)+'" r="7" fill="white" stroke="#6355ff" stroke-width="2"/></svg></div>')+'</div></div></div>';daily(range)}
function openFilm(i,el){active=i;target=el;D.showModal();renderFilm();fly(false);let a=el.getBoundingClientRect();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)D.animate([{clipPath:'inset('+a.top+'px '+(innerWidth-a.right)+'px '+(innerHeight-a.bottom)+'px '+a.left+'px round 17px)'},{clipPath:'inset(0px round 0px)'}],{duration:415,easing:'cubic-bezier(.21,.8,.2,1)'})}
function actions(){return btn('play()',icon('play')+(saved[active]?'继续播放':'播放'))+'<span class="glass">'+btn('toggle(0)',queue.includes(active)?icon('list').replace('M12 10V16',''):icon('list'))+btn('toggle(1)',icon('heart',fav.includes(active)))+'</span>'+btn('more()','•••','orb')}
function toggle(k){let a=k?fav:queue,i=a.indexOf(active);if(i<0)a.unshift(active);else a.splice(i,1);store[k?'faves':'queue']=JSON.stringify(a);$('.buttons').innerHTML=actions();let t=document.createElement('div');t.className='toast';t.textContent=(i<0?'已添加至':'已移出')+(k?'收藏':'待看');D.append(t);setTimeout(()=>t.remove(),1250)}
function more(){options(names[active],['待看','收藏','问题反馈'],['toggle(0)','toggle(1)','feedback()'])}
function renderFilm(){let i=active;D.innerHTML='<div class="stage"><div class="handle"></div>'+orb('leave()','back','返回').replace('class="orb','class="orb back')+'<img class="cover" draggable="false" src="'+(movie(i)?poster(i):i==0?(!location.pathname.endsWith('portrait.html')?'gun.webp':'gunfull.webp'):art(i))+'"><div class="details">'+((i==0&&!virtual)||i==23?'':'<h1>'+names[i]+'</h1>')+meta(i)+'<div class="buttons">'+actions()+'</div><p class="syn" onclick="this.style.display=this.style.display?null:&quot;block&quot;">'+synopsis(i)+'</p>'+ratings(i)+(i>=9&&i!=19?'<div class="source"><h2>第 1 季</h2><div class="rail">'+arr(12,k=>btn('play('+(k+1)+')','第 '+(k+1)+' 集')).replaceAll('<button','<button style="flex:none"')+'</div></div>':'')+'<div class="source"><h2>播放资源：　　4K</h2>'+btn('play()','<span><b>115 网盘</b><br><small>▤ 24.66 GB</small><br>◗ Drivemby</span>')+'</div></div>'+info()+'</div>';D.scrollTop=0}
function leave(){if(closing)return;if(typeof stopEntry==="function")stopEntry();if($('.demo')){clearInterval(interval);renderFilm();return}closing=true;if(!D.style.transform)fly(true);let a=target.getBoundingClientRect();D.animate([{clipPath:'inset(0px round 0px)',transform:D.style.transform||'none'},{clipPath:'inset('+a.top+'px '+(innerWidth-a.right)+'px '+(innerHeight-a.bottom)+'px '+a.left+'px round 16px)',transform:'none'}],{duration:310,easing:'ease-in-out'}).onfinish=()=>{D.close();D.style.transform='';D.innerHTML='';closing=false;if(pg==1&&!document.querySelector("#watchlist"))mine();if(pg==8||pg==9)go(pg)}}
D.onpointerdown=e=>{if(!closing&&store.pref2!='1'&&e.target.closest('.cover,.handle')&&!D.scrollTop)drag=e.clientY}
D.onpointermove=e=>{if(drag==null)return;let d=Math.max(0,e.clientY-drag);if(d>5)D.setPointerCapture(e.pointerId);D.style.transform='translateY('+d*.7+'px) scale('+(1-Math.min(d/1400,.21))+')'}
D.onpointerup=D.onpointercancel=e=>{if(drag==null)return;let d=e.clientY-drag;drag=null;if(d>90)leave();else{D.animate([{transform:D.style.transform},{transform:'none'}],{duration:360,easing:'cubic-bezier(.24,1.35,.3,1)'});D.style.transform=''}}
function play(ep){let key=active+'-'+(ep||0),end=movie(active)?times[idx(active)]*60:active==0?9600:ep?2700:5820;D.innerHTML='<div class="demo" style="background-image:url('+(movie(active)?poster(active):art(active))+')">'+orb('leave()','back','返回').replace('class="orb','class="orb back')+'<div class="row">'+btn('pauseDemo()','Ⅱ','glass')+'<span>'+names[active]+(ep?' 第 '+ep+' 集':'')+' · 播放演示</span><span id="clock"></span></div><input type="range" min="0" max="'+end+'" value="'+(saved[key]||0)+'"></div>';clearInterval(interval)
  D.scrollTop=0
  playing=true
  const r=D.querySelector('input')
  const button=D.querySelector('.demo .glass')
  r.setAttribute('aria-label','播放进度')
  const format=n=>new Date(n*1000).toISOString().slice(11,19)
  if(+r.value>=end) r.value=0
  function sync(){
    const pos=+r.value
    if(pos>=end) playing=false
    saved[key]=saved[active]=pos
    store.times=JSON.stringify(saved)
    $('#clock').textContent=format(pos)
    r.setAttribute('aria-valuetext',format(pos)+' / '+format(end))
    button.textContent=playing?'Ⅱ':'▶'
    button.setAttribute('aria-label',playing?'暂停':pos>=end?'重新播放':'继续播放')
  }
  r.oninput=sync
  sync()
  interval=setInterval(()=>{
    if(playing){r.value=+r.value+1;sync()}
  },1000/([1,1.25,1.5,2][store.pref0]||1))
}
function pauseDemo(){
  const r=D.querySelector('.demo input')
  if(!r)return
  if(+r.value>=+r.max)r.value=0
  playing=!playing
  r.oninput()
}
document.addEventListener('keydown',e=>{
  const r=D.querySelector('.demo input')
  if(!r||!D.open||S.open||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.code==='Space' && !e.target.closest('button')){
    e.preventDefault()
    if(!e.repeat)pauseDemo()
  }else if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    r.value=+r.value+(e.key==='ArrowRight'?10:-10)
    r.oninput()
  }
})
D.oncancel=e=>{e.preventDefault();leave()};document.onkeydown=e=>{if(!D.open&&!S.open){if(e.key=='Escape')go(tab);if(!pg&&['ArrowLeft','ArrowRight'].includes(e.key))banner(slide+(e.key=='ArrowLeft'?-1:1))}}
document.body.classList.toggle('dark',store.pref6=='1');
function fly(reverse){
 let im=target.querySelector('img'),cover=$('.cover')
 if(!im||!cover||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const frame=e=>{let r=e.getBoundingClientRect();return {left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'}}
 let layer=im.cloneNode();layer.style.cssText='position:fixed;pointer-events:none;z-index:7;object-fit:cover'
 let steps=[{...frame(im),opacity:1,borderRadius:'14px'},{...frame(cover),opacity:0,borderRadius:'0px'}]
 D.append(layer);layer.animate(reverse?steps.reverse():steps,{duration:reverse?300:410,easing:'cubic-bezier(.21,.8,.2,1)'}).onfinish=()=>layer.remove()
}
const statusArt='<span>16:4<em style="font-style:normal;margin-left:-5px">0</em><svg viewBox="0 0 20 20" fill="currentColor"><path d="M6 4Q12 -1 15 7L16 14ZM3 5L15 17H2L4 12ZM8 18H12Q10 21 8 18"/><path d="M2 2L18 18" stroke="currentColor" stroke-width="2"/></svg></span><svg viewBox="0 0 90 20" fill="currentColor"><path d="M1 10h3v7H1zM6 7h3v10H6zM11 4h3v13h-3zM16 1h3v16h-3zM30 7Q39 -1 48 7L46 9Q39 3 32 9ZM34 11Q39 6 44 11L42 13Q39 10 36 13ZM37 15Q39 13 41 15L39 18Z"/><rect x="60" y="3" width="27" height="14" rx="4" opacity=".3"/><rect x="60" y="3" width="23" height="14" rx="4"/><rect x="88" y="7" width="2" height="6" rx="1"/></svg>'
let moving=false
const oldGo=go,oldFilm=renderFilm,oldLeave=leave,oldMine=mine
function inform(i){if(!moving&&i!=null)parent.postMessage({ref:i},location.origin)}
go=n=>{oldGo(n);document.body.dataset.p=n;$('#status').innerHTML=statusArt;$('#status em').textContent=n==6?4:n==1?0:1;$('#status').style.color=n==0?'white':'';inform([9,6,4,5,1,3,2][n]);if(n==3){let cloud=$('.settings .duo svg');if(cloud)cloud.outerHTML='<img style="width:38px;display:inline;mix-blend-mode:multiply" src="cloud.webp">'};onScroll()}
renderFilm=()=>{oldFilm();if(movie(active)){
 const stage=D.querySelector('.stage');stage.classList.add('fiction')
 stage.querySelector('.details').append(stage.querySelector('.info'))
 stage.querySelector('.cover').alt=names[active]
 stage.querySelector('.details h1').insertAdjacentHTML('afterend',btn('inspectPoster(orient.matches)','查看海报','artview'))
}if(!virtual&&active==0)D.querySelector('.stage').classList.add('gun');D.insertAdjacentHTML('beforeend','<div class="status">'+statusArt+'</div>');D.querySelector('em').textContent=1;if(active==0)inform(0)}
leave=()=>{oldLeave();if(closing)setTimeout(()=>inform([9,6,4,5,1,3,2][pg]),330)}
function onScroll(){document.body.classList.toggle('scrolled',scrollY>160);if(pg==0)$('#status').style.color=scrollY>480?'black':'white';if(pg==1&&!D.open){if(scrollY>310&&!foot.querySelector('.info'))foot.insertAdjacentHTML('afterbegin',info());if(scrollY<=310)foot.querySelector('.info')?.remove();let y=$('.stack').getBoundingClientRect().top;document.body.dataset.tone=scrollY<100||y>520?'today':y>-310?'tickets':'stats';inform(y>520?6:y>-310?8:7)}}
onscroll=onScroll
function show(i){moving=true;if(S.open)S.close();clearInterval(interval);if(D.open){D.close();D.innerHTML='';D.style.transform=''}closing=false;day=2;range=0;sort=0;slide=0;tab=0;go([4,4,6,5,2,3,1,1,1,0][i]);void main.offsetHeight;main.style.animation='none';if(i==0)openFilm(0,$('.poster'));if(i==8||i==7){let el=$(i==8?'.stack':'.split');scrollTo(0,el.getBoundingClientRect().top-(i==8?172:324))}moving=false}
onmessage=e=>{if(e.source==parent&&e.origin==location.origin&&Number.isInteger(e.data.page))show(e.data.page)}
if(location.pathname.endsWith('portrait.html'))show(6);else go(new URLSearchParams(location.search).has('movies')?4:1)

orient.addEventListener('change',()=>{
 if(!virtual)return
 if(D.open&&movie(active)&&D.querySelector('.cover'))D.querySelector('.cover').src=poster(active)
 if(!pg)banner(slide)
})
function inspectPoster(wide){
 let view=$('#artwork')
 if(!view){
  view=document.createElement('dialog');view.id='artwork';document.body.append(view)
  view.innerHTML='<img><nav>'+btn('inspectPoster(false)','竖版')+btn('inspectPoster(true)','横版')+btn('this.closest("dialog").close()','关闭')+'</nav>'
 }
 const pic=view.querySelector('img')
 pic.src=poster(active,wide);pic.alt=names[active]+(wide?'横版':'竖版')
 view.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('selected',i===Number(wide)))
 if(!view.open)view.showModal()
}
