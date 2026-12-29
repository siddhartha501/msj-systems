import sharp from 'sharp'
import { animacion } from './contenido.mjs'

// Solo se exportan las capturas incluidas explícitamente en el catálogo.
export async function portfolio(projects, escape, heading) {
  if (!projects.length) return ''
  const cases = await Promise.all(projects.map(async (p,i)=>{
    const photos = p.capturas ?? []
    const slides = await Promise.all(photos.map(async (photo,j)=>{
      if (!/^[\w-]+\/[\w-]+\.(png|jpg|webp)$/.test(photo.archivo))
        throw Error('Ruta de captura inválida en '+p.nombre)
      const file = 'media/proyecto-'+i+'-'+j+'.webp'
      const {width,height}=await sharp('assets/'+photo.archivo).webp(p.vertical ? {quality:88} : {lossless:true}).toFile('dist/'+file)
      return `<a class="slide" href="${file}" ${j?'hidden':''}>
        <img width="${width}" height="${height}" src="${file}" alt="${escape(photo.alt)}">
        <span>Ampliar ↗</span></a>`
    }))
    const gallery = photos.length ? `<div class="gallery${p.vertical ? ' portrait' : ''}" role="group" aria-label="Capturas de ${escape(p.nombre)}" data-delay="${animacion.galeriaMs}">
      <button class="rotate" type="button" hidden aria-label="Pausar galería">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4L20 12 7 20Z"/><path d="M6 5H10V19H6Z M14 5H18V19H14Z"/></svg>
      </button>
      <div class="choices">${photos.map((photo,j)=>`<button type="button" aria-pressed="${j===0}">${escape(photo.titulo)}</button>`).join('')}</div>
      <div class="frames">${slides.join('')}</div>

    </div>` : ''
    return `<article class="case" id="${p.id}"><div>
      <p class="label">${escape(p.area || heading)}</p><h2>${escape(p.nombre)}</h2>
      <span class="case-status">${escape(p.estado)}</span>
      <dl class="facts">
        ${[['Problema',p.problema],['Alcance',p.solucion],['Tecnologías',p.stack],['Entrega y estado',p.entrega],['Restricciones',p.restriccion]].map(([label,value])=>`<dt>${label}</dt><dd>${escape(value)}</dd>`).join('')}
      </dl>
      ${p.limites?.length ? `<h3>Recursos disponibles</h3><ul>${p.limites.map(limit=>'<li>'+escape(limit)+'</li>').join('')}</ul>` : ''}
      ${(p.decisiones ?? []).map(d=>`<details><summary>${escape(d.titulo)}<span class="plus" aria-hidden="true"></span></summary><p>${escape(d.detalle)}</p></details>`).join('')}
    </div><div class="showcase">${gallery}
      ${p.demo ? `<div class="simulation" data-demo="${escape(p.demo)}" hidden></div>` : ''}
    </div></article>`.replace(/^ +$/gm,"")
  }))
  return `<section id="proyectos" class="tint block"><div class="wrap">${cases.join('')}</div>
    <dialog aria-label="Captura ampliada"><form method="dialog"><button autofocus>Cerrar ×</button></form><div class="viewer"></div></dialog>
  </section>`
}
