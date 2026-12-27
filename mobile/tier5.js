// Bậc 5: a complete fall, impact and ember cycle every 3 seconds.
function celestialStrike(team,mid,age,arenaFloor){
 const sun=team===1,dir=sun?-1:1
 const u=(age%3)/3
 if(age>=9||u>=.97)return
 const violet=sun?'#ff963b':'#6721f2',pink=sun?'#ffde72':'#ff46bb',light=sun?'#fffbc7':'#ffd4ff'
 const sy=c.getTransform().d
 c.save()
 c.translate(mid*.68+540*.32+dir*260,arenaFloor)
 c.scale(1,1/sy)
 const fall=Math.min(1,u/.42)
 const burst=Math.max(0,(u-.42)/.55)
 const fade=Math.min(1,u*14,(.97-u)*5)
 c.globalAlpha=fade
 // Landing footprint remains visible after the flare.
 c.save();c.scale(1,.18)
 glow(0,0,163,violet);glow(0,0,94,pink)
 ring(0,0,113+28*burst,1,light,2)
 ring(0,0,85+12*Math.sin(u*tau*3),1,pink,3)
 c.restore()
 if(u<.5){
  const pos=t=>{
   const h=1-t
   const bend=sun?Math.sin(t*10)*84*Math.sqrt(h):Math.sin(t*12)*12*h
   return [-dir*(h*218+bend),-465*sy*(1-t*t*.66-t*.34)-18]
  }
  const [x,y]=pos(fall)
  c.save()
  c.globalAlpha*=Math.min(1,(.5-u)*12.5)
  // Color and taper are sampled along the curved trajectory.
  for(let j=40;j>0;j--){
   const k=j/40,t=fall-k*.52
   if(t<0)continue
   const [a,b]=pos(t),[p,q]=pos(t+.0135)
   const w=(1-k)*20+1
   c.lineCap='round'
   c.strokeStyle=sun?'#ffad3730':'#4111a445'
   c.lineWidth=w*2.8;c.beginPath();c.moveTo(a,b);c.lineTo(p,q);c.stroke()
   c.strokeStyle=sun?(k>.81?'#749fff':k>.62?'#ff97bd':k>.24?'#ffda75':'#fffadb'):(k>.68?'#5530b7':k>.39?'#b949df':k>.18?'#ff68a7':'#ffc3a3')
   c.lineWidth=w;c.stroke()
   if(j%4===0)star(a+Math.sin(j*7)*26,b+Math.cos(j)*21,2+5*(1-k),light)
  }
  glow(x,y,72,violet);glow(x,y,46,pink)
  c.translate(x,y)
  if(sun){
   c.rotate(14*u)
   ring(0,0,32,.95,'#ffe794',3)
   for(let j=0;j<3;j++){c.rotate(2.1);ring(0,0,42,.35,'#fff7bf',2)}
   star(0,0,31,'#fff')
  }else{
   c.rotate(-.5)
   poly([[-14,-16],[-5,-64],[5,-34],[16,-28],[8,8],[0,23]],'#ff967e')
   poly([[-8,-14],[0,-38],[9,-9],[0,19]],'#fffde2')
  }
  c.restore()
 }
 if(u>=.42){
  const b=burst,open=Math.min(1,b*5),r=160*(1-(1-open)**3)
  c.save();c.globalAlpha*=Math.min(1,Math.max(0,1.55-b*2.25))
  // Translucent hemisphere and incandescent center.
  const dome=c.createRadialGradient(0,-20,0,0,-20,r+1)
  dome.addColorStop(0,'#fffde5');dome.addColorStop(.35,pink);dome.addColorStop(.85,violet+'af');dome.addColorStop(1,light+'33')
  c.fillStyle=dome;c.beginPath();c.arc(0,0,r,Math.PI,tau);c.fill()
  glow(0,-44,186*open,pink)
  glow(0,-47,104*open,'#fff7ca')
  c.fillStyle='#ffffda';c.beginPath();c.arc(0,-45,34*open,0,tau);c.fill()
  for(let j=0;j<16;j++){
   const a=(j+.4)*Math.PI/16
   const l=(120+95*Math.sin(j*6.7)**2)*open
   const dx=Math.cos(a),dy=-Math.sin(a)
   poly([[dx*l,dy*l],[dx*l*.42-5,dy*l*.42],[dx*l*.52+5,dy*l*.52]],j%2?light:pink)
  }
  if(sun){
   for(let j=0;j<4;j++){
    c.save();c.translate(0,-44-j*9);c.rotate(-.28+.15*Math.sin(b*10+j*.6))
    ring(0,0,(124+j*23)*open,.21,j%2?'#fffccc':'#ffb544',13-j*3)
    c.restore()
   }
   star(0,-74,111*open,'#fffef2')
  }
  for(const side of [-1,1]){
   c.save();c.scale(side*open,open)
   for(let j=0;j<3;j++){
    const h=105-j*32,w=164+j*12
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(70,-h*.87,w,-h)
    c.quadraticCurveTo(w*.57,-9,85,0)
    c.fillStyle=grad(0,0,w,-h,sun?'#a34c28':'#391072',j===1?pink:violet,light);c.fill()
   }
   c.restore()
  }
  c.restore()
  for(let j=0;j<39;j++){
   const a=j*2.4,v=80+135*Math.sin(j*17)**2
   const x=Math.cos(a)*v*Math.sqrt(b),y=-Math.abs(Math.sin(a))*v*b*3.1+230*b*b
   if(y>8)continue
   glow(x,y,10,pink);star(x,y,2+5*Math.sin(j+9*b)**2,light)
  }
  star(0,-19,27*(1-b),light)
 }
 c.restore()
}
