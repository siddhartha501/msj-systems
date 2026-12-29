import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile, mkdir} from 'node:fs/promises'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {empresa,soluciones,textos,animacion,proyectos,pasos} from './src/contenido.mjs'

const server = createServer(async (req,res)=>{
  const file = req.url==='/'?'index.html':req.url.slice(1)
  const ext=file.split('.').pop()
  const type={html:'text/html;charset=utf-8',css:'text/css',js:'application/javascript',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2',ico:'image/x-icon',png:'image/png'}[ext]
  try {
    if(!type || !/^(media\/)?[\w-]+\.\w+$/.test(file)) throw Error()
    const data=await readFile('dist/'+file)
    res.writeHead(200,{'Content-Type':type}).end(data)
  } catch {res.writeHead(404).end()}
})
const browser=await chromium.launch({channel:'chrome'})
try{
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  await mkdir('qa',{recursive:true})
  for (const width of [1440,390,360,768,1024,320,1280]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
    const errors=[]
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(!r.ok()) errors.push(r.url())})
    await page.goto('http://127.0.0.1:'+server.address().port)
    await page.evaluate(()=>document.fonts.ready)
    const check=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
    await check()
    const capture=await page.screenshot({fullPage:true,path:'qa/'+width+'.png'})
    await sharp(capture).resize(Math.min(width,850)).png().toFile('qa/v'+width+'.png')
    assert(await page.evaluate(()=>Array.from(document.images).every(i=>i.naturalWidth || i.loading==="lazy") && Array.from(document.links).every(a=>!a.hash||a.pathname!==location.pathname||document.querySelector(a.hash))))
    await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'})
    const issues=await page.evaluate(async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))
    assert.deepEqual(issues,[])
    console.log(width,'px, datos de recursos en bytes',await page.evaluate(()=>performance.getEntriesByType('resource').reduce((sum,e)=>sum+e.encodedBodySize,0)))
    assert.equal(await page.locator('.scrubber,input[type=range]').count(),0)
    const piece=page.locator('.piece').first()
    assert(await page.isHidden('.playback'))
    assert(await piece.evaluate(n=>!n.getAnimations().length))
    await page.emulateMedia({reducedMotion:'no-preference'})
    const play=page.locator('.playback')
    if(!animacion.automatica) await play.click()
    await page.waitForFunction(()=>document.querySelector('.piece').getAnimations()[0]?.currentTime>80)
    await play.click()
    await piece.evaluate(n=>n.getAnimations()[0].ready.then(()=>true))
    const time = ()=>piece.evaluate(n=>n.getAnimations()[0].currentTime)
    const paused=await time()
    await page.waitForTimeout(120)
    assert.equal(await time(),paused)
    await play.click()
    await page.waitForTimeout(140)
    assert(await time()>paused)
    await page.emulateMedia({reducedMotion:'reduce'})
    if(proyectos.length){
      await page.locator('#proyectos').scrollIntoViewIfNeeded()
      assert.equal(await page.locator('.teaser').count(),proyectos.length)
      if(width===1440 || width===390) await page.locator('#proyectos').screenshot({path:'qa/home'+width+'.png'})
      await page.locator('.teaser').last().click()
      assert(page.url().endsWith('proyectos.html#'+proyectos.at(-1).id))
      assert.equal(await page.locator('.case').count(),proyectos.length)
      const work=page.locator('[data-demo=obra]')
      if(await work.count()){
        await work.locator('input').fill('80')
        assert.match(await work.innerText(),/En tiempo/)
        await work.locator('input').press('ArrowLeft')
        assert.match(await work.innerText(),/1 punto porcentual de retraso/)
      }
      const stock=page.locator('[data-demo=almacen]')
      if(await stock.count()){
        const [buy,issue,reset]=await stock.locator('button').all()
        await buy.click()
        assert.match(await stock.innerText(),/23\.33/)
        for(let i=0;i<3;i++)await issue.click()
        assert(await issue.isDisabled())
        await reset.click()
        assert.match(await stock.innerText(),/200\.00/)
        assert.equal((await page.locator('header').boundingBox()).y,0)
      }
      await check()
      await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'})
      assert.deepEqual(await page.evaluate(async()=> (await axe.run()).violations.map(v=>v.id)),[])
      if(width===1440 || width===390) await page.locator('#proyectos').screenshot({path:'qa/case'+width+'.png'})
      for(const item of await page.locator('.case details summary').all())await item.click()
      for(const gallery of await page.locator('.gallery').all()){
        assert(await gallery.locator('.rotate').isHidden())
        for(const choice of await gallery.locator('.choices button').all()){
          await choice.click()
          await gallery.locator('.slide:visible').click()
          await page.waitForFunction(()=>document.querySelector('.viewer img')?.naturalWidth>0)
          await page.click('.viewer img')
          await page.keyboard.press('Escape')
          assert(await page.isHidden('dialog'))
        }
      }
      await check()
      if(width===390 || width===1440){
        await page.emulateMedia({reducedMotion:'no-preference'})
        await page.mouse.move(1,1)
        await page.reload()
        const gallery=page.locator('.gallery').last()
        await gallery.scrollIntoViewIfNeeded()
        await gallery.locator('.frames').hover()
        if(await gallery.locator('.slide').count()>1){
          await gallery.locator('.slide').nth(1).waitFor({state:'visible',timeout:animacion.galeriaMs+4000})
          await gallery.locator('.rotate').click()
          assert.equal(await gallery.locator('.rotate').getAttribute('data-playing'),'false')
          await gallery.locator('.rotate').click()
          assert.equal(await gallery.locator('.rotate').getAttribute('data-playing'),'true')
          await gallery.locator('.choices button').first().click()
          assert.equal(await gallery.locator('.rotate').getAttribute('data-playing'),'true')
          await gallery.locator('.slide').nth(1).waitFor({state:'visible',timeout:animacion.galeriaMs+4000})
        }
        await page.emulateMedia({reducedMotion:'reduce'})
      }
      await page.click('.brand')
      await page.waitForSelector('.hero')
    }
    await check()
    assert.equal(await page.getAttribute('.social','href'),empresa.facebook)
    if(width<=760){
      await page.click('.menu')
      await page.keyboard.press('Tab')
      assert(await page.locator('nav a:first-child:focus').count())
      await page.keyboard.press('Escape')
      assert(await page.isHidden('nav'))
      await page.click('.menu')
    }
    await page.click('nav a[href="#soluciones"]')
    assert.equal((await page.locator('header').boundingBox()).y,0)
    assert((await page.locator('#soluciones').boundingBox()).y >= (await page.locator('header').boundingBox()).height-1)
    assert(page.url().endsWith('#soluciones'))
    assert.deepEqual(await page.locator('.service h3').allTextContents(),soluciones.map(s=>s.nombre))
    for(const s of soluciones){
      await page.locator('#'+s.id+' a').click()
      assert.equal(await page.inputValue('select'),s.nombre)
    }
    await page.locator('.privacy-link').click()
    assert(await page.isVisible('#privacidad p'))
    await page.keyboard.press('Tab')
    await page.keyboard.press('Shift+Tab')
    assert(await page.locator(':focus-visible').count())
    await check()
    await page.locator('.service a').first().click()
    assert.equal(await page.inputValue('select'),soluciones[0].nombre)
    await page.click('#contacto form button')
    assert(await page.locator('textarea:invalid').count())
    await page.fill('textarea','Probar inventario')
    if(!empresa.correo){
      const expected = soluciones[0].nombre+'\n\nProbar inventario'
      const fallback = page.locator('.feedback textarea')
      await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}))
      await page.click('#contacto form button')
      assert.equal(await fallback.inputValue(),expected)
      await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}}))
      await page.click('#contacto form button')
      assert.equal(await page.evaluate(()=>window.copied),expected)
      assert.equal(await page.textContent('[role=status]'),textos.copiado)
    }
    const method = page.locator('#metodologia')
    await method.scrollIntoViewIfNeeded()
    assert.deepEqual(await method.locator('li p:visible').allTextContents(),pasos.map(step=>step.detalle))
    await method.screenshot({path:'qa/metodo'+width+'.png'})
    await page.click('footer a[href="#inicio"]')
    await page.emulateMedia({reducedMotion:'no-preference'})
    await page.click('.hero .button')
    await page.waitForFunction(()=>document.querySelector('#contacto').getBoundingClientRect().top<innerHeight/2)
    assert(page.url().endsWith('#contacto'))
    assert.deepEqual(errors,[])
    await page.close()
  }
}finally{server.close();await browser.close()}


