import http from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('./dist/',import.meta.url))
const types={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.csv':'text/csv;charset=utf-8'}
http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost:3000')
    const name=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname))
    if(!name.startsWith(root)||!types[path.extname(name)])throw Error()
    const data=await readFile(name)
    res.writeHead(200,{'Content-Type':types[path.extname(name)],'Cache-Control':'no-cache'})
    res.end(data)
  }catch{res.writeHead(404);res.end()}
}).listen(3000,'127.0.0.1',()=>console.log('Open http://localhost:3000/'))
