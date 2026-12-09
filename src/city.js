import {rng} from './engine.js';
export function createCity(canvas,onVisit){
 const ctx=canvas.getContext('2d'),r=rng(82),keys=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w=innerWidth,h=innerHeight,scale=1,ox=0,oy=0,playing=false,last=0,clock=0,selected=-1,markers=[];
 const player={x:5.5,y:5.5},spots=[{x:2.4,y:5.5,label:'01 / NIGHT MARKET',color:'#d8f56c'},{x:7.1,y:5.5,label:'02 / CAFÃ‰ OFFLINE',color:'#69e2d3'},{x:6.2,y:9.5,label:'03 / THE UNDERPASS',color:'#be9cf5'}];
 const buildings=[];for(let x=0;x<11;x++)for(let y=0;y<11;y++){if(x===5||y===5||x===9||y===9)continue;buildings.push({x,y,z:35+r()*115,tone:Math.floor(r()*3),windows:Array.from({length:25},()=>r()>.42)});}
 const tones=[['#23394b','#142735','#0c1a29'],['#294453','#18303d','#102330'],['#343d51','#202c40','#131d30']];
 const project=(x,y,z=0)=>({x:ox+(x-y)*40*scale,y:oy+(x+y)*20*scale-z*scale});
 function poly(points,fill,stroke){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.6;ctx.stroke();}}
 function tile(x,y,s,fill,z=0){poly([project(x,y,z),project(x+s,y,z),project(x+s,y+s,z),project(x,y+s,z)],fill);}
 function box(x,y,s,z,colors){const a=project(x,y),b=project(x+s,y),c=project(x+s,y+s),d=project(x,y+s),A=project(x,y,z),B=project(x+s,y,z),C=project(x+s,y+s,z),D=project(x,y+s,z);poly([b,c,C,B],colors[2]);poly([c,d,D,C],colors[1]);poly([A,B,C,D],colors[0],'#62778a40');}
 function line(a,b,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
 function resize(){w=innerWidth;h=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);scale=Math.min(1.6,Math.max(.65,w/1000));}
 addEventListener('resize',resize);resize();
 const mapping={w:'up',ArrowUp:'up',s:'down',ArrowDown:'down',a:'left',ArrowLeft:'left',d:'right',ArrowRight:'right'};
 addEventListener('keydown',e=>{if(!playing||document.querySelector('dialog[open]'))return;const k=mapping[e.key];if(k){keys.add(k);e.preventDefault();}});
 addEventListener('keyup',e=>keys.delete(mapping[e.key]));addEventListener('blur',()=>keys.clear());
 document.querySelectorAll('[data-move]').forEach(b=>{b.onpointerdown=e=>{keys.add(b.dataset.move);b.setPointerCapture(e.pointerId);};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.move);});
 canvas.addEventListener('pointerup',e=>{if(!playing)return;const spot=markers.find(p=>Math.abs(e.clientX-p.x)<90&&Math.abs(e.clientY-p.y)<30);if(spot)onVisit(spot.i);});
 function frame(time){const dt=Math.min((time-last)/1000,.05);last=time;if(!document.hidden){clock+=dt;draw(dt);}requestAnimationFrame(frame);}
 function draw(dt){
  const blocked=!!document.querySelector('dialog[open]');if(playing&&!blocked){const speed=dt*2.8;let dx=0,dy=0;if(keys.has('up')){dx-=speed;dy-=speed;}if(keys.has('down')){dx+=speed;dy+=speed;}if(keys.has('left')){dx-=speed;dy+=speed;}if(keys.has('right')){dx+=speed;dy-=speed;}const nx=Math.max(.2,Math.min(10.8,player.x+dx)),ny=Math.max(.2,Math.min(10.8,player.y+dy));const collides=buildings.some(b=>nx>b.x-.08&&nx<b.x+.87&&ny>b.y-.08&&ny<b.y+.87);if(!collides){player.x=nx;player.y=ny;}}
  ox=w*(playing?(w<760?.57:.64):.76);oy=h*(w<760?.38:.3);if(!playing&&!reduced)ox+=Math.sin(clock*.13)*12;
  ctx.fillStyle='#080f18';ctx.fillRect(0,0,w,h);
  const glow=ctx.createRadialGradient(w*.74,h*.45,0,w*.74,h*.45,w*.65);glow.addColorStop(0,'#163b4855');glow.addColorStop(1,'#080f1800');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  tile(-1,-1,13,'#101f2b');
  for(let x=0;x<11;x++)for(let y=0;y<11;y++){tile(x,y,.98,(x===5||y===5||x===9||y===9)?'#0b1521':'#1b2b37');if(x===5||x===9)line(project(x+.5,y+.1),project(x+.5,y+.4),'#c1c3a940',1.5);if(y===5||y===9)line(project(x+.1,y+.5),project(x+.4,y+.5),'#c1c3a940',1.5);}
  // Wet street reflections and passing cars are deterministic local animation.
  for(let i=0;i<9;i++){const y=(clock*(reduced?0:.6)+i*1.55)%11;const x=i%2?5.22:9.18;tile(x,y,.32,i%3===0?'#ad627955':'#54cec644');box(x,y,.29,8,['#7d929c','#354b5e','#20384b']);const p=project(x+.3,y+.3,6);ctx.fillStyle='#f6e7a8';ctx.fillRect(p.x-2,p.y,4,2);}
  const drawables=buildings.map(b=>({order:b.x+b.y,draw:()=>{
   const cs=tones[b.tone];box(b.x,b.y,.8,b.z,cs);box(b.x+.18,b.y+.2,.3,b.z+9,['#34495a','#203340','#152633']);
   for(let floor=0;floor<Math.floor(b.z/18);floor++)for(let col=0;col<3;col++){if(!b.windows[(floor*3+col)%25])continue;const z=12+floor*18;let p=project(b.x+.13+col*.22,b.y+.805,z);ctx.fillStyle=floor%3===0?'#d8bc6a9e':'#73c9d17a';ctx.fillRect(p.x,p.y,3.5*scale,6*scale);p=project(b.x+.805,b.y+.12+col*.22,z);ctx.fillStyle='#477f9c88';ctx.fillRect(p.x,p.y,3*scale,5*scale);}
   if((b.x+b.y)%4===0){const p=project(b.x+.42,b.y+.81,b.z-10);ctx.save();ctx.translate(p.x,p.y);ctx.transform(1,.5,0,1,0,0);ctx.fillStyle=b.tone===0?'#b8ed75':'#50cece';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10;ctx.font=`bold ${8*scale}px monospace`;ctx.fillText(['NO SIGNAL','AFTER HOURS','24/7'][b.tone],-22*scale,0);ctx.restore();}
  }}));
  if(playing)drawables.push({order:player.x+player.y+.1,draw:()=>{const p=project(player.x,player.y);ctx.fillStyle='#0008';ctx.beginPath();ctx.ellipse(p.x,p.y,9*scale,4*scale,0,0,7);ctx.fill();ctx.fillStyle='#d8f56c';ctx.fillRect(p.x-4*scale,p.y-20*scale,8*scale,13*scale);ctx.fillStyle='#f1c19b';ctx.beginPath();ctx.arc(p.x,p.y-24*scale,4*scale,0,7);ctx.fill();line({x:p.x-2*scale,y:p.y-7*scale},{x:p.x-3*scale,y:p.y},'#9aa9b5',3*scale);line({x:p.x+2*scale,y:p.y-7*scale},{x:p.x+3*scale,y:p.y},'#9aa9b5',3*scale);}});
  drawables.sort((a,b)=>a.order-b.order).forEach(d=>d.draw());
  markers=[];spots.forEach((s,i)=>{const p=project(s.x,s.y,playing?35:65),pulse=reduced?0:Math.sin(clock*2+i)*3;ctx.strokeStyle=s.color;ctx.fillStyle=s.color;ctx.shadowColor=s.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y+pulse,5,0,7);ctx.fill();ctx.shadowBlur=0;line({x:p.x,y:p.y+10},project(s.x,s.y),`${s.color}88`);if(playing){ctx.font='9px monospace';const tw=ctx.measureText(s.label).width;ctx.fillStyle=selected===i?'#294238':'#0a1623ed';ctx.fillRect(p.x-tw/2-10,p.y-29,tw+20,22);ctx.strokeStyle=`${s.color}70`;ctx.strokeRect(p.x-tw/2-10,p.y-29,tw+20,22);ctx.fillStyle=s.color;ctx.fillText(s.label,p.x-tw/2,p.y-14);markers.push({x:p.x,y:p.y-18,i});}});
  if(!reduced){ctx.strokeStyle='#91bdce16';ctx.lineWidth=1;for(let i=0;i<80;i++){const x=(i*131.7-clock*35+w*5)%w,y=(i*91+clock*330)%h;line({x,y},{x:x-4,y:y+16},'#91bdce16');}}
 }
 requestAnimationFrame(frame);
 return{setPlaying(v){playing=v;keys.clear();},visit(i){selected=i;player.x=spots[i].x;player.y=spots[i].y;},clear(){keys.clear();}};
}

