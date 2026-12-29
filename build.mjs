import { preview } from './src/miniaturas.mjs'
import { portfolio } from './src/portafolio.mjs'
import { mkdir, copyFile, writeFile, readFile, rm } from 'node:fs/promises'
import sharp from 'sharp'
import woff from 'wawoff2'
import { illustration } from './src/estructura.mjs'
import { publicos, valores, empresa, textos, proyectos, soluciones, pasos, animacion } from './src/contenido.mjs'
import iconos from './src/iconos.json' with {type:'json'}

const { nombre, titulo, descripcion, correo, url } = empresa
if (correo && !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(correo)) throw Error('Revisa el correo')
if (url && (!/^https:\/\/[\w.-]+\/(?:[\w.-]+\/)*$/.test(url) || new URL(url).href !== url)) throw Error('Usa la raíz HTTPS terminada en /')
await mkdir('dist/media', { recursive: true })
const media = 'dist/media/'
for(const foto of ['portada','proceso',...publicos.map(p=>p.foto)]) {
  if(!/^[a-z0-9-]+$/.test(foto)) throw Error('Nombre de foto inválido')
  await copyFile('assets/fotos/'+foto+'.webp',media+'foto-'+foto+'.webp')
}
for (const file of ['02_SVG/MSJ-Monograma-Blanco.svg','02_SVG/MSJ-Monograma-Color.svg','02_SVG/MSJ-Principal-Blanco.svg',
  '05_Web/favicon.ico','05_Web/favicon.svg','05_Web/favicon-180.png','07_Montserrat/OFL.txt']) {
  await copyFile('MSJ-Systems/'+file, media+file.split('/')[1])
}
for (const font of ['400Regular','700Bold']) {
  const ttf = await readFile('MSJ-Systems/07_Montserrat/Montserrat_'+font+'.ttf')
  await writeFile(media+font+'.woff2', await woff.compress(ttf))
}
const signature = await sharp(media+'MSJ-Principal-Blanco.svg',{density:144}).resize(620).png().toBuffer()
await sharp({create:{width:1200,height:630,channels:3,background:'#122338'}})
  .composite([{input:signature}]).png().toFile(media+'social.png')
await copyFile('assets/pliegues.svg',media+'pliegues.svg')
await writeFile('dist/site.js', (await readFile('src/site.js','utf8'))+'\n'+await readFile('src/demos.js','utf8'))
const css = async path => readFile(path,'utf8')
// Incluir las fuentes evita bloqueos CORS al abrir el HTML localmente.
let styles = await css('MSJ-Systems/05_Web/msj.css')+'\n'+await css('src/site.css')
for (const name of ['400Regular','700Bold']) {
  const font = await readFile(media+name+'.woff2')
  styles = styles.replace('url(media/'+name+'.woff2)','url(data:font/woff2;base64,'+font.toString('base64')+')')
}
await writeFile('dist/site.css',styles)
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\n'+(url?'Sitemap: '+url+'sitemap.xml\n':''))
if (url) await writeFile('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+url+'</loc></url>'+(proyectos.length?'<url><loc>'+url+'proyectos.html</loc></url>':'')+'</urlset>')
else await rm('dist/sitemap.xml',{force:true})

const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
for (const file of ['robots.txt','sitemap.xml']) {
  if (file==='sitemap.xml' && !url) await rm(file,{force:true})
  else await copyFile('dist/'+file,file)
}
// GitHub Pages publica el índice de la raíz y los recursos de dist.
function metadata(path) {
  if (!url) return ''
  const canonical = url+path
  return `<link rel="canonical" href="${canonical}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="${escape(nombre)}">
  <meta property="og:locale" content="es_MX">
  <meta property="og:image" content="${url}dist/media/social.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Logotipo de ${escape(nombre)}">`
}
const organization={'@type':'Organization',name:nombre,description:descripcion,sameAs:[empresa.facebook],
  ...(url && {url,'@id':url+'#organizacion',logo:url+'dist/media/MSJ-Monograma-Color.svg'}),...(correo && {email:correo})}
const serviceLink = link => `<a href="#${link.destino}">${escape(link.texto)}</a>`
const content = {
  base:'',
  ...Object.fromEntries(Object.entries({...empresa,...textos}).map(([key,val])=>[key,escape(val)])),
  ilustracion: illustration(),
  animacion: escape(JSON.stringify(animacion)),
  seo: metadata(''),
  schema: JSON.stringify({'@context':'https://schema.org','@graph':[
    organization,...soluciones.map(service=>({
      '@type':'Service',name:service.nombre,description:service.resumen,
      provider:url?{'@id':organization['@id']}:organization,
      ...(url && {url:url+'#'+service.id})
    }))
  ]}).replaceAll('<','\\u003c'),
  servicios: Object.entries(Object.groupBy(soluciones,s=>s.grupo)).map(([grupo,items],i)=>
    `<div role="group" aria-labelledby="grupo-${i}"><p class="label group-title" id="grupo-${i}">${escape(grupo)}</p>
    <div class="services">${items.map(s=>`<article class="service" id="${s.id}">
    <svg aria-hidden="true" viewBox="0 0 58 58"><g class="glyph ${s.icono}" transform="translate(5 5)">${(iconos[s.icono] || iconos.sistema).map(d=>`<path pathLength="1" d="${d}"/>`).join('')}</g><g class="pieces" stroke="none">${servicePieces()}</g></svg>
    ${preview(s.id)}<h3>${escape(s.nombre)}</h3><p class="pain">${escape(s.problema)}</p><p>${escape(s.resumen)}</p>
    <a href="#contacto" data-solution="${escape(s.nombre)}">${escape(s.cta)}</a></article>`).join('')}</div></div>`).join(''),
  perfiles: publicos.map((p,i)=>`<details name="perfiles" class="profile"${i===0?' open':''}>
    <summary>${escape(p.nombre)}<span class="plus" aria-hidden="true"></span></summary>
    <div><p>${escape(p.inicio)}${serviceLink(p.primero)}${escape(p.medio)}${serviceLink(p.segundo)}${escape(p.fin)}</p></div>
  </details><img class="profile-photo" alt="" width="1200" height="800" loading="lazy" decoding="async" src="media/foto-${p.foto}.webp">`).join(''),
  listaValores: valores.map(v=>`<div><dt>${escape(v.nombre)}</dt><dd>${escape(v.detalle)}</dd></div>`).join(''),
  nombresValores: escape(valores.map(v=>v.nombre).join(' · ')),
  pasos: pasos.map(({nombre,detalle},i)=>`<li style="--step:${i}">${mark(i/(pasos.length-1 || 1))}
    <span class="number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
    <h3>${escape(nombre)}</h3><p>${escape(detalle)}</p></li>`).join(''),
  proyectosNav: proyectos.length ? `<a href="proyectos.html">${escape(textos.portafolio)}</a>` : '',
  portfolio: proyectos.length ? `<section id="proyectos"><div class="wrap teasers">
    <div><p class="label">${escape(textos.portafolio)}</p><h2>${escape(textos.pruebas)}</h2><a href="proyectos.html">${escape(textos.verCasos)} →</a></div>
    ${proyectos.map(p=>`<a class="teaser" href="proyectos.html#${p.id}"><span class="case-status">${escape(p.estado)}</span><h3>${escape(p.nombre)} <span aria-hidden="true">↗</span></h3><p>${escape(p.resumen)}</p></a>`).join('')}
    </div></section>` : '', 
  consultas: escape(JSON.stringify(proyectos.map(({id,servicio,mensaje})=>({id,servicio,mensaje})))),
  opciones: soluciones.map(s=>`<option data-id="${s.id}">${escape(s.nombre)}</option>`).join(''),
  canal: correo ? `<a href="mailto:${correo}">${correo}</a>` : '',
  aviso: escape(correo ? textos.avisoCorreo : textos.avisoRed),
  accion: escape(correo ? textos.enviar : textos.copiar)
}
const template = await readFile('src/index.html','utf8')
function render(html,values){
  return html.replace(/{{(\w+)}}/g,(_,key)=>{
    if(!Object.hasOwn(values,key)) throw Error('Campo desconocido '+key)
    return values[key]
  })
}
await writeFile('dist/index.html',render(template,content))
if(proyectos.length){
  const [head,rest]=template.split('<main id="contenido">')
  const footer=rest.split('</main>')[1]
  const page=head.replaceAll('href="#inicio"','href="index.html"')
    .replace(/href="#(soluciones|metodologia|nosotros|contacto)"/g,'href="index.html#$1"')
    + await readFile('src/proyectos.html','utf8') + footer
  await writeFile('dist/proyectos.html',render(page,{
    ...content,base:"index.html",titulo:content.tituloCasos,descripcion:content.introCasos,
    proyectosNav:`<a href="proyectos.html" aria-current="page">${content.portafolio}</a>`,
    casos:await portfolio(proyectos,escape,textos.portafolio),
    seo:metadata('proyectos.html'),
    schema:JSON.stringify({'@context':'https://schema.org',...organization}).replaceAll('<','\\u003c')
  }))
} else await rm('dist/proyectos.html',{force:true})
// Copias de entrada para abrir desde la carpeta del proyecto.
for (const filename of ['index.html', 'proyectos.html']) {
  if (filename==='proyectos.html' && !proyectos.length) {
    await rm(filename,{force:true})
    continue
  }
  const page = await readFile('dist/'+filename,'utf8')
  await writeFile(filename,page.replace(/(href|src)="(media\/|site\.css|site\.js)/g,'$1="dist/$2'))
}
console.log('Sitio generado en dist/', {correo:!!correo, dominio:!!url, proyectos:proyectos.length})

// Las cuatro piezas se acercan a su posición final a lo largo del proceso.
function triangleData() {
  return [
    ['M2 0H56L29 27Z',-4,-13,-9,'#728daa'],
    ['M58 2V56L31 29Z',13,-3,13,'#122338'],
    ['M0 2V56L27 29Z',-12,2,9,'#a5bdd5'],
    ['M2 58H56L29 31Z',5,13,-11,'#355577']
  ]
}

function servicePieces() {
  return triangleData().map(([d,x,y,r,color]) =>
    `<path fill="${color}" d="${d}" style="--offset:${x}px ${y}px;--angle:${r}deg"/>`
  ).join('')
}

function mark(progress) {
  const pieces = triangleData()
  const gap=1-progress
  return `<svg viewBox="-18 -18 94 94" aria-hidden="true" class="method-mark">
    ${pieces.map(([d,x,y,r,color])=>`<path fill="${color}" d="${d}"
     transform="translate(${x*gap} ${y*gap}) rotate(${r*gap} 29 29)"/>`).join('')}
  </svg>`
}
