function scoreboard(){
 const ahead=leader()
 box(0,0,1080,325,grad(0,0,0,325,'#100b1df5','#130e21a8','transparent'))
 for(let t=0;t<2;t++){
  const x=t?850:230,hot=t===ahead
  if(mode==='live'&&hosts[t])label(hosts[t],x,48,38,colors[t],'system-ui')
  if(hot){
   glow(x,121,154,'#ffb12f66')
   for(let j=0;j<6;j++){
    const f=(time*.72+j*.37)%1
    star(x+(j%2?1:-1)*(176+j*6),121+50-96*f,13*Math.sin(Math.PI*f),'#ffe77c')
   }
  }
  pkText(scores[t].toLocaleString('vi-VN'),x,121,hot?96+2*Math.sin(time*5):78,360,hot?'#ffe56a':colors[t],hot)
 }
 pkText('VS',540,112,79,142,'#ffc246')
 const sec=Math.max(0,Math.ceil(180-time))
 poly([[407,220],[435,182],[645,182],[673,220],[645,258],[435,258]],'#140f21e6',gold,3)
 label(Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),540,220,52,sec<=10?'#ff9f77':'#fff7e7','system-ui')
}
function render(){
 const h=Math.round(1080*$('main').getBoundingClientRect().height/$('main').getBoundingClientRect().width)
 if(canvas.height!==h)canvas.height=h
 drawScene(540+front*.63)
 scoreboard()
 if(document.body.classList.contains('clean')){
  box(0,h-528,1080,528,grad(0,h-528,0,h,'transparent','#130f20d9','#100b19'))
  label('1  •  PHE ÁC',258,h-375,45,colors[0])
  label('2  •  PHE THIỆN',820,h-375,45,colors[1])
  for(let i=0;i<5;i++){
   const x=108+i*216
   figure(heroes[0][i],x-44,h-208,95,false,false)
   figure(heroes[1][i],x+44,h-208,95,false,false)
   label(prices[i].toLocaleString('vi-VN')+' xu',x,h-165,34,gold)
  }
  label('10 quà cùng bậc  →  1 quân bậc cao hơn',540,h-80,35,'#fff1d7','system-ui')
 }
 if(paused||winner!==null){
  box(0,0,1080,h-550,'#130c09aa')
  label(paused?'TẠM DỪNG':winner===2?'HÒA TRẬN':(hosts[winner]||teams[winner])+' THẮNG',540,h*.36,70,gold,'system-ui')
  label(paused?'Chạm để tiếp tục':mode==='live'?'Trận mới sau '+Math.ceil(5-delay)+' giây':'Chạm để đấu lại',540,h*.36+100,42)
 }
 if(dialog.open)$('#status').textContent=mode==='live'?statusText:'Hàng tím là phe Ác, hàng xanh là phe Thiện.'
}
let last=performance.now()
function frame(now){
 let elapsed=Math.min(360,(now-last)/1000)
 while(elapsed>0){step(Math.min(.05,elapsed));elapsed-=.05}
 last=now;render();requestAnimationFrame(frame)
}
reset()
if(new URLSearchParams(location.search).has('obs')){
 mode='live';clean();connect()
}
Promise.all(images).then(()=>{last=performance.now();requestAnimationFrame(frame)}).catch(()=>{document.querySelector('main').textContent='Không tải được hình ảnh. Hãy mở bản HTML đầy đủ hoặc giải nén toàn bộ game.'})
