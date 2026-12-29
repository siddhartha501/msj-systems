import sharp from 'sharp'
import { animacion } from './contenido.mjs'

function impact(k,escape) {
  if (!k) return ''
  const field=(label,value,min,step)=>`<label>${escape(label)}<input type="number" required min="${min}" max="1000000" step="${step}" value="${value}"></label>`
  return `<div class="impact">
    <dl><div><dt>Antes</dt><dd>${escape(k.antes)}</dd></div><div><dt>Ahora</dt><dd>${escape(k.ahora)}</dd></div></dl>
    <p>${escape(k.nota)}</p>
    <div class="estimate" hidden>
      <h3>Estima las horas de trabajo ahorradas</h3>
      <p>Ejemplo hipotético. Ajusta el volumen y los segundos de trabajo de una persona por operación, incluida la revisión. Excluye las esperas sin intervención.</p>
      <div class="inputs">${field(k.unidad,k.base,1,1)}${field('Antes (s)',k.manual,0,'any')}${field('Ahora (s)',k.actual,0,'any')}</div>
      <output aria-live="polite"></output>
      <button type="button">Restablecer ejemplo</button>
    </div>
  </div>`
}

// Solo se exportan las capturas incluidas explícitamente en el catálogo.
export async function portfolio(projects, escape, heading) {
  if (!projects.length) return ''
  const cases = await Promise.all(projects.map(async p=>{
    const photos = p.capturas ?? []
    const slides = await Promise.all(photos.map(async (photo,j)=>{
      if (!/^[\w-]+\/[\w-]+\.(png|jpg|webp)$/.test(photo.archivo))
        throw Error('Ruta de captura inválida en '+p.nombre)
      const file = 'media/proyecto-'+(p.serieCapturas ?? p.id)+'-'+j+'.webp'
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
      ${impact(p.impacto,escape)}
      <a class="button case-action" href="index.html?proyecto=${p.id}#contacto">${escape(p.cta)}</a>
    </div></article>`.replace(/^ +$/gm,"")
  }))
  return `<section id="proyectos" class="tint block"><div class="wrap">${cases.join('')}</div>
    <dialog aria-label="Captura ampliada"><form method="dialog"><button autofocus>Cerrar ×</button></form><div class="viewer"></div></dialog>
  </section>`
}
