const navy='#183552', blue='#4875a3', sky='#91b4d5', pale='#deebf7', green='#197c71'
const box=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const line=(d,c=navy,w=3)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
const check=(x,y)=>`<g transform="translate(${x} ${y})">${dot(0,0,13,green)}${line('M-6 0l4 4 8-9','white')}</g>`
const rows=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const bar=box(9,7,104,14,navy,4)+box(9,15,104,6,navy,0)+rows(3,i=>dot(17+i*7,14,1.7,'white'))
const views={
 'sitios-web':box(17,29,40,28,pale)+`<path fill="${blue}" d="M17 55l14-16 10 9 6-6 10 13Z"/>`+dot(47,36,4,sky)+box(64,30,37,5,navy)+box(64,40,29,3,sky)+box(64,49,23,8,blue)+box(17,63,85,4,pale),
 eventos:box(28,25,65,42,'#f8ecdc')+line('M29 66l22-20m40 20L69 46','#b99264',2)+line('M29 27l31 24 32-24','#ad774d',2)+dot(60,49,9,'#88374a')+line('M57 48l3 3 4-5','white',2),
 tiendas:box(18,28,40,37,pale)+line('M27 41h22l2 18H25zM33 42v-5a5 5 0 0 1 10 0v5',blue,2.5)+box(65,31,33,5,navy)+box(65,41,22,4,sky)+check(96,59),
 crm:rows(3,i=>dot(24,31+i*15,5,[sky,blue,navy][i])+box(35,29+i*15,30-i*5,4,blue)+box(70,28+i*15,22,6,pale))+dot(96,52,16,'#e8ae58')+line('M96 43v10l6 3',navy),
 reservas:rows(15,i=>box(18+i%5*18,27+Math.floor(i/5)*14,13,10,i===6?blue:pale,2))+check(97,58),
 gestion:rows(3,i=>box(19,29+i*15,18,9,blue)+box(43,29+i*15,[50,29,41][i],9,[sky,pale,sky][i]))+check(97,59),
 automatizacion:line('M32 35H61V58H86m-6-6 6 6-6 6',blue)+box(17,27,22,18,navy)+dot(61,35,7,sky)+check(98,58),
 indicadores:rows(5,i=>box(19+i*17,66-[10,21,17,29,37][i],11,[10,21,17,29,37][i],i===4?green:sky,1))+line('M20 45l19-11 17 5 22-13',navy,2.5),
 sistemas:box(15,26,92,42,navy)+line('M41 38l-10 9 10 9m40-18 10 9-10 9','#a7ceee')+line('M65 34l-9 26','white')
}
export function preview(id){
 if(!views[id]) return ''
 return `<svg class="service-preview" aria-hidden="true" viewBox="0 0 122 82" width="122" height="82">${box(12,11,104,65,'#dae4ee',6)}${box(8,6,106,67,'#c3d3e3',6)}${box(9,7,104,65,'white',5)}${bar}${views[id]}</svg>`
}
