const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d'),dialog=$('dialog')
const images=[],load=src=>{let im=new Image();im.src=src;images.push(im.decode());return im}
const field=load('assets/map.webp')
const dirs=['assets/ac/','assets/thien/']
const bosses=dirs.map(dir=>load(dir+'boss.png'))
const bolts=dirs.map(dir=>load(dir+'bolt.png'))
const heroes=dirs.map(dir=>Array.from({length:5},(_,i)=>load(dir+(i+1)+'.png')))
const colors=['#df9aff','#84ecff'],teams=['PHE ÁC','PHE THIỆN'],keys=['ASDFG','12345']
const names=[['Tiểu Quỷ','Cốt Cung','Tà Nhãn','Quỷ Tướng','Ma Long'],['Tu Sĩ','Tinh Cung','Thánh Nữ','Thánh Kỵ','Kim Ưng']]
const prices=[1,10,100,1000,10000],values=prices.map(price=>price*10)
const ranks=[Array(5),Array(5)]
const scores=[0n,0n]
function leader(){return scores[0]===scores[1]?2:scores[0]>scores[1]?0:1}
let mode='demo',socket,statusText='',paused=false,time,front,winner,events,particles,nextBot,round=0,delay=0
const queued=[]
const members=new Map(),seen=new Set()
let owner=null,hosts=['','']
function clearHosts(){owner=null;hosts=['','']}
function hostName(u){
 const name=typeof u?.nickname==='string'?u.nickname.trim():''
 const handle=typeof u?.uniqueId==='string'?u.uniqueId.trim().replace(/^@/,''):''
 return name||(handle?'@'+handle:'')
}
function updateHosts(event,d){
 if(['streamEnd','disconnected','disconnect'].includes(event)){clearHosts();return}
 if(event==='battleEnd'){hosts=[hostName(owner),''];return}
 if(event==='connected'||event==='roomInfo'||event==='liveIntro'){
  const next=d?.roomInfo?.owner??d?.owner??(event==='liveIntro'?d?.user??d:d)
  if(event!=='connected'&&hostName(next)){
   const side=hosts.findIndex(name=>name===hostName(next)||(next.uniqueId&&name==='@'+next.uniqueId))
   if(side!==-1){
    if(side===1)hosts.reverse()
    owner=next;hosts[0]=hostName(next);return
   }
  }
  owner=next
  hosts=[hostName(owner),'']
 }
 if(event==='linkMicBattle'&&Array.isArray(d?.battleUsers)){
  const pair=d.battleUsers.slice(0,2)
  if(owner&&pair[1]&&((owner.uniqueId&&owner.uniqueId===pair[1].uniqueId)||
    (owner.userId&&String(owner.userId)===String(pair[1].userId))))pair.reverse()
  hosts=[hostName(pair[0])||hostName(owner),hostName(pair[1])]
 }
}
function reset(){
 castQueue.length=0
 scores.fill(0n)
 ranks.forEach(row=>row.fill(0))
 time=0;front=0;winner=null;events=[];particles=[];nextBot=1;paused=false;round++;delay=0
 queued.splice(0).forEach(args=>summon(...args))
}
function summon(t,i,user='Chủ phòng',count=1,price=prices[i]){
 if(paused||!Number.isSafeInteger(count)||count<=0||!Number.isSafeInteger(price*10*count)||price<0)return
 if(winner!==null){
  if(mode==='live'&&queued.length<2000)queued.push([t,i,user,count,price])
  return
 }
 // Promotions change the unit only. Each gift scores once.
 const paid=price>0,base=i
 if(paid){
  const row=ranks[t]
  row[i]+=count
  while(i<4&&row[i]>=10){
   row[i+1]+=Math.floor(row[i]/10)
   row[i]%=10
   i++
  }
 }
 const v=paid?price*10*count:i===0?Math.min(count,100):5
 scores[t]+=BigInt(v)
 if(paid&&i>=2)announceCast(t,i,String(user))
 events.push({t,i,base,user:String(user),at:time,v,paid,promoted:i>base})
}
function receive({event,data:d}){
 if(mode!=='live')return
 updateHosts(event,d)
 if(!d)return
 const id=d.uniqueId||d.userId,user=d.nickname||id||'Khán giả'
 if(event==='chat'){
 const msg=String(d.comment).trim()
 if(['1','2'].includes(msg))members.set(id,+msg-1)
 return
 }
 let t=members.get(id)
 if(event==='like')summon(t??0,0,user,Math.max(1,+d.likeCount||1),0)
 if(event==='follow')summon(t??1,1,user,1,0)
 if(event==='gift'){
 if(+d.giftType===1&&+d.repeatEnd!==1)return
 const price=Number(d.diamondCount),count=Number(d.repeatCount??1)
 if(!Number.isSafeInteger(price)||price<1||!Number.isSafeInteger(count)||count<1)return
 if(d.msgId&&seen.has(d.msgId))return
 if(d.msgId)seen.add(d.msgId)
 if(seen.size>5000)seen.delete(seen.values().next().value)
 if(t===undefined){t=members.size%2;members.set(id,t)}
 summon(t,prices.findLastIndex(min=>price>=min),user,count,price)
 }
}
function connect(){
 let ws=socket=new WebSocket('ws://localhost:21213/')
 statusText='Đang kết nối'
 ws.onopen=()=>{if(ws===socket)statusText='Đã nối TikFinity'}
 ws.onmessage=e=>{if(ws===socket)try{receive(JSON.parse(e.data))}catch{}}
 ws.onclose=()=>{if(ws!==socket)return;clearHosts();statusText='Mất kết nối';setTimeout(()=>{if(ws===socket&&mode==='live')connect()},3000)}
}
function settings(){$('#mode').value=mode;dialog.showModal()}
$('#apply').onclick=()=>{
 mode=$('#mode').value;socket?.close();socket=null;members.clear();seen.clear()
 clearHosts();queued.length=0;reset();if(mode==='live')connect();dialog.close()
}
$('#close').onclick=()=>dialog.close()
function toggle(){if(winner!==null)reset();else if(mode!=='live')paused=!paused}
function clean(){document.body.classList.toggle('clean')}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}
for(let t of [0,1])names[t].forEach((name,i)=>{
 let btn=document.createElement('button');btn.title=teams[t]+' • '+name+' +'+values[i]
 btn.innerHTML='<img alt="" src="'+heroes[t][i].src+'"><b>'+keys[t][i]+'</b><small>'+name+'</small>'
 btn.onclick=()=>{summon(t,i);btn.blur()}
 if(t) $('nav section:last-child').prepend(btn)
 else $('nav section:first-child').append(btn)
})
;[['Tạm dừng / Tiếp tục','M8 5V19 M16 5V19',toggle],['Trận mới','M4 10a8 8 0 1 1 1 7 M4 4v6h6',reset],['Cài đặt','M3 7H8 M12 7H21 M3 17H13 M17 17H21 M8 4V10H12V4Z M13 14V20H17V14Z',settings],['Toàn màn hình','M3 9V3H9 M15 3H21V9 M3 15V21H9 M15 21H21V15',fullscreen]].forEach(([name,path,fn])=>{
 let btn=document.createElement('button');btn.title=name;btn.setAttribute('aria-label',name)
 btn.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
 btn.onclick=()=>{btn.blur();fn()};$('#tools').append(btn)
})
window.onkeydown=e=>{
 if(dialog.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return
 let k=e.key.toUpperCase()
 if(k===' '){e.preventDefault();toggle()}
 if(k==='H')clean()
 if(k==='R')reset()
 if(k==='C')settings()
 keys.forEach((row,t)=>{if(row.includes(k))summon(t,row.indexOf(k))})
}
canvas.onclick=()=>{if(winner!==null)reset();else if(paused)toggle();else if(document.body.classList.contains('clean'))clean()}
const random=n=>Math.random()*n
function step(dt){
 if(winner!==null){delay+=dt;if(mode==='live'&&delay>5)reset();return}
 if(paused||dialog.open&&mode!=='live')return
 time+=dt
 if(time>=180){time=180;winner=leader();return}
 if(mode==='demo'&&time>=nextBot){
 const t=+(Math.random()<.5+front/500)
 summon(t,Math.floor(random(5)),['Bảo Long','An Nhiên','Mèo Ú','Hải Đăng','Tử Long','Minh Anh'][Math.floor(random(6))])
 nextBot=time+.65+random(.8)
 }
 events=events.filter(e=>time-e.at<10)
 // The battlefield movement is purely visual, independent of the win condition.
 const target=Number((scores[0]-scores[1])*68n/(scores[0]+scores[1]+500n))
 front+=(target-front)*(1-Math.exp(-3*dt))
 if(Math.random()<dt*90)particles.push({x:0,y:random(210)-90,vx:random(270)-135,vy:-random(220),age:0})
 particles=particles.filter(p=>{p.age+=dt;p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=dt*270;return p.age<.65})
}
function label(s,x,y,size,color='#fff3d2',font='Arial',align='center'){
 c.save();c.translate(x,y);c.scale(1,1/c.getTransform().d);if(canvas.height>810&&size<30)size*=1.35
 const limit=size>=60||y===712?1300:440
 c.textAlign=align;c.textBaseline='middle';c.font='bold '+size+'px '+font;c.lineJoin='round';c.lineWidth=Math.max(3,size*.12);c.strokeStyle='#180e09';c.strokeText(s,0,0,limit);c.fillStyle=color;c.fillText(s,0,0,limit);c.restore()
}
function grad(x,y,X,Y,...stops){
 let g=c.createLinearGradient(x,y,X,Y);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function poly(points,fill,line,width=2){
 c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=fill;c.fill()
 if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
}
function glow(x,y,r,color){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');box(x-r,y-r,r*2,r*2,g)
}
const gold='#e8ba69'
function pkText(value,x,y,size,width,ink,shine=false){
 c.save();c.translate(x,y);c.scale(1,1/c.getTransform().d);c.transform(1,0,-.14,1,0,0)
 c.font='900 '+size+'px "Arial Black", system-ui';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 c.lineWidth=size*.18;c.strokeStyle='#17131c'
 if(shine){c.shadowColor='#ffac22';c.shadowBlur=17+6*Math.sin(time*5)}
 c.strokeText(value,0,3,width);c.shadowBlur=0
 c.fillStyle=grad(0,-size*.36,0,size*.4,'#fff',ink,shine?'#ff9a25':ink)
 c.fillText(value,0,0,width);c.restore()
}
function scoreboard(){
 const ahead=leader()
 box(0,0,1440,185,grad(0,0,0,185,'#101323ea','#10132388','transparent'))
 for(let t=0;t<2;t++){
  const x=t?1045:395,hot=t===ahead,host=mode==='live'?hosts[t]:''
  const y=mode==='live'&&hosts.some(Boolean)?91:69
  if(host)label(host,x,29,31,colors[t],'system-ui')
  if(hot){
   c.save();c.translate(x,y);c.scale(2.5,.68);glow(0,0,96,'#ffab1f80');c.restore()
   for(let j=0;j<6;j++){
    const f=(time*.72+j*.37)%1
    star(x+(j%2?1:-1)*(190+j*9),y+34-72*f,11*Math.sin(Math.PI*f),'#ffe77c')
   }
  }
  pkText(scores[t].toLocaleString('vi-VN'),x,y,hot?76+2*Math.sin(time*5):60,418,hot?'#ffe56a':colors[t],hot)
 }
 pkText('VS',720,51,68,122,'#ffc246')
 const sec=Math.max(0,Math.ceil(180-time))
 label(Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),720,117,36,sec<=10?'#ff9f77':'#fff7e7','system-ui')
}
function render(){
 const tall=matchMedia('(max-aspect-ratio:1/1)').matches,clean=document.body.classList.contains('clean')
 const height=clean?(tall?1230:700):tall?1640:810
 if(canvas.height!==height)canvas.height=height
 const mid=720+front*2.45
 box(0,0,1440,height,'#171211')
 c.save()
 if(tall)c.scale(1,1.49)
 drawScene(mid)
 c.restore()
 const sy=tall?1.49:1
 c.save();c.scale(1,sy)
 scoreboard()
 if(clean&&tall){
 box(0,683,1440,150,'#171211')
 label('10 QUÀ CÙNG BẬC  →  1 QUÂN BẬC CAO HƠN',720,712,30,gold)
 for(let i=0;i<5;i++){
  label(prices[i].toLocaleString('vi-VN')+' xu',144+i*288,753,26,gold)
  label("Bậc "+(i+1),144+i*288,791,26)
 }
 }
 if(!clean){
 box(0,683,1440,2,gold)
 
 }
 if(paused||winner!==null){
 box(0,0,1440,683,'#130c09aa')
 label(paused?'TẠM DỪNG':winner===2?'HÒA TRẬN':(hosts[winner]||teams[winner])+' THẮNG',720,327,70,gold,'Georgia')
 label(paused?'Chạm để tiếp tục':mode==='live'?'Trận mới sau '+Math.ceil(5-delay)+' giây':'Chạm để đấu lại',720,404,28)
 }
 c.restore()
 $('#status').textContent=mode==='live'?statusText:'A S D F G • phe Ác     /     1 2 3 4 5 • phe Thiện'
}
let last=performance.now()
function frame(now){
 let elapsed=Math.min(360,(now-last)/1000)
 while(elapsed>0){step(Math.min(.05,elapsed));elapsed-=.05}
 last=now;render();requestAnimationFrame(frame)
}
reset()
if(new URLSearchParams(location.search).has('obs')){
 mode='live';clean();document.body.style.background='transparent';connect()
}
Promise.all(images).then(()=>{last=performance.now();requestAnimationFrame(frame)})

