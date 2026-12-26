{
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

  const cash=document.querySelector('.cash'),box=document.querySelector('.bills'),count=innerWidth<700?20:34;
  let n=7;const rnd=()=>(n=(n*16807)%2147483647)/2147483647;
  box.innerHTML='<i></i>'.repeat(count);
  const bills=[...box.children].map((el,i)=>{const a=i*2.4,q=Math.sqrt((i+.5)/count);return{el,x:Math.cos(a)*q*40,y:Math.sin(a)*q*34,r:rnd()*70-35,sx:rnd()*2-1,sy:rnd()*2-1,z:rnd()}});
  const panes=[...document.querySelectorAll('.pane')];
  const fly=()=>{
    panes.forEach(p=>{const span=innerHeight*1.7,o=p.offsetTop-scrollY*p.dataset.v;p.style.transform=`translateY(${(((o+400)%span+span)%span)-400-p.offsetTop}px)`});
    const b=cash.getBoundingClientRect(),vh=innerHeight;
    if(b.top>vh||b.bottom<0)return;
    const enter=Math.min(1,Math.max(0,1-b.top/vh)),out=Math.min(1,Math.max(0,-b.top/(b.height-vh)/.8)),g=(1-enter)**1.6,o=out**1.7;
    bills.forEach((m,i)=>{
      const x=m.x*(1+o*3.4)+m.sx*g*60,y=m.y*(1+o*3.6)-g*(60+m.z*90)+o*m.sy*20,z=o*(200+m.z*700);
      m.el.style.transform=`translate3d(${x.toFixed(1)}vw,${y.toFixed(1)}vh,${(z+i*.5).toFixed(0)}px) rotateZ(${(m.r+(g+o)*m.sx*160).toFixed(1)}deg) rotateX(${((g+o)*m.sy*300).toFixed(1)}deg) rotateY(${((g+o)*m.sx*220).toFixed(1)}deg)`;
      m.el.style.opacity=o>.85?Math.max(0,(1-o)/.15):1;
    });
  };
  addEventListener('scroll',fly,{passive:true});addEventListener('resize',fly);fly();

  const pay=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;pay.unobserve(e.target);const to=+e.target.dataset.to,t0=performance.now(),go=t=>{const p=Math.min(1,Math.max(0,(t-t0)/1300));e.target.textContent='$'+Math.round(to*(1-(1-p)**3));if(p<1)requestAnimationFrame(go)};requestAnimationFrame(go)}),{threshold:.6});
  document.querySelectorAll('[data-to]').forEach(b=>pay.observe(b));
}
}
