const original={hero,detail,stats,nav,change,go},body=document.body
paths.push('M21 13A9 9 0 0 1 11 3A9 9 0 1 0 21 13Z','M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5')
body.classList.toggle('dark',localStorage.isleDark=='1')
function theme(){body.classList.toggle('dark');localStorage.isleDark=+body.classList.contains('dark');head.innerHTML='';nav()}
nav=()=>{
 if(!$('nav')){const p=page;page=0;original.nav();page=p
 $('header .row').innerHTML='<button class="circle" aria-label="切换主题" onclick="theme()">'+ic(body.classList.contains('dark')?13:12)+'</button><button class="avatar" aria-label="个人统计" onclick="go(3)">屿</button>'
 head.insertAdjacentHTML('beforeend','<button aria-label="搜索" class="lookup" onclick="go(4)">'+ic(4)+'</button>')}
 $('nav').style.setProperty('--i',page>3?0:page)
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i==(page>3?0:page)))
}
const colors=['220,232,244','194,230,224','255,227,188','216,244,248','255,207,198','192,230,245','213,236,196','224,228,236','255,222,194','218,228,250']
function tint(el,i){el.dataset.id=i;el.style.setProperty('--wash','rgba('+colors[i]+',.98)');el.style.setProperty('--wash2','rgba('+colors[i]+',.5)')}
hero=(i,d)=>original.hero(i,d).replace('</h1>','<em>'+['BEYOND THE STARS','ECHOES OF FOG','DUNE WALKER','SUMMER TRAIN','NIGHT CHASE','DEEP BLUE','BAMBOO SHADOW','LIMITLESS','AT DUSK','POLAR NIGHT'][i]+'</em></h1>')
go=(n,r=true)=>{original.go(n,r);tint(body,picks[slide]);if(!n)tint($('main .hero'),picks[slide])}
change=k=>{original.change(k);tint(body,picks[slide]);if($('main .hero'))tint($('main .hero'),picks[slide])}
stats=(c,m)=>{original.stats(c,m);c.insertAdjacentHTML('beforeend','<button class="ticket" onclick="detail(3,this)" style="width:100%;text-align:left;justify-content:flex-start"><img src="3.webp" alt=""><span><small>我的票根 · 003</small><br><b>夏日列车</b><br><small>动画 · 105 分钟</small></span><aside>ISLE CINEMA</aside></button>')}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let flight,drag,originBox
detail=(i,el)=>{if(el&&!dlg.open)originBox=el.getBoundingClientRect();body.style.setProperty('--center',(scrollY+innerHeight/2)+'px');original.detail(i,el);tint(dlg,i);dlg.insertAdjacentHTML('afterbegin','<button class="grip" aria-label="关闭详情" onclick="if(!this.moved)exitView()"></button>')}
morph=async back=>{
 if(!source?.isConnected||reduce.matches)return
 await new Promise(r=>requestAnimationFrame(r))
 const heroBox=dlg.querySelector('.hero');if(!heroBox)return
 const a=originBox||source.getBoundingClientRect(),b=heroBox.getBoundingClientRect(),i=active
 const layer=document.createElement('div');layer.className='fly';layer.style.backgroundImage='url('+i+'.webp)';dlg.append(layer)
 const box=(r,radius)=>({top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px',borderRadius:radius+'px'})
 const t={duration:back?340:490,easing:'cubic-bezier(.23,.82,.24,1)',fill:'both'}
 let frames=[{...box(a,18),opacity:1},{...box(b,0),opacity:0}]
 if(back)frames.reverse()
 const anim=layer.animate(frames,t)
 const clip=[{clipPath:'inset('+a.top+'px '+(innerWidth-a.right)+'px '+(innerHeight-a.bottom)+'px '+a.left+'px round 18px)'},{clipPath:'inset(0px 0px 0px 0px round 0px)'}]
 const current=flight=dlg.animate(back?clip.reverse():clip,{...t,fill:"none"})
 await anim.finished.catch(()=>{});layer.remove();current.cancel()
}
dlg.onpointerdown=e=>{
 if(!e.target.closest('.grip,.hero')||e.target.closest('.actions,.back')||dlg.scrollTop>1||closing)return
 const grip=dlg.querySelector('.grip');grip.moved=false;drag={y:e.clientY,t:performance.now(),id:e.pointerId,grip,dy:0}
}
dlg.onpointermove=e=>{
 if(!drag||drag.id!=e.pointerId)return
 let y=drag.dy=Math.max(0,e.clientY-drag.y)
 if(y<5&&!drag.grip.moved)return
 drag.grip.moved=true;dlg.setPointerCapture(e.pointerId);dlg.style.transform='translateY('+y*.74+'px) scale('+(1-Math.min(.22,y/1200))+')';dlg.style.borderRadius=Math.min(35,y/3)+'px'
}
dlg.onpointerup=dlg.onpointercancel=e=>{
 if(!drag)return
 let {dy,t,grip}=drag;drag=null
 if(!grip.moved)return
 let close=e.type!='pointercancel'&&(dy>105||dy>40&&dy/(performance.now()-t)>.6)
 let from=dlg.style.transform;dlg.style.transform='';dlg.style.borderRadius=''
 if(close){dlg.animate([{transform:from},{transform:'none'}],{duration:295});exitView()}
 else dlg.animate([{transform:from},{transform:'translateY(-5px)',offset:.7},{transform:'none'}],{duration:350,easing:'ease-out'})
}
go(0)
