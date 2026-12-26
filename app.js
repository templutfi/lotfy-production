{
const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const all=WORK.flatMap(s=>s.items.map(v=>({...v,set:s.title})));
const time=s=>Math.floor(s/60)+':'+String(Math.round(s)%60).padStart(2,'0');
let n=0;
$('#work').innerHTML=WORK.map(s=>`<section class="set" id="${s.id}"><div class="wrap"><div class="top"><h2>${s.title}</h2><p>${s.text}</p></div><div class="grid${s.items.length<4?' few':''}">${s.items.map((v,i)=>`<button class="card" style="--i:${i%4}" data-n="${n++}" aria-label="Play ${v.name}"><span class="pic"><img src="media/${v.file}.jpg" alt="" loading="lazy" width="720" height="1280"><video muted loop playsinline preload="none" src="media/${v.file}-loop.mp4"></video><span class="play">${time(v.sec)}</span></span><span class="name" dir="auto">${v.name}</span>${v.by?`<span class="by">${v.by}</span>`:''}</button>`).join('')}</div></div></section>`).join('');
const strip=all.filter((v,i)=>i%2==0).map(v=>`<img src="media/${v.file}.jpg" alt="" width="180" height="320">`).join('');
$('.reel div').innerHTML=strip+strip;

const cards=[...document.querySelectorAll('.card')],touch=matchMedia('(hover:none)').matches;
const run=(c,on)=>{const v=$('video',c),p=$('.pic',c);if(on&&!calm)v.play().then(()=>p.classList.add('live')).catch(()=>{});else{v.pause();p.classList.remove('live')}};
if(!calm){
  document.documentElement.classList.add('js');
  const show=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');show.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  cards.forEach(c=>{if(c.getBoundingClientRect().top>innerHeight){c.classList.add('wait');show.observe(c)}});
}
if(touch){const near=new IntersectionObserver(es=>es.forEach(e=>run(e.target,e.isIntersecting)),{rootMargin:'-32% 0px -32% 0px'});cards.forEach(c=>near.observe(c))}
else cards.forEach(c=>{c.onmouseenter=c.onfocus=()=>run(c,true);c.onmouseleave=c.onblur=()=>run(c,false)});

const box=$('dialog'),film=$('dialog video');let at=0;
const open=i=>{at=(i+all.length)%all.length;const v=all[at];film.poster=`media/${v.file}.jpg`;film.src=`media/${v.file}.mp4`;$('#cap').textContent=v.name+' · '+v.set;if(!box.open)box.showModal();film.play().catch(()=>{})};
cards.forEach(c=>c.onclick=()=>{run(c,false);open(+c.dataset.n)});
$('#prev').onclick=()=>open(at-1);$('#next').onclick=()=>open(at+1);$('#shut').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
box.onclose=()=>{film.pause();film.removeAttribute('src');film.load();cards[at].focus({preventScroll:true})};
box.onkeydown=e=>{if(e.target===film)return;if(e.key==='ArrowRight')open(at+1);if(e.key==='ArrowLeft')open(at-1)};

const head=$('header'),bar=$('.bar');
const roll=()=>{head.classList.toggle('on',scrollY>30);bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`};
addEventListener('scroll',roll,{passive:true});roll();
if(!touch&&!calm)$('.hero').onpointermove=e=>{const m=$('.me');m.style.setProperty('--x',e.clientX/innerWidth*2-1);m.style.setProperty('--y',e.clientY/innerHeight*2-1)};
}
