const {chromium}=require('playwright-core'),assert=require('node:assert'),{pathToFileURL}=require('url')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const page=await b.newPage({viewport:{width:1100,height:620}})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('requestfailed',r=>errors.push(r.url()))
await page.routeWebSocket('ws://localhost:21213/',ws=>{global.sock=ws})
await page.goto(pathToFileURL(process.cwd()+'/index.html').href)
await page.evaluate(()=>Promise.all(images))
const angels=page.locator('nav section:last-child')
assert.deepEqual(await angels.locator('button').allTextContents(),['5Kim Ưng','4Thánh Kỵ','3Thánh Nữ','2Tinh Cung','1Tu Sĩ'])
await page.evaluate(()=>{mode='manual';reset()})
await angels.locator('button').first().click()
await page.keyboard.press('1')
assert.deepEqual(await page.evaluate(()=>events.map(e=>[e.t,e.i])),[[1,4],[1,0]])
assert.deepEqual(await page.evaluate(()=>{
 mode='manual';reset()
 summon(0,0,'A');summon(1,1,'B',1,0)
 summon(0,0,'Đạt',9);summon(1,1,'B')
 const empty=castQueue.length
 summon(0,1,'Đạt',9);summon(1,4,'An Nhiên');summon(0,3,'Hải Đăng')
 const pages=castQueue.map(p=>p.items.map(e=>e.user+' '+spellNames[e.t][e.i]))
 step(1.7);render()
 const left=castQueue.length
 reset()
 return [empty,pages,left,castQueue.length]
}),[0,[['Đạt Ma Hỏa','An Nhiên Tinh Quang'],['Hải Đăng Vực Thẳm']],1,0])
await page.evaluate(()=>{
 mode='manual';reset()
 for(let t=0;t<2;t++)for(let i=0;i<5;i++)summon(t,i,['Linh','Mai','Tử Long','Bảo','An Nhiên'][i])
 summon(1,4,'An Nhiên',9);step(.62);render()
})
assert.equal(await page.evaluate(()=>canvas.height),810)
await page.setViewportSize({width:420,height:850})
await page.waitForFunction(()=>canvas.height===1640)
await page.setViewportSize({width:1200,height:675})
for(const [name,age] of [['charge',.43],['flight',1.06],['impact',1.67],['ta-nhan',1.12]]){
 await page.evaluate(({age,name})=>{
  window.advance=step;reset();summon(0,name==='ta-nhan'?2:3,name==='ta-nhan'?'Tà Nhãn':'Quỷ Tướng');step(age);render();step=()=>{}
 },{age,name})
 await page.evaluate(()=>{step=window.advance})
}
await page.setViewportSize({width:420,height:850})
await page.keyboard.press('c')
await page.selectOption('select','live')
await page.click('#apply')
await page.waitForFunction(()=>socket?.readyState===1)
for(let e of [{event:'chat',data:{comment:'2'}},{event:'gift',data:{giftType:1,repeatEnd:false,diamondCount:200}},{event:'gift',data:{giftType:1,repeatEnd:true,diamondCount:200,repeatCount:3,msgId:'a'}},{event:'gift',data:{giftType:1,repeatEnd:true,diamondCount:200,repeatCount:3,msgId:'a'}}])sock.send(JSON.stringify(e))
await page.waitForFunction(()=>events.length>0)
assert.deepEqual(await page.evaluate(()=>events.map(e=>[e.t,e.i,e.v])),[[1,2,6000]])
assert.deepEqual(await page.evaluate(()=>hosts),['',''])
sock.send(JSON.stringify({event:'connected',data:{roomInfo:{owner:{nickname:'Lan',uniqueId:'lan'}}}}))
await page.waitForFunction(()=>hosts[0]==='Lan',{},{timeout:2000})
assert.deepEqual(await page.evaluate(()=>hosts),['Lan',''])
sock.send(JSON.stringify({event:'linkMicBattle',data:{battleUsers:[{uniqueId:'minh'},{uniqueId:'lan',nickname:'Lan'}]}}))
await page.waitForFunction(()=>hosts[1]==='@minh',{},{timeout:2000})
assert.deepEqual(await page.evaluate(()=>{receive({event:'chat',data:{nickname:'Viewer'}});return hosts}),['Lan','@minh'])
assert.deepEqual(await page.evaluate(()=>{receive({event:'streamEnd'});return hosts}),['',''])
assert.deepEqual(await page.evaluate(()=>{
 reset()
 for(let i=0;i<9;i++)summon(0,0)
 summon(1,1)
 summon(0,0)
 return [ranks,scores.map(Number)]
}),[[[0,1,0,0,0],[0,1,0,0,0]],[100,100]])
assert.deepEqual(await page.evaluate(()=>{
 reset()
 const gift=(diamondCount,repeatCount)=>receive({event:'gift',data:{diamondCount,repeatCount,comment:'2'}})
 gift(9,9);step(5);gift(9,1)
 const first=[...ranks[1],scores.map(Number)[1]]
 step(10)
 gift(1,123456)
 receive({event:'like',data:{likeCount:10}})
 receive({event:'follow',data:{}})
 return [first,ranks[1],scores.map(Number)[1]]
}),[[0,1,0,0,0,900],[6,6,4,3,12],1235475])
assert.deepEqual(await page.evaluate(()=>{
 reset()
 for(let price of [1,9,10,99,100,999,1000,9999,10000,44999])receive({event:'gift',data:{diamondCount:price}})
 return ranks[1]
}),[2,2,2,2,2])
assert.deepEqual(await page.evaluate(()=>{
 reset();summon(0,0,'A',10);summon(1,1);step(1)
 return [front,scores.map(Number)]
}),[0,[100,100]])
assert.deepEqual(await page.evaluate(()=>{
 reset();summon(1,4,'B',1000000);step(15)
 const before=[winner,leader(),String(scores[1]),events.length]
 summon(0,4,'A',1000001);step(165)
 return [...before,winner]
}),[null,1,'100000000000',0,0])
await page.keyboard.press('r')
await page.keyboard.press('a')
assert.equal(await page.evaluate(()=>events[0].t),0)
assert.equal(await page.evaluate(()=>{reset();time=179.99;step(.1);return winner}),2)
await page.goto(pathToFileURL(process.cwd()+'/index.html').href+'?obs')
await page.waitForFunction(()=>canvas.height===1230)
assert.equal(await page.evaluate(()=>mode),'live')
assert.deepEqual(errors,[])
console.log('ok')
}finally{await b.close()}
})()
