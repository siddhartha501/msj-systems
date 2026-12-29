import data from './contenido.json' with {type:'json'}
export const {publicos,valores,empresa, textos, proyectos, soluciones, pasos} = data
export const {animacion} = data
if (!Number.isInteger(animacion?.galeriaMs) || animacion.galeriaMs < 3000 || animacion.galeriaMs > 60000)
  throw Error('Usa entre 3000 y 60000 milisegundos en animacion.galeriaMs')
if (typeof animacion?.automatica !== 'boolean') throw Error('Revisa animacion.automatica')
for (const key of ['armadoMs','reposoMs','desarmadoMs','pausaCaosMs']) {
  if (!Number.isInteger(animacion[key]) || animacion[key] < 300 || animacion[key] > 60000)
    throw Error('Usa entre 300 y 60000 milisegundos en animacion.'+key)
}

function required(obj, fields, path) {
  for (const key of fields) {
    if (typeof obj?.[key] !== 'string' || !obj[key].trim())
      throw Error('Falta texto en contenido.json → '+path+'.'+key)
  }
}
required(empresa,['nombre','facebook','titulo','descripcion'],'empresa')
if(!/^https:\/\/(www\.)?facebook\.com\//i.test(empresa.facebook))
  throw Error('Revisa empresa.facebook en contenido.json')
for(const [key,items,fields] of [
  ['soluciones',soluciones,['id','grupo','nombre','problema','resumen','cta']],
  ['publicos',publicos,['nombre','inicio','medio','fin','foto']],
  ['valores',valores,['nombre','detalle']],
  ['pasos',pasos,['nombre','detalle']],
  ['proyectos',proyectos,['id','nombre','resumen','problema','solucion','stack','estado','entrega','restriccion']]
]){
  if(!Array.isArray(items) || (!items.length && key!=='proyectos'))
    throw Error('Revisa la lista '+key+' en contenido.json')
  items.forEach((item,i)=>required(item,fields,key+'['+i+']'))
}
required(textos,['avisoCorreo','avisoRed','copiar','enviar','consulta',...Object.keys(textos)],'textos')

const ids = new Set()
for (const p of [...soluciones,...proyectos]) {
  if (!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id)) throw Error('Revisa el identificador '+p.id)
  ids.add(p.id)
}

for(const p of publicos) for(const link of [p.primero,p.segundo]){
  required(link,['texto','destino'],p.nombre)
  if(!soluciones.some(s=>s.id===link.destino)) throw Error("Destino de servicio inválido para "+p.nombre)
}
