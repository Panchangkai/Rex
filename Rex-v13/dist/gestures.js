// Pointer coordinates use CSS pixels. Thresholds are provisional until device tests.
if(!scene){
 window.followBanner=true
 let pull,swipe,press,settling,rebound
 const velocity=(g,x,t)=>{
   const dt=t-g.t
   if(dt>0 && (x!==g.last || dt>75)){
     g.speed=(x-g.last)/dt
     g.last=x;g.t=t
   }
 }
 const ease='cubic-bezier(.18,.84,.24,1)'
 function release(){
   if(!press)return
   const {el,a}=press
   const scale=getComputedStyle(el).scale
   a.cancel();press=null
   if(el.isConnected&&!reduce.matches)
     el.animate([{scale},{scale:'1.012',offset:.62},{scale:'1'}],{duration:205,easing:ease})
 }
 document.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||reduce.matches)return
   release()
   const el=e.target.closest('.poster,.orb,.buttons button,.stub,.feature,.dock button,.rail button')
   if(!el)return
   const a=el.animate([{scale:'1'},{scale:el.matches('.feature')?'.985':'.955'}],{duration:105,fill:'forwards',easing:ease})
   press={el,a,id:e.pointerId,x:e.clientX,y:e.clientY}
 },true)
 document.addEventListener('pointermove',e=>{
   if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>8)release()
 },true)
 for(const kind of ['pointerup','pointercancel'])document.addEventListener(kind,e=>{
   if(press?.id===e.pointerId)release()
 },true)
 window.addEventListener('blur',release)
 D.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||closing||store.pref2=='1'||D.scrollTop>0||!e.target.closest('.cover,.handle'))return
   rebound?.cancel()
   pull={id:e.pointerId,y:e.clientY,x:e.clientX,last:e.clientY,t:e.timeStamp,speed:0}
 }
 D.onpointermove=e=>{
   const g=pull
   if(!g||g.id!==e.pointerId||closing)return
   const y=e.clientY-g.y
   if(!g.lock){
     if(Math.hypot(y,e.clientX-g.x)<7)return
     if(y<=Math.abs(e.clientX-g.x)){pull=null;return}
     g.lock=true;D.setPointerCapture(g.id)
   }
   velocity(g,e.clientY,e.timeStamp)
   const d=Math.max(0,y),p=Math.min(1,d/Math.min(360,innerHeight*.45))
   D.style.borderRadius=46*p+'px'
   D.style.transform='translateY('+d*.78+'px) scale('+(1-.22*p)+')'
 }
 D.onpointerup=D.onpointercancel=D.onlostpointercapture=e=>{
   const g=pull
   if(!g||g.id!==e.pointerId)return
   pull=null
   if(!g.lock||closing)return
   velocity(g,e.clientY,e.timeStamp)
   const d=e.clientY-g.y
   if(e.type==='pointerup'&&(d>Math.max(76,Math.min(145,innerHeight*.135))||(d>35&&g.speed>.65))){
     leave();return
   }
   rebound=animateUI(D,[{transform:D.style.transform,borderRadius:D.style.borderRadius},{transform:'none',borderRadius:'0px'}],310,0,'cubic-bezier(.2,1.18,.35,1)')
   D.style.transform=D.style.borderRadius=''
 }
 D.addEventListener('close',()=>{pull=null;rebound?.cancel()})
 main.addEventListener('pointerdown',e=>{
   const el=e.target.closest('.banner .feature')
   if(!el||!e.isPrimary||e.button!==0||settling||swipe)return
   swipe={id:e.pointerId,el,box:el.parentElement,x:e.clientX,y:e.clientY,last:e.clientX,t:e.timeStamp,speed:0,width:el.offsetWidth,start:slide}
 })
 main.addEventListener('pointermove',e=>{
   const g=swipe
   if(!g||g.id!==e.pointerId)return
   const dx=e.clientX-g.x,dy=e.clientY-g.y
   if(!g.lock){
     if(Math.hypot(dx,dy)<8)return
     if(Math.abs(dx)<Math.abs(dy)*1.25){swipe=null;return}
     g.lock=true;g.box.setPointerCapture(g.id)
   }
   velocity(g,e.clientX,e.timeStamp)
   const dir=dx<0?1:-1
   if(dir!==g.dir){
     g.dir=dir;g.next?.remove()
     g.box.insertAdjacentHTML('beforeend',posterPage(g.start+dir).html)
     g.next=g.box.lastElementChild;g.next.inert=true
     Object.assign(g.next.style,{position:'absolute',top:g.el.offsetTop+'px',animation:'none',pointerEvents:'none'})
   }
   g.delta=Math.max(-g.width,Math.min(dx,g.width))
   g.el.style.translate=g.delta+'px'
   g.next.style.translate=(g.delta+dir*g.width)+'px'
 })
 function finish(e){
   const g=swipe
   if(!g||e.pointerId!==g.id)return
   swipe=null
   if(!g.lock)return
   velocity(g,e.clientX,e.timeStamp)
   const commit=e.type==='pointerup'&&(Math.abs(g.delta)>g.width*.23||(Math.abs(g.delta)>26&&-g.dir*g.speed>.48))
   const end=commit?-g.dir*g.width:0
   const duration=reduce.matches?1:Math.round(150+145*Math.abs(end-g.delta)/g.width)
   const glide=(el,x)=>el.animate([{translate:el.style.translate},{translate:x+'px'}],{duration,easing:ease,fill:'forwards'})
   const a=glide(g.el,end),b=glide(g.next,end+g.dir*g.width)
   settling=true
   a.finished.catch(()=>{}).then(()=>{
     settling=false;a.cancel();b.cancel();g.next.remove();g.el.style.translate=''
     if(commit&&g.el.isConnected&&slide===g.start){
       basicBanner(g.start+g.dir);g.box.firstElementChild.style.animation='none';wash(scrollY)
     }
   })
 }
 for(const kind of ['pointerup','pointercancel','lostpointercapture'])main.addEventListener(kind,finish)
 main.addEventListener('click',e=>{
   if(settling&&e.target.closest('.banner')){e.preventDefault();e.stopPropagation()}
 },true)
}
