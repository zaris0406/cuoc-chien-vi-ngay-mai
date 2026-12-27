const spellNames=[
 ['', 'Huyết Tiễn','Ma Hỏa','Vực Thẳm','Thiên Thạch'],
 ['', 'Phong Tiễn','Tinh Tú','Thánh Lôi','Tinh Quang']
]
const castQueue=[]
const castLength=1.65
function pruneCasts(){
 for(let p=castQueue.length-1;p>=0;p--){
  const page=castQueue[p]
  page.items=page.items.filter(a=>time<a.until&&ranks[a.t][a.i]>0)
  if(!page.items.length||time>=page.start+castLength)castQueue.splice(p,1)
 }
 if(castQueue.length){
  const start=Math.min(time,castQueue[0].start)
  castQueue.forEach((p,j)=>p.start=start+j*castLength)
 }
}
function announceCast(t,i,user){
 pruneCasts()
 let page=castQueue.at(-1)
 if(!page||page.items.length===2||time-page.start>.12){
  // Bound the backlog to five pages. Replace the oldest waiting page on overload.
  if(castQueue.length>=5){
   castQueue.splice(1,1)
   castQueue.slice(1).forEach(p=>p.start-=castLength)
  }
  page={start:page?page.start+castLength:time,items:[]}
  castQueue.push(page)
 }
 page.items.push({t,i,user,until:time+10})
}
function drawCasts(){
 pruneCasts()
 const page=castQueue[0]
 if(!page||time<page.start)return
 const age=time-page.start
 const k=Math.min(1,age/.14,(castLength-age)/.25)
 const sy=c.getTransform().d
 c.save()
 c.translate(540,canvas.height*.46);c.scale(.82,.92/sy)
 c.globalAlpha=k
 for(let j=0;j<page.items.length;j++){
  c.save()
  if(page.items.length===2){c.translate(0,j?97:-97);c.scale(.97,.97)}
  drawCast(page.items[j],age,k)
  c.restore()
 }
 c.restore()
}
function prestigeFrame(royal,hot,ice,age){
 const metal=royal?['#fff9be','#ffcb52','#aa5018','#ffed94','#fff8dc']:['#fff',ice,hot,'#482678',ice]
 const rim=grad(0,-86,0,86,...metal)
 const trim=royal?'#ffdc74':ice
 const spread=1-(1-Math.min(1,age/.32))**3
 for(const s of [-1,1]){
  c.save();c.scale(s,1);c.translate(418,0)
  glow(30,0,160,royal?'#ffad3366':hot+'80')
  c.scale(.25+.75*spread,1)
  if(royal){
   c.rotate(.045*Math.sin(age*5)-.14*(1-spread))
   for(let j=5;j>=0;j--){
    const x=230-17*j,y=-115+34*j
    const base=14*j-52
    const shade=grad(40,base,x,y,'#76350b','#ffba36','#fffad0','#ffa82e')
    poly([[0,base],[x*.56,base-3],[x,y],[x-34,y+39],[x*.54,base+26],[0,base+38]],shade,'#6d3617',2)
    poly([[46,base+19],[x*.56,base+4],[x-8,y+8],[x*.61,base+12]],'#fffce3')
   }
  }else{
   for(let j=-2;j<=2;j++){
    const y=44*j,x=177-Math.abs(j)*24+Math.sin(age*6+j)*10
    poly([[0,0],[x*.64,y*.55-18],[x,y],[x*.6,y*.7+12]],rim,ice,1.5)
    poly([[0,0],[x*.58,y*.68],[x,y]],'#211233bb')
   }
  }
  c.restore()
 }
 const face=grad(0,-82,0,82,royal?'#773b18':'#40226a','#131126','#100b20',royal?'#4b2419':'#171434')
 poly([[-515,0],[-435,-80],[435,-80],[515,0],[435,80],[-435,80]],face,rim,7)
 for(const s of [-1,1]){
  c.save();c.scale(s,1)
  poly([[0,-71],[426,-71],[493,0],[426,71],[0,71],[424,68],[484,0],[424,-68]],trim)
  poly([[435,0],[485,-34],[534,0],[485,34]],'#24152f',rim,5)
  poly([[456,0],[485,-22],[515,0],[485,22]],grad(456,-12,510,14,ice,hot,'#271442'),trim)
  star(485,0,10+5*Math.sin(age*8), 'white')
  const x=440*(age*1.25%1)
  star(x,s*80,14,trim)
  c.restore()
 }
 if(royal){
  c.save();c.translate(0,-77)
  glow(0,-14,68,'#ffb222aa')
  const crown=grad(0,-52,0,8,'#ffdf5c','#fffacb','#ffc742','#a74c0e')
  poly([[-160,0],[-54,-9],[-73,-42],[-29,-20],[0,-58],[29,-20],[73,-42],[54,-9],[160,0],[0,10]],crown,'#753b11',3)
  poly([[-18,-19],[0,-46],[18,-19],[0,4]],hot,'#fff9ca',3)
  star(0,-22,15,'#fff')
  c.restore()
 }
}
function drawCast({t,i,user},age,k){
 const dir=t?-1:1,hot=t?'#38cfff':'#e24eff',ice=t?'#afffff':'#ffe1ff'
 const seed=n=>Math.abs(Math.sin(n*834.31)*4937)%1
 const wide=1-(1-k)**3
 c.translate(dir*(wide-1)*320,0)
 c.scale(.95+wide*.05,wide)
 c.transform(1,-.034,0,1,0,0)
 const edge=t?'#123b66':'#49175f'
 const ink=grad(-570,0,570,0,'transparent',edge,'#100c21','#110b1d',edge,'transparent')
 // Torn ink silhouette, with tapered streaks along both edges.
 for(let side of [-1,1]){
  for(let n=0;n<24;n++){
   const x=side*(250+seed(n)*146),y=(seed(n+5)-.5)*158
   poly([[x,y-7],[side*(396+seed(n+30)*205),y-11],[x,y+10]],n%5?edge+'cc':hot)
  }
 }
 const line=[]
 for(let s of [-1,1])for(let n=0;n<=60;n++)line.push([s*(540-n*18),s*(76+seed(n+70*s)*9)])
 poly(line,ink)
 if(i>=3)prestigeFrame(i===4,hot,ice,age)
 glow(-dir*345,0,147,hot+'ca')
 // Forked lightning, held for several frames for legibility.
 for(let s of [-1,1]){
  let x=s*(i>=3?590:528),y=0
  for(let n=0;n<18;n++){
   const a=seed(n+Math.floor(age*9)*23+s*152)
   const nx=x-s*(11+a*15),ny=(a-.5)*64+(s*(n/18)*73)
   c.save();c.shadowColor=i===4?'#ffb433':hot;c.shadowBlur=12
   if(i>=3){c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.strokeStyle=i===4?'#ffd877':hot;c.lineWidth=6;c.stroke()}
   poly([[x,y],[nx,ny-3],[nx,ny+2]],ice)
   if(n%3===1)poly([[nx,ny-2],[nx+s*60,ny+65*(a-.5)],[nx,ny+2]],hot)
   c.restore();x=nx;y=ny
  }
 }
 for(let n=0;n<38;n++){
  const f=(age*.64+seed(n))%1,s=n%2?-1:1
  const x=s*(240+f*330),y=(seed(n+20)-.5)*228
  if(i===4)star(x,y,12*(1-f),n%3?'#ffde65':'#fff')
  else if(n%4===0)star(x,y,9*(1-f),ice)
  else poly([[x,y],[x+s*35*f,y-7],[x,y+3]],n%3?hot:ice)
 }
 // Portrait and text change sides without mirroring the lettering.
 const im=heroes[t][i],w=217*im.width/im.height
 c.save();c.translate(-dir*354,0)
 c.beginPath();c.moveTo(-148,-114);c.lineTo(148,-114);c.lineTo(148,76);c.lineTo(-148,76);c.closePath();c.clip()
 c.shadowColor=hot;c.shadowBlur=18
 c.drawImage(im,-w/2,-101+Math.max(0,.22-age)*100,w,217)
 c.restore()
 c.translate(dir*49,0)
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 c.font='bold 31px system-ui'
 const suffix=' đã thi triển',sw=c.measureText(suffix).width
 const uw=Math.min(365,c.measureText(user).width)
 c.fillStyle=ice;c.fillText(user,-sw/2,-41,365)
 c.fillStyle='#fff';c.fillText(suffix,uw/2,-41)
 c.save();c.translate(0,25);c.transform(1,0,-.18,1,0,0)
 c.scale(1+Math.max(0,.24-age)*.65,1)
 const title=spellNames[t][i].toUpperCase()
 c.font='1000 75px "Segoe UI Black",system-ui'
 c.lineWidth=10;c.strokeStyle='#0d061d';c.strokeText(title,0,3,556)
 c.shadowColor=i===4?'#ffc445':hot;c.shadowBlur=12
 if(i===4){
  c.strokeStyle='#ffeab0';c.lineWidth=4;c.strokeText(title,0,0,556)
  const start=-280-560*(age*.65%1)
  c.fillStyle=grad(start,0,start+1120,0,...rainbow,...rainbow,rainbow[0])
 }else c.fillStyle=grad(0,-37,0,35,'white','white',ice,hot)
 c.fillText(title,0,0,556)
 c.restore()
 const sweep=Math.min(1,age/.36)
 glow(-dir*480+dir*960*sweep,0,118*(1-sweep)+1,'#fffaff')
 star(-dir*480+dir*960*sweep,0,98*(1-sweep),ice)
}
