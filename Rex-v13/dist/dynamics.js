const scene=new URLSearchParams(location.search).get('scene'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let timeline=[],clock=0
function animateUI(el,frames,duration,delay=0,easing='linear'){
 const a=el.animate(frames,{duration:reduce.matches&&!scene?1:duration,delay:reduce.matches&&!scene?0:delay,fill:scene?'both':'backwards',easing})
 if(scene){a.pause();timeline.push([a,clock])}
 return a
}
function done(a,cb){if(!scene)a.finished.then(cb,()=>{})}
function burst(k,adding){
 const b=D.querySelectorAll('.buttons .glass button')[k]
 if(!b)return
 const svg=b.querySelector('svg')
 if(!k)b.classList.toggle('queued',adding)
 animateUI(svg,[{transform:'scale(1)'},{transform:'scale(.77)',offset:.18},{transform:'scale(1.27)',offset:.47},{transform:'scale(.94)',offset:.76},{transform:'scale(1)'}],365)
 animateUI(b,[{background:'radial-gradient(circle,#fff0,transparent)'},{background:'radial-gradient(circle,#fff9,transparent)'},{background:'radial-gradient(circle,#fff0,transparent)'}],285)
 if(k||!adding||reduce.matches&&!scene)return
 const card=document.createElement('div')
 card.className='stub flying';card.innerHTML=img(art(active))+'<span><b>'+names[active]+'</b><br><small>'+meta(active)+'</small><br>★ 7.0</span>'
 D.append(card)
 const points=[[0,-50,-32,90,.97,0],[.14,-50,-7,90,.97,1],[.24,-50,7,90,.97,1],[.415,-50,11,90,.97,1],[.46,-50,13,66,.99,1],[.50,-50,17,21,1,1],[.55,-50,20,5,1,1],[.64,-50,29,-4,1,1],[.76,-50,43,-7,1,1],[.88,-50,65,-8,1,1],[1,-50,104,-10,.97,1]]
 const a=animateUI(card,points.map(([offset,x,y,angle,s,opacity])=>({offset,opacity,transform:'translate('+x+'%,'+y+'dvh) rotate('+angle+'deg) scale('+s+')'})),2080)
 done(a,()=>card.remove())
}
const saveToggle=toggle,baseRender=renderFilm
toggle=k=>{saveToggle(k);D.querySelectorAll('.toast').forEach(t=>t.remove());D.querySelector('.buttons .glass button')?.classList.toggle('queued',queue.includes(active));burst(k,(k?fav:queue).includes(active))}
renderFilm=()=>{
 baseRender()
 D.querySelector('.buttons .glass button')?.classList.toggle('queued',queue.includes(active))
 if(review)return
 const related=document.createElement('div');related.className='related'
 related.innerHTML='<h2>更多推荐</h2>'+grid((active<9||active===19?films:tv).filter(i=>i!==active).slice(0,6),true)
 related.querySelectorAll('button').forEach(b=>{const i=names.indexOf(b.querySelector('img').alt);b.onclick=()=>{active=i;renderFilm()}})
 D.querySelector('.details').append(related)
}
function depth(y){
 const pic=D.querySelector('.stage .cover')
 if(!pic||reduce.matches||innerWidth>=900&&innerWidth>innerHeight)return
 const f=Math.min(1,y/Math.max(1,pic.offsetHeight*.8))
 pic.style.transform='translateY('+Math.round(y*.23)+'px)'
 pic.style.opacity=1-f*.92
 const stage=D.querySelector('.stage')
 stage.style.backgroundColor='rgb('+[28+208*f,22+210*f,22+219*f].join(',')+')'
 stage.style.backgroundImage='none'
 stage.style.color=f>.61?'#141218':'white'
}
D.addEventListener('scroll',()=>depth(D.scrollTop))
D.addEventListener('close',()=>{for(const c of D.querySelectorAll('.flying'))c.remove()})
const normalPanel=panel
panel=(...args)=>{S.classList.remove('anchor');S.style.cssText='';normalPanel(...args)}
more=()=>{
 const b=D.querySelector('.buttons>.orb'),rect=b.getBoundingClientRect()
 options(names[active],[queue.includes(active)?'移出待看':'加入待看',fav.includes(active)?'取消收藏':'收藏','问题反馈'],['toggle(0)','toggle(1)','feedback()'])
 S.querySelector('.row').remove();S.classList.add('anchor')
 S.style.left=Math.max(8,rect.right-S.offsetWidth)+'px'
 S.style.top=Math.max(8,Math.min(rect.bottom-S.offsetHeight,innerHeight-S.offsetHeight-10))+'px'
 animateUI(S,[{transform:'scale(.11)',opacity:0,borderRadius:'55px'},{transform:'scale(1.035)',opacity:1,offset:.72},{transform:'scale(1)',opacity:1,borderRadius:'21px'}],300)
}
S.addEventListener('click',e=>{if(e.target===S&&S.classList.contains('anchor'))S.close()})
function shrink(){
 const r=(target.querySelector('img')||target).getBoundingClientRect()
 const w=D.clientWidth,h=D.clientHeight,k=r.width/w,dy=r.top-(h-h*k)/2,dx=r.left-(w-w*k)/2
 const start=D.style.transform||'translate(0px,0px) scale(1)'
 const last='translate('+dx+'px,'+dy+'px) scale('+k+')'
 const mid='translate(0px,0px) scale(.80)'
 const a=animateUI(D,[{transform:start,clipPath:'inset(0 0 0 0 round '+(D.style.borderRadius||'0px')+')',opacity:1},{transform:D.style.transform?(start):mid,clipPath:'inset(0 0 0 0 round 52px)',opacity:1,offset:D.style.transform?0:.42},{transform:last,clipPath:'inset(0 0 '+Math.max(0,h-r.height/k)+'px 0 round '+14/k+'px)',opacity:0}],246,0,'cubic-bezier(.34,.01,.32,1)')
 animateUI(D.querySelector('.details'),[{opacity:1},{opacity:0}],130)
 return a
}
const defaultLeave=leave
leave=()=>{
 if(closing)return
 if(D.querySelector('.demo')||!target?.isConnected||!D.querySelector('.cover'))return defaultLeave()
 closing=true;stopEntry();const a=shrink()
 done(a,()=>{D.close();D.style.cssText='';D.innerHTML='';closing=false;if(pg===1&&!$('#watchlist'))mine();if(pg===8||pg===9)go(pg);inform([9,6,4,5,1,3,2][pg])})
}
function snapshot(){
 const layer=document.createElement('div')
 layer.className='scene-copy';layer.style.background=getComputedStyle(document.body).background
 const copy=main.cloneNode(true);copy.style.animation='none';copy.style.marginTop=-scrollY+'px'
 if(pg===0)layer.style.background='#f0e8f3'
 layer.append(copy,foot.cloneNode(true));document.body.append(layer)
 return layer
}
function glide(layer,back=false){
 const frames=[0,.16,.31,.51,.74,1].map((offset,i)=>({offset,p:[0,.21,.65,.9,.985,1][i]}))
 const track=(el,values)=>{
 const a=animateUI(el,back?values.reverse().map(f=>({...f,offset:1-f.offset})):values,back?295:355)
 return a
 }
 const fore=back?layer:main,under=back?main:layer
 if(!back){layer.style.zIndex='0';layer.querySelector('footer')?.style.setProperty('display','flex')}
 main.style.animation='none';main.style.position='relative';main.style.zIndex=back?'0':'1'
 if(!back)main.style.background='linear-gradient(150deg,#f1eef9,#eddfef)'
 const a=track(fore,frames.map(({offset,p})=>({offset,transform:'translateX('+(100-p*100)+'%)',borderRadius:40*(1-p)+'px',overflow:'hidden'})))
 track(under,frames.map(({offset,p})=>({offset,transform:'translateX('+(-24*p)+'%)',opacity:1-p*.24})))
 done(a,()=>{layer.remove();main.style.background='';main.style.position='';main.style.zIndex=''})
}
function lens(old){
 const dockEl=$('.dock')
 if(!dockEl)return
 let el=dockEl.querySelector('.lens')
 if(!el){el=document.createElement('i');el.className='lens';dockEl.prepend(el)}
 if(old===tab)return
 const d=tab-old
 animateUI(el,[[0,0,1],[.19,.26,1.24],[.56,.93,1.08],[.75,1.035,.96],[1,1,1]].map(([offset,p,s])=>({offset,transform:'translateX('+100*(old+p*d)+'%) scaleX('+s+')'})),405)
}
lens(tab)
let originY=0
const routing=go
go=n=>{
 const old=pg,last=tab,opening=old===0&&[4,5,6].includes(n),back=[4,5,6].includes(old)&&n===0
 const useSlide=!moving&&(opening||back)&&!document.querySelector('.scene-copy')
 if(opening)originY=scrollY
 const layer=useSlide?snapshot():null
 routing(n)
 if(back)scrollTo(0,originY)
 if(layer)glide(layer,back)
 if(n<4){lens(last);if(old<4&&old!==n&&!moving){
 main.style.animation='none'
 animateUI(main,[{opacity:.15,transform:'translateY(9px)'},{opacity:1,transform:'none'}],250,0,'ease-out')
 }}
}
let lastY=0
function wash(y){
 if(pg!==0)return
 const b=$('.banner')
 if(!b)return
 const p=Math.min(1,y/Math.max(1,b.offsetHeight*.73))
 b.style.setProperty('--wash',1-p*.96)
 b.style.setProperty('--ink',p>.68?'#19171a':'white')
 document.body.classList.toggle('quiet',y>60&&y>lastY);lastY=y
}
window.addEventListener('scroll',()=>wash(scrollY))
const basicDaily=daily,basicBanner=banner
function swap(node,fn,direction){
 const prev=node.firstElementChild
 if(!prev||!direction){fn();return}
 const prior=prev.cloneNode(true);prior.querySelectorAll('.chart i').forEach(el=>el.style.animation='none')
 fn()
 const next=node.firstElementChild
 node.style.position='relative'
 Object.assign(prior.style,{position:'absolute',top:next.offsetTop+'px',left:next.offsetLeft+'px',width:next.offsetWidth+'px',margin:0,pointerEvents:'none',animation:'none'})
 node.append(prior);next.style.animation='none'
 const ease='cubic-bezier(.23,.78,.21,1)'
 const a=animateUI(prior,[{translate:'0px',opacity:1},{translate:-direction*108+'%',opacity:.18}],405,0,ease)
 animateUI(next,[{translate:direction*108+'%',opacity:.45},{translate:'0px',opacity:1}],405,0,ease)
 done(a,()=>prior.remove())
}
daily=r=>{
 const box=$('#daily')
 if(!box)return
 swap(box,()=>{
 basicDaily(r)
 if(r===2){
 const panel=box.firstElementChild
 panel.firstElementChild.innerHTML='最近 7 天 <span>观看趋势</span>'
 panel.lastElementChild.innerHTML='<svg class="trend" viewBox="0 0 340 100" preserveAspectRatio="none"><path d="M0 81 Q45 42 84 47 T160 31 T246 23 T340 42 V101H0Z"/></svg>'
 }
 box.querySelectorAll('.chart i').forEach((el,i)=>{el.style.animation='none';animateUI(el,[{transform:'scaleY(.04)'},{transform:'scaleY(1)'}],r===1?184:340,i*6,'ease-out')})
 },Math.sign(r-range))
}
banner=k=>{
 const b=$('.banner')
 if(!b)return
 swap(b,()=>basicBanner(k),Math.sign(k-slide))
 wash(scrollY)
}
if(scene)window.prepare=async()=>{
 await document.fonts.ready
 let seek=()=>{}
 const open=i=>{
 show(i===11||i===9?3:1)
 target=[...document.querySelectorAll('.poster')].find(b=>b.querySelector('img').alt===names[i])
 active=i;D.showModal();renderFilm()
 }
 const setupHome=y=>{
 show(9);scrollTo(0,y);wash(y)
 }
 const progress=(t,start,duration)=>1-Math.pow(1-Math.min(1,Math.max(0,(t-start)/duration)),3)
 if(['films','series','resume'].includes(scene)){
 setupHome(scene==='resume'?0:245)
 clock={films:248,series:433,resume:313}[scene]
 go({films:4,series:5,resume:6}[scene])
 }else if(scene==='stats'){
 show(6);scrollTo(0,Math.max(0,$('#daily').getBoundingClientRect().top-155))
 timeline.forEach(([a])=>a.finish());timeline=[]
 clock=205;daily(1)
 const first=timeline.splice(0)
 const box=$('#daily'),week=box.firstElementChild
 const old=box.lastElementChild
 if(old!==week&&old.classList.contains('box'))old.remove()
 clock=1075;daily(2)
 const later=timeline.splice(0)
 const trend=box.firstElementChild,copy=box.lastElementChild
 Object.assign(week.style,{position:'absolute',top:trend.offsetTop+'px',left:trend.offsetLeft+'px',width:trend.offsetWidth+'px',margin:0})
 box.append(week,old)
 const dots=box.querySelectorAll('.pager button')
 seek=t=>{
 dots.forEach((b,i)=>b.classList.toggle("chosen",i===(t<245?0:t<1130?1:2)))
 for(const n of [week,old])n.style.visibility=t<1075?'visible':'hidden'
 for(const n of [trend,copy])n.style.visibility=t>=1075?'visible':'hidden'
 for(const [a,start] of [...first,...later])a.currentTime=Math.max(0,t-start)
 }
 }else if(scene==='home'){
 setupHome(0);seek=t=>{let y=243*progress(t,310,590);scrollTo(0,y);wash(y)}
 }else if(scene==='tabs'){
 show(6);const layer=snapshot();timeline=[];clock=194;go(2)
 animateUI(layer,[{opacity:1},{opacity:0}],132)
 layer.querySelector('footer')?.remove()
 }else if(scene==='press'){
 setupHome(0);const b=[...document.querySelectorAll('.poster')].find(x=>x.querySelector('img').alt==='空枪');scrollTo(0,scrollY+b.getBoundingClientRect().top-410);wash(scrollY)
 animateUI(b,[{scale:'1'},{scale:'.95'},{scale:'1'}],210,335)
 openFilm(0,b)
 const entry=D.getAnimations({subtree:true})
 for(const a of entry){a.pause();a.effect.updateTiming({fill:'both'});timeline.push([a,444])}
 }else if(scene==='scroll'){
 open(9)
 seek=t=>{D.scrollTop=490*progress(t,275,440)+300*progress(t,1100,490);depth(D.scrollTop)}
 }else if(scene==='return'){
 open(0);clock=300;shrink()
 }else if(scene==='ticket'){
 open(11);clock=285;burst(0,true)
 clock=3560;burst(1,true)
 const heart=D.querySelectorAll('.buttons .glass svg')[1]
 seek=t=>heart.setAttribute('fill',t>=3560?'currentColor':'none')
 }else if(scene==='menu'){
 open(9);clock=200;more()
 clock=1490;animateUI(S,[{opacity:1},{opacity:0}],165)
 }
 await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})))
 return ms=>{for(const [a,start] of timeline)a.currentTime=Math.max(0,ms-start);seek(ms)}
}
