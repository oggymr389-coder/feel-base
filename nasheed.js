// ইমোশন প্রোফাইল: বীরত্ব ও অনুপ্রেরণা (Heroic Inspiration)
const HI_MODE=(()=>{const NAME=/shaheed|shahid|ye[ _-]*keh|শহীদ|শহিদ/i;
let auto=false,keep=null,prev=0,e=0,peak=.25,power=0,zoom=1,fade=0,dir=0;
const btn=document.createElement('button');btn.textContent='✦ বীরত্ব';document.getElementById('mp').appendChild(btn);
function gait(r,L){const A=.32*L,w=Math.min(1,Math.abs(P.vx)/28),u=(P.dist/(2*A/.62*r.s*P.sc))%1,h=L*(.93+.012*w*Math.cos(4*PI*(u-.31)));
const foot=i=>{const v=(u+i*.5)%1;let x,lift=0;if(v<.62)x=A-2*A*v/.62;else{const k=(v-.62)/.38;x=-A+2*A*k*k*(3-2*k);lift=Math.sin(PI*k)*.08*L}return[x*w+(i?-1:1)*.05*L*(1-w),lift*w]};
const leg=([x,lift])=>ik(0,0,-x,h-lift,r.leg).map(a=>-a),f0=foot(0),a=.2*f0[0]/A*w;
return{h,legs:[leg(f0),leg(foot(1))],lean:.015+.025*w,f:[a+.03,a-.13],b:[.03-a,-.13-a]}}
function enter(){if(state=='nasheed')return;keep={state,P,cam,scarf};P=man(0,0,100,1);P.noGun=1;P.gait=gait;P.dist=0;cam={x:0,y:-60};scarf=[];state='nasheed';fade=1;prev=0;power=0;peak=.25;dir=0}
function exit(){if(state!="nasheed")return;auto=false;({P,cam,scarf}=keep);state=keep.state=='play'?'pause':keep.state;keep=null}
btn.onclick=()=>{ac||audio();state=='nasheed'?exit():enter();btn.blur()};
music.addEventListener('play',()=>{if(NAME.test(document.getElementById("mn").textContent)){if(state!="nasheed"){enter();auto=true}}else if(auto)exit()});
C.addEventListener('pointerdown',ev=>{if(state!='nasheed')return;ev.stopImmediatePropagation();ev.preventDefault();dir=pt(ev)[0]<W/2?-1:1},true);
for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>dir=0);
// গানের তীব্রতা ও অংশ অনুযায়ী 0..1
function listen(dt,t){const l=AU.level();let want=.15;
if(l>=0){e+=(l-e)*Math.min(1,dt*1.5);peak=Math.max(e,peak*(1-dt*.01),.15);want=Math.max(0,Math.min(1,(e/peak-.55)/.42));
const d=music.duration,c=music.currentTime;if(d)want*=Math.min(1,.25+c/25,.15+(d-c)/20)}
else if(!music.src)want=.4+.3*Math.sin(t*.25);
power+=(want-power)*Math.min(1,dt*.7)}
function walk(dt,t){const k=(KD.has('KeyD')||KD.has('ArrowRight')?1:0)-(KD.has('KeyA')||KD.has('ArrowLeft')?1:0)||dir;
P.vx+=(k*(36+power*12)-P.vx)*Math.min(1,dt*1.8);if(!k&&Math.abs(P.vx)<3)P.vx=0;if(k)P.face=k;P.x+=P.vx*dt;P.dist+=Math.abs(P.vx)*dt;P.ph+=Math.abs(P.vx)*dt*.052;
const nx=P.x-P.face*5,ny=-75;if(scarf.length!=12)scarf=Array.from({length:12},()=>[nx,ny]);scarf[0]=[nx,ny];
for(let i=1;i<12;i++){const q=scarf[i],p=scarf[i-1];q[0]+=(-P.face*(60+power*80)+Math.sin(t*3-i*.6)*18)*dt;q[1]+=(70-power*40+Math.sin(t*6-i*.8)*30*i/6)*dt;const x=q[0]-p[0],y=q[1]-p[1],d=Math.hypot(x,y)||1;q[0]=p[0]+x/d*7;q[1]=p[1]+y/d*7}
cam.x+=(P.x+P.face*90-cam.x)*Math.min(1,dt*1.2);zoom+=(1.4-power*.45-zoom)*Math.min(1,dt*.6)}
const mix=(a,b)=>'rgb('+a.map((v,i)=>v+(b[i]-v)*power|0)+')';
// বিশাল খিলান ও মিনার, তিন স্তরে
function arches(par,gap,w,h,col,base){const off=cam.x*par;g.fillStyle=col;
for(let i=Math.floor((off-W)/gap);i*gap<off+W*1.5;i++){const x=i*gap-off+W/2,r=w/2;
g.beginPath();g.moveTo(x-r,base);g.lineTo(x-r,base-h);g.quadraticCurveTo(x-r,base-h-r,x,base-h-r*1.5);g.quadraticCurveTo(x+r,base-h-r,x+r,base-h);g.lineTo(x+r,base);
g.lineTo(x+r*.62,base);g.lineTo(x+r*.62,base-h*.72);g.quadraticCurveTo(x+r*.55,base-h*.98,x,base-h*1.08);g.quadraticCurveTo(x-r*.55,base-h*.98,x-r*.62,base-h*.72);g.lineTo(x-r*.62,base);g.fill();
g.fillRect(x+gap*.5-9,base-h*1.35,18,h*1.35);g.beginPath();g.arc(x+gap*.5,base-h*1.35,15,0,7);g.fill()}}
function scene(){const now=performance.now(),t=now/1000,dt=Math.min(.033,prev?(now-prev)/1000:.016);prev=now;listen(dt,t);walk(dt,t);
const floor=H*.76;g.setTransform(Z,0,0,Z,0,0);
const sky=g.createLinearGradient(0,0,0,floor);sky.addColorStop(0,mix([8,10,30],[45,30,70]));sky.addColorStop(1,mix([40,38,70],[240,160,70]));g.fillStyle=sky;g.fillRect(0,0,W,H);
for(let i=0;i<60;i++){g.globalAlpha=(1-power*.8)*(.4+.4*Math.sin(t+i));circ((i*137)%W,(i*71)%(H*.5),1.3,'#fff')}g.globalAlpha=1;
const sx=W*.66,sy=floor-80-power*150,glow=g.createRadialGradient(sx,sy,10,sx,sy,190+power*230);glow.addColorStop(0,'rgba(255,225,160,'+(.35+power*.55)+')');glow.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=glow;g.fillRect(0,0,W,H);
g.save();g.translate(sx,sy);g.fillStyle='rgba(255,220,150,'+power*.09+')';for(let i=0;i<10;i++){g.rotate(PI/5+Math.sin(t*.1)*.002);g.beginPath();g.moveTo(0,0);g.lineTo(W,-35);g.lineTo(W,35);g.fill()}g.restore();
g.save();g.translate(W/2,floor);g.scale(zoom,zoom);g.translate(-W/2,-floor);
arches(.12,430,240,190,mix([32,30,56],[150,95,80]),floor);arches(.3,620,300,240,mix([22,20,42],[92,55,58]),floor);arches(.65,900,330,300,mix([13,12,28],[48,28,38]),floor);
g.fillStyle=mix([18,15,28],[60,38,34]);g.fillRect(-W,floor,W*3,H);g.fillStyle='rgba(255,210,130,'+(.25+power*.5)+')';g.fillRect(-W,floor,W*3,3);
g.translate(W/2-cam.x,floor);
for(let i=Math.floor((cam.x-W)/340);i*340<cam.x+W;i++){const x=i*340+120,f=1+Math.sin(t*4+i)*.08;box(x-3,-95,6,95,'#15101c');const q=g.createRadialGradient(x,-104,2,x,-104,(40+power*55)*f);q.addColorStop(0,'rgba(255,205,110,.9)');q.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=q;g.fillRect(x-110,-214,220,220)}
cape();skin=SH.s?'s'+SH.s:'';draw(P,HERO);skin='';
for(let i=0;i<50;i++){const k=(t*(.03+power*.07)+i*.137)%1;g.globalAlpha=(1-k)*(.3+power*.6);circ(cam.x+((i*193)%W)-W/2+Math.sin(t+i)*15,60-k*H*.8,1.5+i%3*.6,'#ffdf9a')}
g.globalAlpha=1;g.restore();
const bar=22+(1-power)*18;box(0,0,W,bar,'#000');box(0,H-bar,W,bar,'#000');
txt('বীরত্ব ও অনুপ্রেরণা  •  হাঁটতে ডান বা বাম পাশ চেপে ধরুন',W/2,bar+18,15,'#ffe7b8');
if(fade>0){g.globalAlpha=fade;box(0,0,W,H,'#000');g.globalAlpha=1;fade-=dt*.5}}
const r0=render;render=function(){state=='nasheed'?scene():r0()};
return{enter,exit}})();
