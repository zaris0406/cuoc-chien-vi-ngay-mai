const rainbow=['#ff5050','#ffa534','#fff853','#62ff86','#56f3ff','#809bff','#ed87ff']
const tau=Math.PI*2
function figure(im,x,y,h,flip=false,shadow=true){
 const w=h*im.width/im.height
 c.save()
 c.translate(x,y)
 c.scale(flip?-1:1,1/c.getTransform().d)
 if(shadow){
 c.fillStyle='#321f17a3';c.beginPath();c.ellipse(0,-2,w*.44,w*.055,0,0,tau);c.fill()
 }
 c.drawImage(im,-w/2,-h,w,h)
 c.restore()
}
function ring(x,y,r,ratio,color,line=3){
 c.beginPath();c.ellipse(x,y,r,r*ratio,0,0,tau);c.strokeStyle=color;c.lineWidth=line;c.stroke()
}
function star(x,y,r,col){
 poly([[x,y-r],[x+r*.2,y-r*.2],[x+r*.8,y],[x+r*.2,y+r*.2],[x,y+r],[x-r*.2,y+r*.2],[x-r*.8,y],[x-r*.2,y-r*.2]],col)
}
function aura(x,y,r,phase){
 glow(x,y,r*1.55,'#ffea53ee')
 c.save();c.translate(x,y);c.rotate(phase*.5)
 for(let j=0;j<28;j++){
 c.rotate(tau/28)
 const length=r*(1.17+.14*Math.cos(j*Math.PI+phase*3))
 poly([[-6,-r*.68],[0,-length],[6,-r*.68]],'#fff3a9c9')
 }
 ring(0,0,r*.94,1,'#ffe466',5);ring(0,0,r*.89,1,'#fffec3',2)
 for(let j=0;j<7;j++){
 c.rotate(tau/7)
 star(0,-r*.96,11,rainbow[j])
 }
 c.restore()
}
function skill(e,x,y,mid,age,shots){
 const i=e.i,d=e.t?-1:1
 if(!i)return
 const col=['',e.t?'#b6fb77':'#ff484f',e.t?'#76faff':'#bc82ff','#8ceaff','#fff175'][i]
 const duration=[0,1.65,2.1,2.6,3][i],u=(age%duration)/duration
 if(i===1){
 for(let n=0;n<3;n++)star(x+d*(30+n*6),y-38-n*16,3+Math.sin(age*6+n)*2,col)
 }
 if(i===2&&!e.t){
  summonSeal(u);shots.push({i,d,mid,u});return
 }
 if(i===2){
 for(let n=0;n<4;n++){
 let a=age*3+n*tau/4
 const px=x+Math.cos(a)*62,py=y-68+Math.sin(a)*23
 glow(px,py,17,e.t?'#08abff':'#7026eb');star(px,py,8,col)
 }
 }
 if(i===3&&!e.t){shots.push({i,d,mid,u});return}
 if(i===3)ring(x,y,64+u*33,.22,'rgba(61,202,255,'+(1-u)+')',5)
 if(i===4){aura(x,y-89,111,age);return}
 if(u>.6)return
 shots.push({i,x,y,d,mid,u,col})
}
function projectile({i,x,y,d,mid,u,col}){
 if(i===2&&d===1){soulFlames(mid,u);return}
 if(i===3&&d===1){abyss(mid,u);return}
 const f=u/.6,px=x+(mid-x)*f,py=y-52-75*f-85*Math.sin(f*Math.PI)
 c.save();c.globalAlpha=Math.min(1,f*8,(1-f)*6)
 if(i===3){
 for(let j=-1;j<=1;j++){
 const off=j*19
 poly([[px+off-33*d,py+36],[px+off+27*d,py-48],[px+off+12*d,py+7]],j?'#41cdff':'#fff')
 }
 }else{
 const yy=py
 c.strokeStyle=grad(px,yy,px-d*108,yy,col,'transparent')
 c.beginPath();c.moveTo(px,yy);c.lineTo(px-d*108,yy+15);c.lineWidth=i===1?2:6;c.stroke()
 star(px,yy,i===1?5:10,col)
 }
 glow(px,py,i===1?11:41,col)
 if(i===2)figure(bolts[d===1?0:1],px,py+20,41,false,false)
 c.restore()
}
function drawScene(mid){
 const sy=c.getTransform().d
 const arenaFloor=canvas.height-1070
 c.drawImage(field,0,0,1080,canvas.height)
 box(0,0,1080,canvas.height,grad(0,0,1080,0,'#39025464','transparent','#ffcc440d'))
 box(0,0,1080,canvas.height,grad(0,0,0,canvas.height,'#0d0b1ebb','transparent','transparent','#100a19aa','#0a0915'))
 const shots=[]
 for(const t of [0,1]){
 const d=t?-1:1
 const beat=Math.max(0,Math.sin(time*3.7+t*.45))**8
 let x=mid-d*(262-beat*30)
 const h=Math.min(498,canvas.height*.264)
 figure(bosses[t],x,arenaFloor-beat*8,h)
 }
 c.save();c.globalCompositeOperation='lighter'
 for(const q of particles){
 c.globalAlpha=1-q.age/.65
 star(mid+q.x,arenaFloor-115+q.y*.72,4,q.x>0?'#65eaff':'#c370ff')
 }
 c.globalAlpha=1;glow(mid,arenaFloor-105,47+Math.sin(time*7)*9,'#fff9ba')
 c.restore()
 for(const t of [0,1]){
 const cast=events.findLast(e=>e.t===t&&e.paid&&e.i===4)
 if(cast)celestialStrike(t,mid,time-cast.at,arenaFloor)
 }
 for(const t of [0,1]){
 const d=t?-1:1
 // Donations are represented by the latest contributor for each surviving rank.
 const slots=Array(5)
 for(const e of events){
 if(e.t!==t||!e.paid)continue
 for(let i=e.base;i<=e.i;i++)if(ranks[t][i])slots[i]={...e,i}
 }
 slots.forEach((e,i)=>{
 const age=time-e.at
 const step=i===0?Math.floor(age*3)%2:Math.abs(Math.sin(age*(5+i*.3)))
 const offset=[84,249,421,142,373][i]
 const x=(t?1080:0)+d*(offset-(1-Math.min(1,age*2))*(i===0?12:56)+step*(i===0?3:7))
 const rowY=arenaFloor+(i<3?170:445)
 const y=rowY-step*[4,7,13,8,11][i]
 const h=[124,134,163,199,222][i]
 c.save()
 c.translate(x,y);c.scale(1,1/sy)
 const local=[]
 skill(e,0,0,mid-x,age,local)
 for(const shot of local)shots.push({shot,x,y})
 figure(heroes[t][i],0,0,h)
 if(i===4)for(let n=0;n<14;n++){
 const a=age*2+n*4.3
 star(Math.cos(a)*100,-90+Math.sin(a)*98,4+Math.sin(n+age*5)*3,rainbow[n%7])
 }
 c.restore()
 label(Array.from(e.user).slice(0,8).join(""),x,rowY+23,24,colors[t])

 })
 }
 for(const {shot,x,y} of shots){
 c.save();c.translate(x,y);c.scale(1,1/sy);projectile(shot);c.restore()
 }
 drawCasts()
}
