// ইমোশন প্রোফাইল: বীরত্ব ও অনুপ্রেরণা (Heroic Inspiration)
const HI_MODE=(()=>{const NAME=/shaheed|shahid|ye[ _-]*keh|শহীদ|শহিদ/i;
let auto=false,keep=null,prev=0,e=0,peak=.25,power=0,zoom=1,fade=0,dir=0,age=0;
const btn=document.createElement('button');btn.textContent='✦ বীরত্ব';document.getElementById('mp').appendChild(btn);
function enter(){if(state=='nasheed')return;keep={state,P,cam,scarf};P=man(0,0,100,1);P.noGun=1;P.tilt=.14;cam={x:0,y:-60};scarf=[];state='nasheed';fade=1;prev=0;power=0;peak=.25;dir=0;age=0}
function exit(){if(state!="nasheed")return;auto=false;({P,cam,scarf}=keep);state=keep.state=='play'?'pause':keep.state;keep=null}
btn.onclick=()=>{ac||audio();state=='nasheed'?exit():enter();btn.blur()};
music.addEventListener('play',()=>{if(NAME.test(document.getElementById("mn").textContent)){if(state!="nasheed"){enter();auto=true}}else if(auto)exit()});
C.addEventListener('pointerdown',ev=>{if(state!='nasheed')return;ev.stopImmediatePropagation();ev.preventDefault();const d=pt(ev)[0]<W/2?-1:1;dir=dir==d?0:d},true);
// গানের তীব্রতা ও অংশ অনুযায়ী 0..1
function listen(dt,t){const l=AU.level();let want=.15;
if(l>=0){e+=(l-e)*Math.min(1,dt*1.5);peak=Math.max(e,peak*(1-dt*.01),.15);want=Math.max(0,Math.min(1,(e/peak-.55)/.42));
const d=music.duration,c=music.currentTime;if(d)want*=Math.min(1,.25+c/25,.15+(d-c)/20)}
else if(!music.src)want=.4+.3*Math.sin(t*.25);
power+=(want-power)*Math.min(1,dt*.7)}
function walk(dt,t){const k=(KD.has('KeyD')||KD.has('ArrowRight')?1:0)-(KD.has('KeyA')||KD.has('ArrowLeft')?1:0)||dir;
P.vx+=(k*(72+power*14)-P.vx)*Math.min(1,dt*2.5);if(!k&&Math.abs(P.vx)<3)P.vx=0;if(k)P.face=k;P.x+=P.vx*dt;P.ph+=Math.min(1,Math.abs(P.vx)/72)*dt*4.6;
const nx=P.x-P.face*5,ny=-75;if(scarf.length!=12)scarf=Array.from({length:12},()=>[nx,ny]);scarf[0]=[nx,ny];
for(let i=1;i<12;i++){const q=scarf[i],p=scarf[i-1];q[0]+=(-P.face*(60+power*80)+Math.sin(t*2-i*.6)*18)*dt;q[1]+=(70-power*40+Math.sin(t*4-i*.8)*30*i/6)*dt;const x=q[0]-p[0],y=q[1]-p[1],d=Math.hypot(x,y)||1;q[0]=p[0]+x/d*7;q[1]=p[1]+y/d*7}
cam.x+=(P.x+P.face*90-cam.x)*Math.min(1,dt*1.2);zoom+=(1.4-power*.45-zoom)*Math.min(1,dt*.6)}
const mix=(a,b)=>'rgb('+a.map((v,i)=>v+(b[i]-v)*power|0)+')';
// বিশাল খিলান ও মিনার, তিন স্তরে
function arches(par,gap,w,h,col,base){const off=cam.x*par;g.fillStyle=col;
for(let i=Math.floor((off-W)/gap);i*gap<off+W*1.5;i++){const x=i*gap-off+W/2,r=w/2;
g.beginPath();g.moveTo(x-r,base);g.lineTo(x-r,base-h);g.quadraticCurveTo(x-r,base-h-r,x,base-h-r*1.5);g.quadraticCurveTo(x+r,base-h-r,x+r,base-h);g.lineTo(x+r,base);
g.lineTo(x+r*.62,base);g.lineTo(x+r*.62,base-h*.72);g.quadraticCurveTo(x+r*.55,base-h*.98,x,base-h*1.08);g.quadraticCurveTo(x-r*.55,base-h*.98,x-r*.62,base-h*.72);g.lineTo(x-r*.62,base);g.fill();
g.fillRect(x+gap*.5-9,base-h*1.35,18,h*1.35);g.beginPath();g.arc(x+gap*.5,base-h*1.35,15,0,7);g.fill()}}
// ভাঙা স্তম্ভ
function ruins(par,gap,h,col,base){const off=cam.x*par;g.fillStyle=col;for(let i=Math.floor((off-W)/gap);i*gap<off+W*1.5;i++){const x=i*gap-off+W/2,k=h*(.45+Math.abs(Math.sin(i*12.9))*.75),w=34+Math.abs(i%3)*12;
g.beginPath();g.moveTo(x,base);g.lineTo(x,base-k);g.lineTo(x+w*.35,base-k+22);g.lineTo(x+w*.6,base-k-10);g.lineTo(x+w,base-k+30);g.lineTo(x+w,base);g.fill();g.fillRect(x+w+14,base-16,40,16)}}
// পাহাড়
function peaks(par,gap,h,col,base){const off=cam.x*par;g.fillStyle=col;for(let i=Math.floor((off-W)/gap)-1;i*gap<off+W*1.5;i++){const x=i*gap-off+W/2,k=h*(.65+Math.abs(Math.sin(i*7.3))*.45);
g.beginPath();g.moveTo(x-gap*.7,base);g.lineTo(x-gap*.12,base-k*.8);g.lineTo(x,base-k);g.lineTo(x+gap*.18,base-k*.7);g.lineTo(x+gap*.75,base);g.fill()}}
function scene(){const now=performance.now(),t=now/1000,dt=Math.min(.033,prev?(now-prev)/1000:.016);prev=now;listen(dt,t);walk(dt,t);
age+=dt;const pr=music.duration?music.currentTime/music.duration:Math.min(1,age/240),ease=(u,v)=>{const k=Math.max(0,Math.min(1,(pr-u)/(v-u)));return k*k*(3-2*k)},a=ease(.28,.38),b=ease(.68,.78);
const floor=H*.76;g.setTransform(Z,0,0,Z,0,0);
const sky=g.createLinearGradient(0,0,0,floor);sky.addColorStop(0,mix([8,10,30],[45,30,70]));sky.addColorStop(1,mix([40,38,70],[240,160,70]));g.fillStyle=sky;g.fillRect(0,0,W,H);
const dawn=g.createLinearGradient(0,0,0,floor);dawn.addColorStop(0,'rgba(90,130,200,'+b*.65+')');dawn.addColorStop(1,'rgba(255,190,120,'+b*.8+')');g.fillStyle=dawn;g.fillRect(0,0,W,floor);
for(let i=0;i<60;i++){g.globalAlpha=(1-power*.8)*(1-b)*(.4+.4*Math.sin(t+i));circ((i*137)%W,(i*71)%(H*.5),1.3,'#fff')}g.globalAlpha=1;
const sx=W*.66,sy=floor-50-power*70-pr*160,glow=g.createRadialGradient(sx,sy,10,sx,sy,190+power*230);glow.addColorStop(0,'rgba(255,225,160,'+(.35+power*.55)+')');glow.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=glow;g.fillRect(0,0,W,H);
g.save();g.translate(sx,sy);g.fillStyle='rgba(255,220,150,'+power*.09+')';for(let i=0;i<10;i++){g.rotate(PI/5+Math.sin(t*.1)*.002);g.beginPath();g.moveTo(0,0);g.lineTo(W,-35);g.lineTo(W,35);g.fill()}g.restore();
g.save();g.translate(W/2,floor);g.scale(zoom,zoom);g.translate(-W/2,-floor);
if(a<1){g.globalAlpha=1-a;ruins(.15,190,150,'#25233c',floor);ruins(.45,260,230,'#161428',floor)}
if(a>0&&b<1){g.globalAlpha=a*(1-b);peaks(.1,520,300,mix([40,40,70],[150,95,90]),floor);peaks(.35,380,190,mix([24,24,46],[90,56,64]),floor)}
if(b>0){g.globalAlpha=b;peaks(.06,600,150,'#8d7191',floor);arches(.25,620,300,240,'#5d4060',floor);arches(.6,900,330,300,'#38243c',floor)}
g.globalAlpha=1;
g.fillStyle=mix([18,15,28],[60,38,34]);g.fillRect(-W,floor,W*3,H);g.fillStyle='rgba(255,210,130,'+(.25+power*.5)+')';g.fillRect(-W,floor,W*3,3);
g.translate(W/2-cam.x,floor);
for(let i=Math.floor((cam.x-W)/340);i*340<cam.x+W;i++){const x=i*340+120,f=1+Math.sin(t*4+i)*.08;box(x-3,-95,6,95,'#15101c');const q=g.createRadialGradient(x,-104,2,x,-104,(40+power*55)*f);q.addColorStop(0,'rgba(255,205,110,.9)');q.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=q;g.fillRect(x-110,-214,220,220)}
cape();skin=SH.s?'s'+SH.s:'';{const v=P.vx;P.vx=Math.sign(v)*200*Math.min(1,Math.abs(v)/72);draw(P,HERO);P.vx=v}skin='';
for(let i=0;i<50;i++){const k=(t*(.03+power*.07)+i*.137)%1;g.globalAlpha=(1-k)*(.3+power*.6);circ(cam.x+((i*193)%W)-W/2+Math.sin(t+i)*15,60-k*H*.8,1.5+i%3*.6,'#ffdf9a')}
g.globalAlpha=1;g.restore();
const bar=22+(1-power)*18;box(0,0,W,bar,'#000');box(0,H-bar,W,bar,'#000');
txt(['ধ্বংসস্তূপ','পাহাড়ি পথ','ভোরের চূড়া'][b>.5?2:a>.5?1:0]+'  •  ট্যাপে দৌড় শুরু বা থামান',W/2,bar+18,15,'#ffe7b8');
if(fade>0){g.globalAlpha=fade;box(0,0,W,H,'#000');g.globalAlpha=1;fade-=dt*.5}}
const r0=render;render=function(){state=='nasheed'?scene():r0()};
return{enter,exit}})();
