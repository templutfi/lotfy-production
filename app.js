{
const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const all=WORK.flatMap(s=>s.items.map(v=>({...v,set:s.title})));
const time=s=>Math.floor(s/60)+':'+String(Math.round(s)%60).padStart(2,'0');
let n=0;
$('#work').innerHTML=WORK.map(s=>`<section class="set" id="${s.id}"><div class="wrap"><div class="top"><h2>${s.title}</h2><p>${s.text}</p></div><div class="grid${s.items.length<4?' few':''}">${s.items.map((v,i)=>`<button class="card" style="--i:${i%4}" data-n="${n++}" aria-label="Play ${v.name}"><span class="pic"><img src="media/${v.file}.jpg" alt="" loading="lazy" width="720" height="1280"><video muted loop playsinline preload="none" src="media/${v.file}-loop.mp4"></video><span class="play">${time(v.sec)}</span></span><span class="name" dir="auto">${v.name}</span>${v.by?`<span class="by">${v.by}</span>`:''}</button>`).join('')}</div></div></section>`).join('');
const strip=all.map((v,i)=>i%2?'':`<button class="pic" tabindex="-1" data-n="${i}"><img src="media/${v.file}.jpg" alt="" width="180" height="320"><video muted loop playsinline preload="none" src="media/${v.file}-loop.mp4"></video><span class="play">${time(v.sec)}</span></button>`).join('');
$('.reel div').innerHTML=strip+strip;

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
$('.big').onclick=e=>{from=e.currentTarget;open(0)};
$('#prev').onclick=()=>open(at-1);$('#next').onclick=()=>open(at+1);$('#shut').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
box.onclose=()=>{if(box.open)return;film.pause();film.removeAttribute('src');film.load();from.focus({preventScroll:true})};
box.onkeydown=e=>{if(e.target===film)return;if(e.key==='ArrowRight')open(at+1);if(e.key==='ArrowLeft')open(at-1)};

}
