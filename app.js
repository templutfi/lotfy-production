{
const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const all=WORK.flatMap(s=>s.items.map(v=>({...v,set:s.title})));
const time=s=>Math.floor(s/60)+':'+String(Math.round(s)%60).padStart(2,'0');
let n=0;
$('#work').innerHTML=WORK.map(s=>`<section class="set" id="${s.id}"><div class="wrap"><div class="top"><h2>${s.title}</h2><p>${s.text}</p></div><div class="grid${s.items.length<4?' few':''}">${s.items.map((v,i)=>`<button class="card" style="--i:${i%4}" data-n="${n++}" aria-label="Play ${v.name}"><span class="pic"><img src="media/${v.file}.jpg" alt="" loading="lazy" width="720" height="1280"><video muted loop playsinline preload="none" src="media/${v.file}-loop.mp4"></video><span class="play">${time(v.sec)}</span></span><span class="name" dir="auto">${v.name}</span>${v.by?`<span class="by">${v.by}</span>`:''}</button>`).join('')}</div></div></section>`).join('');
const strip=all.map((v,i)=>i%2?'':`<button class="pic" tabindex="-1" data-n="${i}"><img src="media/${v.file}.jpg" alt="" width="180" height="320"><video muted loop playsinline preload="none" src="media/${v.file}-loop.mp4"></video><span class="play">${time(v.sec)}</span></button>`).join('');
const reel=$('.reel'),swipe=matchMedia('(hover:none),(max-width:820px)').matches;
reel.classList.toggle('swipe',swipe);$('div',reel).innerHTML=strip+strip+(swipe?strip:'');

document.querySelectorAll('.clips').forEach(c=>c.innerHTML=all.map((v,i)=>v.job===c.dataset.job?`<button data-n="${i}" aria-label="Play ${v.name}"><img src="media/${v.file}.jpg" alt="" loading="lazy" width="180" height="320"></button>`:'').join(''));
const cards=[...document.querySelectorAll('.card')],touch=matchMedia('(hover:none)').matches;
const run=(c,on)=>{const v=$('video',c),p=$('.pic',c)||c;if(on&&!calm)v.play().then(()=>p.classList.add('live')).catch(()=>{});else{v.pause();p.classList.remove('live')}};
if(touch){const near=new IntersectionObserver(es=>es.forEach(e=>run(e.target,e.isIntersecting)),{rootMargin:'-32% 0px -32% 0px'});cards.forEach(c=>near.observe(c))}
else cards.forEach(c=>{c.onmouseenter=c.onfocus=()=>run(c,true);c.onmouseleave=c.onblur=()=>run(c,false)});

const box=$('dialog'),film=$('dialog video');let at=0,from;
const open=i=>{at=(i+all.length)%all.length;const v=all[at];film.poster=`media/${v.file}.jpg`;film.src=`media/${v.file}.mp4`;$('#cap').textContent=v.name+' · '+v.set;if(!box.open)box.showModal();film.play().catch(()=>{})};
cards.forEach(c=>c.onclick=()=>{from=c;run(c,false);open(+c.dataset.n)});
document.querySelectorAll('.clips button').forEach(b=>b.onclick=()=>{from=b;open(+b.dataset.n)});
document.querySelectorAll('.reel button').forEach(b=>{b.onclick=()=>{from=b;run(b,false);open(+b.dataset.n)};if(!touch){b.onmouseenter=()=>run(b,true);b.onmouseleave=()=>run(b,false)}});
// Phones: the strip drifts by itself, a finger can swipe it, and the video in the middle is the selected one.
// It holds three copies of the videos and stays around the middle copy, so it never runs out in either direction.
if(swipe){
  const pics=[...reel.querySelectorAll('.pic')],n=pics.length/3;
  let loop=0,pitch=1,cur,held=calm,touching=false,seen=false,x=0,last=0,soon,later;
  const spot=p=>Math.round(p.offsetLeft+p.offsetWidth/2-reel.clientWidth/2);
  const mark=()=>{const p=pics[Math.max(0,Math.min(pics.length-1,Math.round((reel.scrollLeft-spot(pics[0]))/pitch)))];if(p===cur)return;if(cur){cur.classList.remove('on');run(cur,false)}cur=p;p.classList.add('on')};
  const jump=to=>{reel.classList.add('still');reel.scrollLeft=x=to;mark();reel.offsetWidth;reel.classList.remove('still')};
  const wrap=()=>{const s=reel.scrollLeft;if(s<loop*.5)jump(s+loop);else if(s>=loop*1.75)jump(s-loop)};
  const size=()=>{const i=cur?pics.indexOf(cur)%n:0;pitch=pics[1].offsetLeft-pics[0].offsetLeft;loop=pitch*n;jump(spot(pics[n+i]))};
  const settle=()=>{
    if(touching||box.open)return;
    wrap();mark();const to=spot(cur);
    if(Math.abs(to-reel.scrollLeft)>2){reel.scrollTo({left:to,behavior:calm?'auto':'smooth'});return}
    if(seen)run(cur,true);
    clearTimeout(later);if(!calm)later=setTimeout(()=>{if(touching||box.open)return;run(cur,false);x=reel.scrollLeft;held=false},6000);
  };
  const wait=()=>{clearTimeout(soon);soon=setTimeout(settle,140)};
  const hold=()=>{held=true;clearTimeout(later)};
  reel.addEventListener('touchstart',()=>{touching=true;hold()},{passive:true});
  for(const t of ['touchend','touchcancel'])reel.addEventListener(t,()=>{touching=false;wait()},{passive:true});
  reel.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){hold();wait()}},{passive:true});
  reel.addEventListener('scroll',()=>{mark();if(held&&!touching)wait()},{passive:true});
  pics.forEach(p=>p.addEventListener('click',()=>{hold();reel.scrollTo({left:spot(p),behavior:calm?'auto':'smooth'})}));
  box.addEventListener('close',wait);
  const drift=t=>{if(!seen)return;if(!held&&!box.open){x+=Math.min(.1,(t-last)/1000)*26;reel.scrollLeft=x;if(x>=loop*1.75)wrap()}last=t;requestAnimationFrame(drift)};
  new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was){last=performance.now();x=reel.scrollLeft;requestAnimationFrame(drift);if(held)wait()}if(!seen)run(cur,false)}).observe(reel);
  size();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;size()}});
}
$('.big').onclick=e=>{from=e.currentTarget;open(0)};
$('#prev').onclick=()=>open(at-1);$('#next').onclick=()=>open(at+1);$('#shut').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
box.onclose=()=>{if(box.open)return;film.pause();film.removeAttribute('src');film.load();from.focus({preventScroll:true})};
box.onkeydown=e=>{if(e.target===film)return;if(e.key==='ArrowRight')open(at+1);if(e.key==='ArrowLeft')open(at-1)};

}
