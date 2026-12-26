{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,head=document.querySelector('header'),bar=document.querySelector('.bar'),hero=document.querySelector('.hero');
const roll=()=>{head.classList.toggle('on',scrollY>30);bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`};
addEventListener('scroll',roll,{passive:true});roll();
if(!calm){
  document.documentElement.classList.add('js');
  const show=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');show.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.card,.rise').forEach(c=>{c.classList.add('wait');show.observe(c)});
  if(matchMedia('(hover:hover)').matches)hero.onpointermove=e=>{hero.style.setProperty('--x',e.clientX/innerWidth*2-1);hero.style.setProperty('--y',e.clientY/innerHeight*2-1)};
}
}
