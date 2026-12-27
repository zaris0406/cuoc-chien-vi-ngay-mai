const sharp=require('sharp')
async function cut(file,left,top,width,height,target,flip=false){
 const raw={width,height,channels:4}
 const data=await sharp('art-v3/'+file+'.png').extract({left,top,width,height}).ensureAlpha().raw().toBuffer()
 for(let k=0;k<data.length;k+=4){
 const r=data[k],g=data[k+1],b=data[k+2]
 const excess=g-Math.max(r,b)
 if(excess>30){
 data[k+3]=Math.max(0,255-(excess-30)*1.42)
 data[k+1]=Math.min(g,Math.max(r,b)+20)
 }
 }
 await sharp(data,{raw}).trim({threshold:6}).flop(flip).png().toFile('assets/'+target+'.png')
}
;(async()=>{
 for(let t of [0,1]){
 const dir=t?'thien/':'ac/'
 await cut(0,t*887,0,887,887,dir+'boss')
 for(let i=0;i<6;i++){
 const edge=!t&&i>=3?[0,495,1024,1536]:[0,512,1024,1536]
 const x=i%3
 await cut(t+1,edge[x],i<3?0:512,edge[x+1]-edge[x],512,dir+(i===5?'bolt':i+1),!!t&&i>0)
 }
 }
})()
