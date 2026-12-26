// The hero play icon turns into blue glass on scroll and travels down the page, one side margin per section.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
const big=document.querySelector('.big'),shape='<path d="M5 2.4v19.2L21.6 12z"/>',svg=(c,s='',d='')=>`<svg class="${c}" style="${s}" viewBox="4.4 1 19 22">${d}${shape}</svg>`;
const trip=document.createElement('div');trip.className='trip';
const MID=9;
trip.innerHTML='<div>'+svg('front','--k:-1')+svg('back','--k:0')+Array.from({length:MID},(_,i)=>svg('mid',`--k:${((i+1)/(MID+1)*2-1).toFixed(2)}`)).join('')
  +svg('front','--k:1','<defs><linearGradient id="gf" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#d4ecff" stop-opacity=".85"/><stop offset=".38" stop-color="#4da8ff" stop-opacity=".5"/><stop offset=".7" stop-color="#1668c9" stop-opacity=".45"/><stop offset="1" stop-color="#6fbcff" stop-opacity=".75"/></linearGradient><linearGradient id="ge" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#8fcaff" stop-opacity=".5"/><stop offset="1" stop-color="#e2f2ff" stop-opacity=".95"/></linearGradient></defs>')
  +svg('solid','--k:1')+'</div>';
document.querySelector('.space').append(trip);
const panes=[...document.querySelectorAll('.pane')],body=trip.firstElementChild,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
let home={x:0,y:0,w:100},stops=[],vw,vh,out=false,last=0,cur=null;
const measure=()=>{
  vw=document.documentElement.clientWidth;vh=innerHeight;
  const b=big.getBoundingClientRect(),w=big.offsetWidth,h=w*22/19;home={x:b.left+b.width/2,y:b.top+scrollY+(b.height-w)/2+h/2,w};
  trip.style.width=w+'px';
  const gap=document.querySelector('.set .wrap').getBoundingClientRect().left,small=vw<821,cx=small?w*.08:Math.max(gap*.62,w*.64),max=document.documentElement.scrollHeight-vh;
  const spots=[...document.querySelectorAll('#experience,#work .set,.pick,#own,#contact')];
  stops=spots.map((el,i)=>({at:clamp(el.getBoundingClientRect().top+scrollY-vh*.45,vh*.35,max-vh*.05),x:i%2?vw-cx:cx,side:i%2?-1:1,k:small?.8:i===spots.length-1?1.25:1.05}));
};
// a half turn per stop, so it points right in the left margin and left in the right one, always at the content
// where the icon should be for a scroll position: rest in a margin, cross to the other side between sections
const goal=s=>{
  let i=-1;while(i+1<stops.length&&s>=stops[i+1].at)i++;
  const a=stops[i],b=stops[i+1],from=a?Math.max(a.at,b?b.at-vh*.55:Infinity):0,p=b?ease(clamp((s-from)/((b.at-from)||1),0,1)):0;
  const rest=a?clamp((s-a.at)/((b?from:document.documentElement.scrollHeight-vh)-a.at||1),0,1):0;
  const A=a?{x:a.x,y:vh*(.6-.2*rest),r:i*180+a.side*30,z:-8,k:a.k}:{x:home.x,y:home.y,r:-360,z:0,k:1};
  if(!b)return A;
  const B={x:b.x,y:vh*.6,r:(i+1)*180+b.side*30,z:-8,k:b.k},m=(u,v,q=p)=>u+(v-u)*q;
  return{x:m(A.x,B.x,a?p:1-(1-p)**4),y:m(A.y,B.y),r:m(A.r,B.r),z:m(A.z,B.z),k:m(A.k,B.k)};
};
const draw=now=>{
  const s=Math.max(0,scrollY),dt=last?Math.min(.25,(now-last)/1000):.016;last=now;
  const g=goal(s),live=clamp(s/(vh*.22),0,1),f=1-Math.exp(-dt*7),T=now/1000;
  if(!cur)cur={...g,t:s>vh*.5?1:0};
  if(Math.abs(g.r-cur.r)>400)cur.r+=Math.trunc((g.r-cur.r)/360)*360;
  for(const k of ['x','y','r','z','k'])cur[k]+=(g[k]-cur[k])*f;cur.t+=(live-cur.t)*f;
  if(s<2&&Math.hypot(g.x-cur.x,g.y-cur.y)<.4&&cur.t<.01&&Math.abs(g.r-cur.r)<.4){out=false;last=0;cur=null;trip.classList.remove('on');big.classList.remove('away');panes.forEach(p=>p.style.opacity='');return}
  // the small glass icons fade out of its way
  const near=panes.map(p=>{const b=p.getBoundingClientRect();return Math.hypot(b.left+b.width/2-cur.x,b.top+b.height/2-cur.y)});
  panes.forEach((p,i)=>p.style.opacity=(.8*(1-cur.t*(1-clamp((near[i]-130)/130,0,1)))).toFixed(2));
  const w=home.w,t=cur.t;
  trip.style.transform=`translate(${(cur.x-w/2).toFixed(2)}px,${(cur.y-w*22/38+Math.sin(T*1.1)*9*t).toFixed(2)}px) scale(${cur.k.toFixed(3)})`;
  body.style.transform=`rotateX(${(Math.sin(T*.8)*7*t).toFixed(2)}deg) rotateY(${(cur.r+Math.sin(T*.6)*10*t).toFixed(2)}deg) rotateZ(${cur.z.toFixed(2)}deg)`;
  trip.style.setProperty('--z',(w*.11*t).toFixed(2)+'px');trip.style.setProperty('--t',t.toFixed(3));
  requestAnimationFrame(draw);
};
const go=()=>{big.style.pointerEvents=scrollY>80?'none':'';if(out||scrollY<2)return;measure();out=true;big.classList.add('away');trip.classList.add('on');requestAnimationFrame(draw)};
measure();addEventListener('resize',measure);addEventListener('scroll',go,{passive:true});addEventListener('load',()=>{measure();go()});
new ResizeObserver(measure).observe(document.body);
}
