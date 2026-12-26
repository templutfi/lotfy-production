{
// custom package: BASE for the first minute, STEP for every extra 30 seconds; 1% off per extra video, 10% from 11 videos
const BASE=75,STEP=25,LONGEST=18;let extra=0;
const own=document.querySelector('#own'),ask=document.querySelector('#ask'),many=own.elements.many,sum=document.querySelector('#sum'),how=document.querySelector('#how');
const usd=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:v%1?2:0});
const price=()=>{
  const n=Math.min(99,Math.max(1,Math.round(+many.value)||1)),off=Math.min(n-1,10),each=BASE+STEP*extra,m=1+Math.floor(extra/2),long='Up to '+m+(extra%2?':30':'')+' min',total=Math.round(each*n*(100-off))/100,videos=n+(n>1?' videos':' video');
  document.querySelector('#len').textContent=long;own.querySelector('[data-len="-1"]').disabled=!extra;own.querySelector('[data-len="1"]').disabled=extra>=LONGEST;
  sum.textContent=usd(total);how.textContent=videos+(off?`, ${off}% off (was ${usd(each*n)})`:'');
  // Premium: $150 a video, up to 3 minutes, 10% off above 10 videos. Only mentioned when it isn't dearer.
  const premium=150*n*(n>10?.9:1),better=extra>0&&extra<=4&&premium<=total,tip=document.querySelector('#tip');
  if(better!==(tip.childElementCount>0))tip.innerHTML=better?'<span>Premium covers up to 3 minutes for $150 per video, with motion graphics and VFX included.</span> <a href="#premium">See Premium</a>':'';
  ask.href='https://wa.me/201090884361?text='+encodeURIComponent(`I would like to work together\nPackage: custom\nVideo length: ${long}\nHow many: ${videos}\nPrice on your site: ${usd(total)}${off?` (${off}% off)`:''}`);
  own.querySelector('[data-by="-1"]').disabled=n<=1;return n;
};
own.addEventListener('input',price);own.addEventListener('submit',e=>e.preventDefault());many.addEventListener('change',()=>{many.value=price()});
own.querySelectorAll('[data-len]').forEach(b=>b.onclick=()=>{extra=Math.min(LONGEST,Math.max(0,extra+ +b.dataset.len));price()});
own.querySelectorAll('[data-by]').forEach(b=>b.onclick=()=>{many.value=Math.min(99,Math.max(1,price()+ +b.dataset.by));price()});
price();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,head=document.querySelector('header'),bar=document.querySelector('.bar'),hero=document.querySelector('.hero');
const roll=()=>{head.classList.toggle('on',scrollY>30);bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`};
addEventListener('scroll',roll,{passive:true});roll();
if(!calm){
  document.documentElement.classList.add('js');
  const show=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');show.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.card,.rise').forEach(c=>{c.classList.add('wait');show.observe(c)});
  const tools=[...document.querySelectorAll('.tools li')].map((el,i)=>({el,ico:el.firstElementChild,i,x:0,y:0,vx:0,vy:0,rx:16,ry:-26}));
  let mx=-9999,my=-9999,seen=true,home=[];
  const measure=()=>{home=tools.map(t=>{const b=t.el.parentElement.getBoundingClientRect();return{x:b.left+t.el.offsetLeft+t.el.offsetWidth/2,y:b.top+scrollY+t.el.offsetTop+t.el.offsetHeight/2}})};
  measure();addEventListener('resize',measure);addEventListener('load',measure);
  if(matchMedia('(hover:hover)').matches){
    hero.onpointermove=e=>{mx=e.clientX;my=e.clientY+scrollY;hero.style.setProperty('--x',e.clientX/innerWidth*2-1);hero.style.setProperty('--y',e.clientY/innerHeight*2-1)};
    hero.onpointerleave=()=>{mx=my=-9999};
  }
  const tick=now=>{
    if(!seen)return;
    tools.forEach((t,k)=>{
      const s=now/1000+t.i*1.7,dx=home[k].x+t.x-mx,dy=home[k].y+t.y-my,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/300);
      const tx=Math.cos(s*.6)*4+dx/d*f*85,ty=Math.sin(s*.9)*8+dy/d*f*85;
      t.vx=(t.vx+(tx-t.x)*.045)*.86;t.vy=(t.vy+(ty-t.y)*.045)*.86;t.x+=t.vx;t.y+=t.vy;
      const gx=16+Math.sin(s*.7)*6+dy/d*f*42,gy=(t.i%2?26:-26)+Math.cos(s*.5)*8-dx/d*f*48;
      t.rx+=(gx-t.rx)*.09;t.ry+=(gy-t.ry)*.09;
      t.el.style.transform=`translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`;
      t.ico.style.transform=`rotateX(${t.rx.toFixed(1)}deg) rotateY(${t.ry.toFixed(1)}deg)`;
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  const live=new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was)requestAnimationFrame(tick)});live.observe(hero);

  const panes=[...document.querySelectorAll('.pane')];
  const fly=()=>{
    panes.forEach(p=>{const span=innerHeight*1.7,o=p.offsetTop-scrollY*p.dataset.v;p.style.transform=`translateY(${(((o+400)%span+span)%span)-400-p.offsetTop}px)`});
  };
  addEventListener('scroll',fly,{passive:true});addEventListener('resize',fly);fly();

  const pay=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;pay.unobserve(e.target);const to=+e.target.dataset.to,t0=performance.now(),go=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1300));e.target.textContent='$'+Math.round(to*(1-(1-p)**3));if(p<1)requestAnimationFrame(go)};requestAnimationFrame(go)}),{threshold:.6});
  document.querySelectorAll('[data-to]').forEach(b=>pay.observe(b));
}
}
