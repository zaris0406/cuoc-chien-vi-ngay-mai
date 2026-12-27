// Tà Nhãn — revolving seal, portal and three staggered soul flames.
function seal(x,y,r,sx,sy,angle){
 c.save();c.translate(x,y);c.scale(sx,sy);c.rotate(angle)
 c.fillStyle='#2506509a';c.beginPath();c.arc(0,0,r,0,tau);c.fill()
 for(const scale of [1,.79,.72,.46])ring(0,0,r*scale,1,'#ca82ff',1.8)
 for(let j=0;j<20;j++){
  c.rotate(tau/20)
  ring(0,-r*.89,r*.048,1,'#cd8aff',2)
  poly([[-r*.1,-r*.7],[0,-r*.48],[r*.1,-r*.7]],'#892cf640','#bc6dff',1.4)
  if(j%2===0)ring(0,-r*.34,2.4,1,'#e9bfff',1.8)
 }
 c.restore()
}
function summonSeal(u){
 c.save()
 c.globalAlpha=Math.min(1,u*10,(1-u)*6)
 seal(0,0,81,1,.31,-u*tau*.4)
 glow(0,-15,82,'#9c32ffbf')
 for(let i=0;i<24;i++){
  const p=(u*1.7+i*.613)%1,x=Math.cos(i*34)*59
  const y=-p*164
  glow(x,y,9,'#b657ff')
  star(x,y,3.8*Math.sin(p*Math.PI),'#fff3ff')
 }
 c.restore()
}
function soulFlames(mid,u){
 const gate=78,level=-114
 c.save()
 c.globalAlpha=Math.min(1,u*7,(1-u)*5)
 seal(gate,level,71,.36,1,u*tau*.7)
 glow(gate,level,65,'#8d21ff')
 glow(gate,level,33,'#ffc1ff')
 for(let n=-1;n<=1;n++){
  const f=(u-.16-.055*(n+1))/.55
  if(f<0||f>1.22)continue
  const travel=Math.min(1,f)
  const x=gate+(mid+136-gate)*travel
  const y=level+n*45*Math.sin(Math.PI*travel)-32*travel
  c.save();c.translate(x,y)
  if(f>1){
   const k=(f-1)/.22
   c.globalAlpha=1-k
   glow(0,0,70,'#ba41ff')
   ring(0,0,8+k*61,.6,'#edb3ff',3)
   for(let j=0;j<10;j++)star(Math.sin(j*23)*k*66,-k*(66+j*7),5,'#f8bfff')
  }else{
   const length=Math.min(186,x-gate)
   for(let j=0;j<4;j++){
    const phase=26*u+j*1.8+n
    c.beginPath()
    for(let k=0;k<=60;k++){
     const a=k/60
     c.lineTo(-a*length,Math.sin(a*11+phase)*(3+12*a)-9*(1-a))
    }
    for(let k=60;k>=0;k--){
     const a=k/60
     c.lineTo(-a*length,Math.sin(a*11+phase)*(3+12*a)+(9+4*Math.sin(26*a))*(1-a))
    }
    c.fillStyle=grad(0,0,-Math.max(1,length),0,j===3?'#ffeaff':'#aa54ff',j===3?'#ce76ff':'#5d12b7','#24044800')
    c.fill()
   }
   for(let j=0;j<14;j++){
    const p=(u*3+j*.37)%1,xx=-length*p,yy=19*Math.sin(j*18+n+u*12)
    glow(xx,yy,8,'#963cff');star(xx,yy,2.9,'#fff')
   }
   glow(0,0,35,'#6612eb');glow(0,0,24,'#f7afff')
   c.fillStyle='#fff2ff';c.beginPath();c.ellipse(0,0,12,8,0,0,tau);c.fill()
   star(0,0,13,'#ffffff')
  }
  c.restore()
 }
 c.restore()
}
