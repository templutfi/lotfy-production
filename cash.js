// Banknotes drawn in WebGL: they fall once, over the whole screen, when the packages heading arrives.
{
const pick=document.querySelector('.pick'),cv=document.createElement('canvas');
const gl=!matchMedia('(prefers-reduced-motion:reduce)').matches&&cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
if(gl){
cv.className='money';cv.setAttribute('aria-hidden','true');document.body.append(cv);
const TW=1024,TH=436;
const note=back=>{
  const c=document.createElement('canvas');c.width=TW;c.height=TH;const g=c.getContext('2d'),ink=back?'#2f5a41':'#27332c';
  const p=g.createLinearGradient(0,0,TW,TH);p.addColorStop(0,'#dfe0cd');p.addColorStop(.5,back?'#cfdac2':'#d9dcc9');p.addColorStop(1,'#d3d5bf');g.fillStyle=p;g.fillRect(0,0,TW,TH);
  const ring=(x,y,r,a,k,w,col,al,sq=1)=>{g.strokeStyle=col;g.globalAlpha=al;g.lineWidth=w;for(let j=0;j<k;j++){g.beginPath();for(let t=0;t<=360;t++){const q=t*Math.PI/180,R=r*(1-j*.055)*(1+.085*Math.sin(a*q+j*.9));g.lineTo(x+Math.cos(q)*R,y+Math.sin(q)*R*sq)}g.stroke()}g.globalAlpha=1};
  g.lineWidth=.8;g.strokeStyle=back?'#3f7a58':'#5f7f6b';g.globalAlpha=.4;
  for(let j=0;j<44;j++){g.beginPath();for(let x=34;x<=TW-34;x+=6)g.lineTo(x,36+j*8.5+Math.sin(x/46+j*.55)*7);g.stroke()}
  g.globalAlpha=1;
  g.strokeStyle=ink;g.lineWidth=11;g.strokeRect(27,27,TW-54,TH-54);g.lineWidth=1.6;g.strokeRect(38,38,TW-76,TH-76);g.strokeRect(17,17,TW-34,TH-34);
  g.strokeStyle='#d9dcc9';g.lineWidth=1.4;for(let x=30;x<TW-30;x+=9){g.beginPath();g.arc(x,27,3,0,7);g.moveTo(x+3,TH-27);g.arc(x,TH-27,3,0,7);g.stroke()}
  for(let y=30;y<TH-30;y+=9){g.beginPath();g.arc(27,y,3,0,7);g.moveTo(TW-24,y);g.arc(TW-27,y,3,0,7);g.stroke()}
  const text=(s,x,y,z,col=ink,w='700')=>{g.fillStyle=col;g.font=`${w} ${z}px Georgia,"Times New Roman",serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
  const paper='#dcdfcb';
  for(const [x,y] of [[118,96],[TW-118,96],[118,TH-96],[TW-118,TH-96]]){g.fillStyle=paper;g.beginPath();g.ellipse(x,y,78,50,0,0,7);g.fill();ring(x,y,78,18,7,1,ink,.6,.64);text('100',x,y+2,62)}
  if(back){
    g.fillStyle=paper;g.beginPath();g.ellipse(512,218,232,112,0,0,7);g.fill();ring(512,218,236,36,15,1.1,ink,.75,.48);
    g.fillStyle=paper;g.beginPath();g.ellipse(512,218,150,58,0,0,7);g.fill();text('100',512,222,112);
  }else{
    g.fillStyle=paper;g.beginPath();g.ellipse(470,218,122,152,0,0,7);g.fill();ring(470,218,124,48,6,1.2,ink,.8,1.24);
    g.save();g.beginPath();g.moveTo(420,138);g.lineTo(556,218);g.lineTo(420,298);g.closePath();g.fillStyle='#8a9a8a';g.fill();g.lineWidth=5;g.lineJoin='round';g.strokeStyle=ink;g.stroke();g.clip();
    g.lineWidth=1.5;for(let i=-200;i<300;i+=5){g.beginPath();g.moveTo(400+i,120);g.lineTo(560+i,320);g.stroke()}g.restore();
    const b=g.createLinearGradient(0,30,0,TH-30);for(let i=0;i<=10;i++)b.addColorStop(i/10,i%2?'#33599a':'#6d93c4');g.globalAlpha=.8;g.fillStyle=b;g.fillRect(614,34,26,TH-68);g.globalAlpha=1;
    ring(752,218,64,24,9,1.4,'#1f6d47',.9);text('100',752,220,40,'#1f6d47');
    text('LF 20260100 L',250,176,25,'#1f6d47');text('LF 20260100 L',800,322,25,'#1f6d47');ring(250,250,44,20,8,1.1,ink,.7);
  }
  g.fillStyle=paper;g.fillRect(300,30,424,30);text('LUTFY PRODUCTION',512,46,25);g.fillStyle=paper;g.fillRect(300,TH-60,424,30);text('ONE HUNDRED DOLLARS',512,TH-44,23);
  const d=g.getImageData(0,0,TW,TH);for(let i=0;i<d.data.length;i+=4){const v=(Math.random()-.5)*15;d.data[i]+=v;d.data[i+1]+=v;d.data[i+2]+=v}g.putImageData(d,0,0);
  const o=document.createElement('canvas');o.width=1024;o.height=512;o.getContext('2d').drawImage(c,0,0,1024,512);return o;
};
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec2 a;uniform mat3 R;uniform vec3 P;uniform float S,C,F,A;varying vec2 u;varying vec3 n,w;
void main(){float d=a.x*.92+a.y*.26;float z=C*(d*d-.33)+.055*sin(d*3.2+F);float k=2.*C*d+.176*cos(d*3.2+F);
vec3 q=vec3(a.x*(1.-C*C*.3*a.x*a.x),a.y*.426,z);n=R*normalize(vec3(-k*.92,-k*.6,1.));w=R*q*S+P;u=a*.5+.5;
gl_Position=vec4(w.x*4./A,w.y*4.,-w.z*.2*(4.-w.z),4.-w.z);}`));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D T,B;varying vec2 u;varying vec3 n,w;
void main(){vec3 N=normalize(n),V=normalize(vec3(0.,0.,4.)-w),L=normalize(vec3(-.45,.75,.6));vec3 c;
if(gl_FrontFacing)c=texture2D(T,vec2(u.x,1.-u.y)).rgb;else{c=texture2D(B,vec2(1.-u.x,1.-u.y)).rgb;N=-N;}
float l=dot(N,L);vec3 k=vec3(.42,.44,.47)+vec3(.72,.69,.6)*max(l,0.)+vec3(.24,.26,.18)*max(-l,0.);
float s=pow(max(dot(N,normalize(L+V)),0.),18.)*.1;gl_FragColor=vec4(c*k+s,1.);}`));
gl.linkProgram(pr);gl.useProgram(pr);
const NX=28,NY=10,v=[],ix=[];
for(let y=0;y<=NY;y++)for(let x=0;x<=NX;x++)v.push(x/NX*2-1,y/NY*2-1);
for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const i=y*(NX+1)+x,j=i+NX+1;ix.push(i,i+1,j,i+1,j+1,j)}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
const at=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
const U=Object.fromEntries(['R','P','S','C','F','A','T','B'].map(k=>[k,gl.getUniformLocation(pr,k)]));
const an=gl.getExtension('EXT_texture_filter_anisotropic');let inked=0;
const ink1=()=>{const i=inked++;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,note(i===1));gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.uniform1i(i?U.B:U.T,i)};
const paint=()=>{while(inked<2)ink1()};
gl.enable(gl.DEPTH_TEST);
const size=()=>{const r=Math.min(devicePixelRatio,2);cv.width=innerWidth*r;cv.height=innerHeight*r;gl.viewport(0,0,cv.width,cv.height)};
addEventListener('resize',size);
const turn=(x,y,z)=>{const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);return[e*c,f*c,-d,e*d*b-f*a,f*d*b+e*a,c*b,e*d*a+f*b,f*d*a-e*b,c*a]};
let bills=[],on=false,last=0,sy=0;
const drop=()=>{
  if(on)return;paint();size();on=true;cv.style.display='block';last=0;sy=scrollY;
  const small=innerWidth<700,k=small?5:7,half=(small?84:Math.min(170,innerWidth*.105))/innerHeight*2;
  // one lane per bill, so they never pile up; neighbours in time are far apart on screen
  bills=Array.from({length:k},(_,i)=>{const lane=((i*3+(small?1:2))%k+.5)/k*2-1,z=((i*3)%k)/k*1.1-.5;return{lane:lane*.92,z,h:half,y:1.25+half,wait:i*.3,t:i*1.9,v:.62+z*.1,roll:i*2.3,spin:(i%2?1:-1)*(.75+(i%3)*.2),yaw:(i%2?1:-1)*(.15+(i%4)*.13),c:.2+(i%3)*.09}});
  requestAnimationFrame(frame);
};
const frame=now=>{
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;const A=innerWidth/innerHeight,shift=(scrollY-sy)/innerHeight*2*.35;sy=scrollY;
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(U.A,A);
  bills=bills.filter(b=>{
    if((b.wait-=dt)>0)return true;
    b.t+=dt;const s=Math.sin(b.t*1.7);b.y+=shift-dt*b.v*(1-.35*Math.cos(b.t*3.4));b.roll+=dt*b.spin*(1+.4*s);
    const near=(4-b.z)/4;
    if(b.y<-near-b.h*1.3||b.y>near+b.h*4)return false;
    gl.uniformMatrix3fv(U.R,false,turn(b.roll,s*.38,b.yaw+s*.16));
    gl.uniform3f(U.P,b.lane*A*near+s*b.h*.55,b.y*1,b.z);gl.uniform1f(U.S,b.h);gl.uniform1f(U.C,b.c+.08*Math.sin(b.t*2.3));gl.uniform1f(U.F,b.t*3);
    gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);return true;
  });
  if(bills.length)requestAnimationFrame(frame);else{on=false;cv.style.display='none'}
};
// draw the two sides of the note, and warm up the shader, while the page is idle
const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:4000}):setTimeout(f,300);
const warm=()=>{if(inked<2){ink1();idle(warm)}else if(!on){size();gl.uniform1f(U.A,1);gl.uniform1f(U.S,0);gl.uniform3f(U.P,0,0,0);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)}};
if(document.readyState==='complete')idle(warm);else addEventListener('load',()=>idle(warm));
new IntersectionObserver(([e])=>{if(e.isIntersecting)drop()},{threshold:.6}).observe(pick);
}
}
