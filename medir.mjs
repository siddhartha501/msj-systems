import {chromium} from 'playwright-core'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {once} from 'node:events'
import {createServer} from 'node:http'
import assert from 'node:assert/strict'

const server=createServer(async(req,res)=>{
  const path=req.url==='/'?'index.html':req.url.slice(1)
  const mime={html:'text/html;charset=utf-8',css:'text/css',js:'application/javascript',webp:'image/webp',svg:'image/svg+xml',ico:'image/x-icon',png:'image/png'}[path.split('.').pop()]
  if(!mime||!/^(media\/)?[\w-]+\.\w+$/.test(path))return res.writeHead(404).end()
  try{res.writeHead(200,{'Content-Type':mime}).end(await readFile('dist/'+path))}
  catch{res.end()}
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
const browser=await chromium.launch({channel:'chrome'})
const rows=[]
try{
for (const width of [390,1440]) for(const path of ['index.html','proyectos.html']){
  const p=await browser.newPage({viewport:{width,height:900}})
  const cdp=await p.context().newCDPSession(p)
  await p.goto('http://127.0.0.1:'+server.address().port+'/'+path)
  await cdp.send('Runtime.evaluate',{expression:await readFile('node_modules/web-vitals/dist/web-vitals.iife.js','utf8')})
  await p.evaluate(()=>{
    window.metrics={CLS:0}
    for(const key of ['LCP','INP','CLS'])webVitals['on'+key](m=>metrics[key]=m.value,{reportAllChanges:true})
  })
  await p.waitForTimeout(900)
  const headings=await p.locator('h1,h2,h3,h4,h5,h6').evaluateAll(nodes=>nodes.map(n=>Number(n.tagName[1])))
  assert.equal(headings.filter(x=>x===1).length,1)
  assert(headings.every((h,i)=>!i||h<=headings[i-1]+1))
  await p.keyboard.press('Tab')
  assert(await p.locator('.skip:focus-visible').count())
  await p.keyboard.press('Tab')
  await p.keyboard.press('Shift+Tab')
  assert(await p.locator('.skip:focus-visible').count())
  if(path==='index.html'){
    await p.locator('.service a').nth(1).click()
    await p.waitForTimeout(800)
    await p.locator('textarea[name=proyecto]').pressSequentially('Sitio comercial',{delay:45})
    await p.locator('.privacy-link').click()
  }else{
    await p.locator('.choices button').nth(1).click()
    await p.locator('.slide:visible').first().click()
    await p.keyboard.press('Escape')
  }
  await p.waitForTimeout(1200)
  const metrics=await p.evaluate(()=>metrics)
  rows.push({width,path,...metrics})
  console.log(rows.at(-1))
  await p.close()
}
await mkdir('qa',{recursive:true})
await writeFile('qa/metricas.json',JSON.stringify({chrome:browser.version(),rows},null,2))
}finally{await browser.close();server.close()}

