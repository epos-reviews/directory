import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve, extname, sep} from 'node:path'

const types = {'.pdf':'application/pdf', '.png':'image/png', '.js':'text/javascript', '.css':'text/css', '.html':'text/html', '.webp':'image/webp', '.woff2':'font/woff2', '.svg':'image/svg+xml', '.xml':'application/xml', '.json':'application/json', '.txt':'text/plain; charset=utf-8'}
const root = resolve('dist')
export function serve(port = 0) {
  return createServer(async (req,res) => {
    try {
      const {pathname} = new URL(req.url, 'http://localhost')
      const path = resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''))
      if (!path.startsWith(root + sep)) throw new Error('Invalid path')
      const body = await readFile(path)
      res.writeHead(200, {'Content-Type': types[extname(path)] || 'text/plain'})
      res.end(body)
    } catch {
      res.writeHead(404, {'Content-Type':'text/html'})
      res.end(await readFile('dist/404.html').catch(() => 'Run npm run build first.'))
    }
  }).listen(port,'127.0.0.1')
}
if (import.meta.main) {
  const server = serve(Number(process.env.PORT || 4173))
  server.on('listening', () => console.log(`http://127.0.0.1:${server.address().port}`))
}
