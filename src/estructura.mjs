// Triángulos rectángulos con la pendiente de 32 grados de la marca.
const tones=['#91abc5','#57718d','#c0d1e3','#7994b0','#405973']
const origins=[[14,238],[22,90],[125,120],[95,315],[170,208],[280,78],[244,302],
  [338,164],[370,360],[417,94],[500,242],[470,327],[539,161],[215,24]]

export function illustration(){
  const parts=[]
  const w=101, h=63
  function tile(col,row,inverted){
    const x=col*w+4, y=340-(row+1)*h
    const [a,b]=origins[parts.length]
    const points=inverted?'2,1 98,1 2,61':'2,62 99,2 99,62'
    const fill=tones[[0,4,3,0,2,3,1,0,2,4,1,3,0,2][parts.length]]
    parts.push(`<g transform="translate(${x} ${y})"><polygon class="piece" fill="${fill}" points="${points}" data-vector="${a-x} ${b-y}"/></g>`)
  }
  for(const [start,size] of [[0,1],[1.22,2],[3.44,3]]){
    for(let level=0;level<size;level++){
      for(let row=0;row<=level;row++){
        tile(start+level,row,false)
        if(row<level) tile(start+level,row,true)
      }
    }
  }
  return `<svg viewBox="0 0 660 450" class="assembly" aria-hidden="true">${parts.join('')}</svg>`
}
