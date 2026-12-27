// Quỷ Tướng: collect, launch, spiral and rupture. Time is normalized per cast.
function abyss(mid,u){
 if(u>.91)return
 const flight=Math.max(0,Math.min(1,(u-.19)/.39))
 const x=48+(mid+135-48)*flight
 const y=-96-55*flight-60*Math.sin(Math.PI*flight)
 const hit=Math.max(0,(u-.58)/.33)
 c.save()
 c.translate(x,y)
 c.globalAlpha=Math.min(1,u*12,(.91-u)*5)
 const radius=hit?28+89*Math.sqrt(hit):10+17*Math.min(1,u/.19)
 const angle=u*31
 // Dark tapered streamers with a bright inner edge.
 if(flight>0&&hit<.45){
 const length=Math.min(305,x-48)*(1-hit/.45)
 for(let j=0;j<6;j++){
 const a=angle+j*tau/6
 c.beginPath();c.moveTo(0,0)
 for(let k=1;k<=48;k++){
 const f=k/48
 c.lineTo(-length*f,Math.sin(a-f*9)*(23+15*f)+f*22)
 }
 for(let k=48;k>=0;k--){
 const f=k/48
 c.lineTo(-length*f,Math.sin(a-f*9)*(23+15*f)+f*22-19*(1-f))
 }
 c.fillStyle=grad(0,0,-length,0,j%2?'#ffeaff':'#110924',j%2?'#7238bb':'#211053','transparent')
 c.fill()
 }
 }
 glow(0,0,radius*1.7,'#21034ccd')
 for(let j=0;j<5;j++){
 c.save();c.rotate(angle+j*tau/5)
 const r=radius*(1.18+.26*Math.sin(angle+j))
 c.beginPath();c.moveTo(-r*1.25,-r*.7)
 c.bezierCurveTo(-r*.12,-r*1.9,r*1.6,-r*.56,r*.34,r*.48)
 c.bezierCurveTo(r*1.24,-r*.61,-r*.17,-r*1.55,-r*1.25,-r*.7)
 c.fillStyle=grad(0,-r,0,r*.48,'#110927cc','#4f25aad9','#edbaff');c.fill()
 c.strokeStyle='#33166599';c.lineWidth=1.5;c.stroke()
 c.restore()
 }
 if(hit){
 const s=hit**.55
 for(let j=0;j<13;j++){
 c.save();c.rotate(j*2.4)
 const length=(63+Math.sin(j*16)*28)*(1+s)
 poly([[0,-10],[length*.42,-14],[length,0],[length*.52,-5],[0,15]],j%2?'#aa80ffc9':'#ffdbffa8')
 c.restore()
 }
 ring(0,35,172*s,.25,'#5222a9',8*(1-hit))
 ring(0,35,161*s,.25,'#e0abff',4*(1-hit))
 for(let j=0;j<23;j++){
 const a=j*2.4,r=(84+83*Math.sin(j*7)**2)*s
 c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r*.68+36*hit*hit);c.rotate(a+hit)
 const w=5+j%10
 poly([[-w,-w*.35],[w*1.5,0],[0,w*.54]],j%3?'#160c30':'#e5b2ff')
 c.restore()
 }
 }
 glow(0,0,radius,'#9859ff')
 ring(0,0,radius*.72,1,'#f9ccff',2)
 c.globalCompositeOperation='lighter'
 glow(0,0,radius*.79,'#ffe4ff')
 star(0,0,radius*(hit?.76:.48),'#fff8ff')
 c.restore()
}
