document.addEventListener('pointerdown',e=>{
 const g=e.target.closest('.dock,.orb,.glass,.info')
 if(g)g.style.setProperty('--shine',100*(e.clientX-g.getBoundingClientRect().left)/g.offsetWidth+'%')
})
const review=location.search==='?review',legacy=openFilm
let tracks=[]
openFilm=function(i,el){
 const im=el.querySelector('img')
 if(!im)return legacy(i,el)
 const r=im.getBoundingClientRect()
 stopEntry();active=i;target=el;D.showModal();renderFilm();D.scrollTop=0
 if(!review&&matchMedia('(prefers-reduced-motion:reduce)').matches)return
 tracks=[]
 function run(node,frames,duration,delay=0){
 const a=node.animate(frames,{duration,delay,fill:'backwards'})
 if(!review && node===D){a.id='film-enter'}
 if(review){a.pause();a.effect.updateTiming({fill:'both'});tracks.push(a)}
 }
 const w=D.clientWidth,h=D.clientHeight,s=r.width/w
 // Separate the expanding surface from the later fullscreen handoff.
 const radius=Math.min(84,Math.min(w,h)*.166)
 const startRadius=parseFloat(getComputedStyle(im).borderTopLeftRadius)||14
 const shelf=!!el.closest('.shelf'), reveal=shelf?800:883, settle=500
 const path=[[0,0,0],[33,.18,.64],[66,.47,.95],[100,.63,1],[117,.77,1],
 [150,.86,1],[183,.903,1],[216,.936,1],[250,.957,1],[283,.975,1],
 [317,.986,1],[350,.992,1],[383,.996,1],[433,.999,1],[settle,1,1]]
 // Translate around the native center so an interrupted drag keeps its pivot.
 run(D,path.map(([ms,p,opacity])=>{
   const k=s+(1-s)*p
   const x=r.left*(1-p)-w*(1-k)/2
   const y=r.top*(1-p**1.5)-h*(1-k)/2
   return {offset:ms/settle,opacity,transform:'translate('+x+'px,'+y+'px) scale('+k+')'}
 }),shelf?340:settle)
 const mask=path.map(([ms,p])=>{
   const k=s+(1-s)*p
   const corner=(startRadius+(radius-startRadius)*p)/k
   const bottom=Math.max(0,h-r.height/s)*(1-p)**4
   return {offset:ms/reveal,clipPath:'inset(0 0 '+bottom+'px 0 round '+corner+'px)'}
 })
 // Keep the curve until the final recorded frame, then release the mask.
 mask.push({offset:1,clipPath:'inset(0 0 0px 0 round 0px)'})
 mask[mask.length-2].easing='steps(1,end)'
 run(D,mask,reveal)
 if(D.querySelector('.status'))run(D.querySelector('.status'),[{opacity:0},{opacity:1}],100,433)
 run(D.querySelector('.details'),[{opacity:.12},{opacity:.55,offset:.55},{opacity:1}],190)
 if(i===0&&!virtual){
 const cover=D.querySelector('.cover'),veil=document.createElement('div')
 veil.style.cssText='pointer-events:none;position:absolute;background:radial-gradient(ellipse closest-side,#181111 58%,transparent);opacity:0'
 cover.after(veil)
 function place(){let height=cover.offsetHeight;Object.assign(veil.style,{left:cover.offsetLeft+cover.offsetWidth*.106+'px',width:cover.offsetWidth*.788+'px',top:cover.offsetTop+height*.716+'px',height:height*.355+'px'})}
 place();cover.addEventListener('load',place,{once:true})
 run(veil,[{opacity:1},{opacity:0}],155,shelf?102:410)
 }
}
if(review)window.prepare=async()=>{
 show(1);await document.fonts.ready;await document.querySelector('.poster img').decode()
 openFilm(0,document.querySelector('.poster'));await D.querySelector('.cover').decode()
 return ms=>tracks.forEach(a=>a.currentTime=Math.max(0,ms-317))
}

function stopEntry(){for(const a of D.getAnimations())if(a.id==='film-enter')a.cancel()}
D.addEventListener('pointerdown',()=>{if(!review)stopEntry()},true)
D.addEventListener('close',()=>{if(!D.open)stopEntry()})
// The list sits above the existing page to preserve scroll and chart state.
const navigate=go
go=function(n){if(n===8&&pg===1&&!document.querySelector('#watchlist')){watchlist(false);return}navigate(n)}
function watchlist(preview){
 const root=document.createElement('div'),source=document.activeElement
 root.id='watchlist';root.setAttribute('role','dialog');root.setAttribute('aria-label','待看')
 root.innerHTML='<header>'+orb('dismissQueue()','back','返回')+'待看</header><section></section>'
 document.body.append(root)
 document.body.classList.add('queueOpen')
 const list=root.querySelector('section'),backBtn=root.querySelector('button')
 function refresh(){
 const ids=preview?[2,0,6,9,13,11,10,15,14,7]:queue
 list.innerHTML=ids.map(i=>btn('openFilm('+i+',this)',img(art(i),names[i])+'<span>'+names[i]+'<small>'+meta(i)+'</small><small>'+synopsis(i)+'</small></span>','item')).join('')||'<p>暂无待看影片</p>'
 }
 refresh()
 const calm=!preview&&matchMedia('(prefers-reduced-motion:reduce)').matches
 const surface=[root,main,foot],start=[0,.24,.28,.4,.58,.78,.94,1],dist=[100,71,60,33,12,4,1,0]
 function frames(j){return start.map((offset,k)=>({offset,transform:'translateX('+(j?(dist[k]-100)*.28:dist[k])+'%)'}))}
 const anim=surface.map((el,j)=>el.animate(frames(j),{duration:calm?1:350,fill:'both'}))
 function set(ms){anim.forEach(a=>{a.pause();a.currentTime=ms})}
 function progress(d){
 const k=dist.findIndex(v=>v<=d)
 return k<=0?0:350*(start[k-1]+(start[k]-start[k-1])*(dist[k-1]-d)/(dist[k-1]-dist[k]))
 }
 function retreat(t){return 100*(1-Math.pow(1-Math.min(1,t),2.2))}
 if(preview){
 set(0)
 return time=>{
 let ms=Math.min(350,Math.max(0,time-183))
 if(time>1960)ms=progress(retreat((time-1960)/170))
 set(ms)
 const t=Math.min(1,Math.max(0,(time-790)/490))
 root.scrollTop=320*(1-(1-t)**3)
 }
 }
 main.inert=foot.inert=true
 backBtn.focus({preventScroll:true})
 let closingList=false,dragX=null,dirty=false
 const changed=()=>{dirty=true;refresh()}
 D.addEventListener('close',changed)
 function finish(){
 anim.forEach(a=>a.cancel());root.remove();main.inert=foot.inert=false
 document.body.classList.remove('queueOpen')
 D.removeEventListener('close',changed);document.removeEventListener('keydown',key,true)
 if(dirty)mine()
 source?.focus({preventScroll:true})
 }
 function exit(){
 if(closingList)return
 closingList=true
 if(calm){finish();return}
 const initial=anim[0].currentTime
 const begun=performance.now()
 function step(now){
 const t=Math.max(0,(now-begun)/170)
 if(t>=1){finish();return}
 set(progress(retreat(t))*initial/350)
 requestAnimationFrame(step)
 }
 requestAnimationFrame(step)
 }
 window.dismissQueue=exit
 function key(e){if(e.key==='Escape'&&!D.open&&!S.open){e.preventDefault();e.stopPropagation();exit()}}
 document.addEventListener('keydown',key,true)
 root.onpointerdown=e=>{if(e.clientX<42&&!closingList&&!calm&&e.isPrimary)dragX=e.clientX}
 root.onpointermove=e=>{
 if(dragX==null||closingList)return
 const dx=e.clientX-dragX
 if(dx<5&&!root.hasPointerCapture(e.pointerId))return
 root.setPointerCapture(e.pointerId)
 const d=Math.max(.1,Math.min(99.9,dx/innerWidth*100))
 set(progress(d))
 }
 root.onpointerup=root.onpointercancel=e=>{
 if(dragX===null||closingList)return
 const done=e.type==='pointerup'&&e.clientX-dragX>innerWidth*.27
 dragX=null
 if(done)exit();else anim.forEach(a=>a.play())
 }
}
if(location.search==='?queue')window.prepare=async()=>{
 show(6);await document.fonts.ready
 scrollTo(0,$('.stack').getBoundingClientRect().top-innerHeight*.525)
 onScroll()
 return watchlist(true)
}
