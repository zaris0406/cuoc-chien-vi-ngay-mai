const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),{pathToFileURL}=require('url'),path=require('path')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
p.on('requestfailed',r=>errors.push(r.url()))
let sock
await p.routeWebSocket('ws://localhost:21213/',ws=>{sock=ws})
for(const file of ['index.html','../Cuoc-chien-9x16.html']){
 const url=pathToFileURL(path.join(__dirname,file)).href
 await p.goto(url)
 await p.evaluate(()=>Promise.all(images))
 for(const [width,height] of [[360,640],[390,844],[412,915],[320,568]]){
 await p.setViewportSize({width,height})
 await p.evaluate(()=>{
 mode='manual';reset()
 for(let t=0;t<2;t++)for(let i=0;i<5;i++)summon(t,i,['Linh','Mai','An','Bảo','Đăng'][i])
 summon(1,1,'Minh');step(5.4);render()
 })
 const rect=await p.locator('canvas').boundingBox()
 assert(Math.abs(rect.height-height)<1&&Math.abs(rect.width-width)<1)
 assert(await p.evaluate(()=>Array.from(document.querySelectorAll('nav button')).every(b=>{const r=b.getBoundingClientRect();return r.x>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})))
 if(width===390||width===360)await p.screenshot({path:'mobile-'+width+'.jpg',quality:95})
 }
 await p.evaluate(()=>reset())
 await p.locator('nav section:first-child button').nth(2).tap()
 assert.equal(await p.evaluate(()=>String(scores[0])),'1000')
 await p.waitForTimeout(390)
 await p.screenshot({path:'mobile-notice.jpg'})
 await p.goto(url+'?obs')
 await p.waitForFunction(()=>typeof socket!=='undefined'&&socket?.readyState===1)
 const send=(event,data)=>sock.send(JSON.stringify({event,data}))
 send('connected',{roomId:'A',owner:{uniqueId:'host'}})
 send('chat',{uniqueId:'fan',comment:'2'})
 send('gift',{uniqueId:'fan',msgId:'one',diamondCount:100})
 await p.waitForFunction(()=>scores[1]===1000n)
 send('roomInfo',{roomId:'B',owner:{uniqueId:'other'}})
 send('gift',{uniqueId:'fan',msgId:'one',diamondCount:100})
 await p.waitForFunction(()=>scores[0]===1000n)
 assert.deepEqual(await p.evaluate(()=>[hosts[0],String(scores[1]),members.get('fan')]),['@other','0',0])
 send('streamEnd',{})
 await p.waitForFunction(()=>members.size===0)
 assert.deepEqual(await p.evaluate(()=>{
 for(let j=0;j<60;j++)summon(j%2,4,'u'+j)
 const max=castQueue.length
 step(11);render()
 return [max,castQueue.length,events.length,...scores.map(Number)]
 }),[5,0,0,3000000,3000000])
 assert.deepEqual(await p.evaluate(()=>{
 reset();summon(0,2,'A',9);summon(0,2,'B');render()
 const promoted=castQueue.flatMap(page=>page.items.map(item=>item.i))
 reset();summon(1,4,'B');step(180);summon(1,2,'A')
 receive({event:'streamEnd'})
 return [promoted,winner,queued.length,castQueue.length,...scores.map(Number)]
 }),[[3],null,0,0,0,0])
 await p.setViewportSize({width:360,height:640})
 await p.evaluate(()=>{reset();summon(0,3,'Vy');summon(1,4,'Long');step(2.3);render()})
 await p.screenshot({path:'mobile-obs.jpg',quality:95})
}
assert.deepEqual(errors,[])
console.log('OK')
}finally{await b.close()}
})()
