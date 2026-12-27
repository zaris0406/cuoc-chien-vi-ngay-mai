// Local Link source. Serve only the self-contained portrait game.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const host = '127.0.0.1'
const port = 18765
const url = 'http://' + host + ':' + port
const game = fs.readFileSync(path.join(__dirname, 'Cuoc-chien-9x16.html'))
const server = http.createServer((req,res) => {
  const local = req.headers.host === host + ':' + port
  const allowed = ['GET','HEAD'].includes(req.method) && ['/', '/?obs'].includes(req.url)
  if (!local || !allowed) return res.writeHead(404).end()
  res.writeHead(200, {
    'Content-Type':'text/html; charset=utf-8',
    'Cache-Control':'no-store',
    'Content-Length':game.length
  })
  res.end(game)
})
server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? 'Cong 18765 dang ban. Kiem tra cua so LIVE-Studio dang mo.' : e.message)
  process.exitCode = 1
})
server.listen(port, host, () => {
  console.log('LIVE Studio (Link)    ' + url + '/?obs')
  console.log('Demo                  ' + url + '/')
  console.log('Giu cua so nay khi live. Nhan Ctrl+C de dung.')
})
