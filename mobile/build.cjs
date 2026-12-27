const fs=require('fs'),sharp=require('sharp')
process.chdir(__dirname)
;(async()=>{
 const data={}
 for(const file of fs.readdirSync('assets',{recursive:true})){
  const key='assets/'+file.replaceAll('\\','/')
  if(!fs.statSync(key).isFile())continue
  const buf=key.endsWith('webp')?fs.readFileSync(key):await sharp(key).webp({quality:91}).toBuffer()
  data[key]='data:image/webp;base64,'+buf.toString('base64')
 }
 const html=fs.readFileSync('index.html','utf8').replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>'<script>'+fs.readFileSync(file,'utf8').replace('im.src=src','im.src=embedded[src]')+'</script>').replace('<main>',()=>'<script>const embedded='+JSON.stringify(data)+'</script><main>')
 fs.writeFileSync('../Cuoc-chien-9x16.html',html)
})()
