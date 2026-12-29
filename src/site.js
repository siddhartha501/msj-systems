const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
const mobile = matchMedia('(max-width: 760px)')
function toggleMenu(open) {
  menu.hidden = !mobile.matches
  nav.hidden = mobile.matches && !open
  menu.setAttribute('aria-expanded', String(open))
}
function layoutMenu() {
  const contact = document.querySelector('.outline')
  if (mobile.matches) menu.before(contact)
  else nav.after(contact)
  toggleMenu(false)
}
layoutMenu()
mobile.addEventListener('change', layoutMenu)
menu.onclick = () => toggleMenu(nav.hidden)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobile.matches && !nav.hidden) {
    toggleMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', e => {
  if (!nav.hidden && mobile.matches && !menu.contains(e.target)) toggleMenu(false)
  const service = e.target.closest('[data-solution]')
  if (service && form) {
    if (form.elements.proyecto.value === initialMessage) form.elements.proyecto.value = ""
    form.elements.tipo.value = service.dataset.solution
    form.dispatchEvent(new Event('input'))
  }
  if (e.target.closest('.privacy-link')) document.querySelector('#privacidad').open = true
})
document.addEventListener('focusin', e => {
  if (!nav.hidden && mobile.matches && !e.target.closest('header')) toggleMenu(false)
})

const form = document.querySelector('#contacto form')
let initialMessage = ""
if (form) {
const project = form.elements.proyecto
form.hidden = false
const caseId = new URLSearchParams(location.search).get('proyecto')
const selected = JSON.parse(form.dataset.cases).find(item=>item.id===caseId)
if (selected && !project.value) {
  const option = Array.from(form.elements.tipo.options).find(o=>o.dataset.id===selected.servicio)
  if(option) option.selected = true
  project.value = initialMessage = selected.mensaje
}
form.elements.tipo.addEventListener('change',()=>{
  if(project.value === initialMessage) project.value = ''
})
project.oninput = () => project.setCustomValidity(project.value.trim() ? '' : 'Describe tu proyecto.')
form.onsubmit = event => {
  event.preventDefault()
  const service = form.elements.tipo.value
  const subject = 'Consulta de MSJ Systems · ' + service
  const body = 'Hola, MSJ Systems.\n' + service + '\n\n' + project.value.trim()
  if (event.submitter?.value === 'email') {
    location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  } else {
    window.open('https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(body), '_blank', 'noopener,noreferrer')
  }
}

}
const playback = document.querySelector('.playback')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
if (playback) {
const motion = JSON.parse(playback.dataset.motion)
const pieces = [...document.querySelectorAll('.piece')]
let automatic = motion.automatica
let visible = false
let animations = []

function syncMotion() {
  playback.hidden = reduce.matches
  playback.dataset.playing = String(automatic)
  playback.title = automatic ? playback.dataset.pause : playback.dataset.play
  playback.setAttribute('aria-label',playback.title)
  for (const animation of animations) {
    if (automatic && visible && !document.hidden) animation.play()
    else animation.pause()
  }
}
function setupMotion(){
  animations.forEach(a=>a.cancel())
  animations=[]
  if(!reduce.matches){
    const {armadoMs, reposoMs, desarmadoMs, pausaCaosMs} = motion
    const total = armadoMs + reposoMs + desarmadoMs + pausaCaosMs
    animations=pieces.map((piece,i)=>{
      const [x,y]=piece.dataset.vector.split(' ')
      const loose='translate('+x+'px,'+y+'px)'
      const fixed='translate(0px,0px)'
      const order=i/(pieces.length-1)
      const start=armadoMs*.68*order
      const back=armadoMs+reposoMs+desarmadoMs*.48*(1-order)
      const easing='cubic-bezier(.4,0,.18,1)'
      return piece.animate([
        {transform:loose,offset:0},
        {transform:loose,offset:start/total,easing},
        {transform:fixed,offset:(start+armadoMs*.32)/total},
        {transform:fixed,offset:back/total,easing},
        {transform:loose,offset:(back+desarmadoMs*.52)/total},
        {transform:loose,offset:1}
      ],{duration:total,iterations:Infinity})
    })
  }
  syncMotion()
}
playback.onclick=()=>{automatic=!automatic;syncMotion()}
reduce.addEventListener('change',setupMotion)
document.addEventListener('visibilitychange',syncMotion)
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  syncMotion()
}).observe(document.querySelector('.diagram'))
setupMotion()
}

const dialog = document.querySelector('#proyectos dialog')
for (const gallery of document.querySelectorAll('.gallery')) {
  const buttons = gallery.querySelectorAll('.choices button')
  const slides = gallery.querySelectorAll('.slide')
  const toggle = gallery.querySelector('.rotate')
  const frames = gallery.querySelector('.frames')
  let current = 0
  let playing = !reduce.matches
  let visible = false
  let timer

  function schedule() {
    clearTimeout(timer)
    toggle.hidden = slides.length < 2 || reduce.matches
    toggle.dataset.playing = String(playing)
    toggle.title = playing ? 'Pausar galería' : 'Reproducir galería'
    toggle.setAttribute('aria-label', toggle.title)
    if (!playing || !visible || document.hidden || dialog.open || toggle.hidden) return
    timer = setTimeout(() => show((current+1) % slides.length), Number(gallery.dataset.delay))
  }

  function show(index) {
    const previous = current
    current = index
    buttons.forEach((button,i) => {
      button.setAttribute('aria-pressed', String(i === current))
      slides[i].hidden = i !== current
    })
    frames.querySelector('.outgoing')?.remove()
    if (!reduce.matches && previous !== current) {
      const last = slides[previous].querySelector('img').cloneNode()
      last.className = 'outgoing'
      last.alt = ''
      frames.append(last)
      const fade = last.animate([{opacity:1},{opacity:0}],{duration:1400,easing:'ease-in-out'})
      fade.onfinish = () => last.remove()
    }
    schedule()
  }
  toggle.onclick = () => {
    playing = !playing
    schedule()
  }
  buttons.forEach((button,i) => {
    button.onclick = () => show(i)
  })
  frames.onfocusin = e => { if (e.target.matches(':focus-visible')) clearTimeout(timer) }
  frames.onfocusout = schedule
  document.addEventListener('visibilitychange',schedule)
  dialog.addEventListener('close',schedule)
  reduce.addEventListener('change',()=>{ playing = !reduce.matches; schedule() })
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35
    schedule()
  },{threshold:[0,.35]}).observe(gallery)
  schedule()
  slides.forEach(slide=>{
    slide.onclick=event=>{
      if(!dialog.showModal || event.ctrlKey || event.metaKey) return
      event.preventDefault()
      dialog.querySelector('.viewer').replaceChildren(slide.querySelector('img').cloneNode())
      dialog.classList.toggle('portrait-view',!!slide.closest('.portrait'))
      dialog.showModal()
      schedule()
    }
  })
}
if(dialog){
  dialog.onclick=event=>{if(event.target===dialog)dialog.close()}
  dialog.querySelector('.viewer').onclick=event=>event.currentTarget.classList.toggle('zoom')
  dialog.onclose=()=>dialog.querySelector('.viewer').classList.remove('zoom')
}

// El contenido sigue visible sin JavaScript o con movimiento reducido.
const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || (entry.target.matches('.service') && entry.intersectionRatio < .12)) continue
    reveal.unobserve(entry.target)
    if (!reduce.matches) entry.target.classList.add('entered')
  }
}, {threshold:.12})
document.querySelectorAll('.service,.split .label,.case,.simulation,main>section,footer').forEach(node=>reveal.observe(node))


// Si al cerrar el perfil anterior el nuevo queda bajo la barra fija, recupera su encabezado.
for (const profile of document.querySelectorAll('.profile')) {
  profile.addEventListener('toggle', () => {
    if (!profile.open || !profile.matches(':focus-within')) return
    if (profile.getBoundingClientRect().top < document.querySelector('header').getBoundingClientRect().bottom)
      profile.scrollIntoView({block:'start',behavior:'instant'})
  })
}

/* Mantener el acceso al chat fuera del campo enfocado. */
const chat = document.querySelector('.wa-float')
function positionChat(){
  const active = document.activeElement
  if(!chat || active === chat) return
  const field = active.getBoundingClientRect()
  const overlap = active !== document.body && field.right > innerWidth - 76 &&
    field.bottom > innerHeight - 86 && field.top < innerHeight
  chat.classList.toggle('above-field',overlap)
}
document.addEventListener('focusin',positionChat)
document.addEventListener('focusout',()=>requestAnimationFrame(positionChat))
window.addEventListener('resize',positionChat)
window.addEventListener('scroll',positionChat,{passive:true})
