// Ejemplos locales. El estado dura únicamente mientras la página está abierta.
const simulations = {
  obra(panel) {
    panel.innerHTML = `
      <p class="label">Simulación · Gestión de Obras</p>
      <h3>¿Va a tiempo la instalación eléctrica?</h3>
      <p>El programa marca un 80 %. Mueve el control para comparar el avance de hoy.</p>
      <label>Avance real
        <input type="range" min="0" max="100" value="65" step="1">
      </label>
      <output></output>`
    const input = panel.querySelector('input')
    const output = panel.querySelector('output')
    function render() {
      const gap = input.valueAsNumber - 80
      const unit = Math.abs(gap) === 1 ? 'punto porcentual' : 'puntos porcentuales'
      const result = gap === 0 ? 'En tiempo' :
        Math.abs(gap)+' '+unit+(gap < 0 ? ' de retraso' : ' de adelanto')
      output.textContent = input.value+' % · '+result
      input.setAttribute('aria-valuetext',input.value+' por ciento')
    }
    input.oninput = render
    render()
  },
  almacen(panel) {
    panel.innerHTML = `
      <p class="label">Simulación · NEXO</p>
      <h3>Prueba un movimiento de almacén</h3>
      <p>Empieza con 10 carpetas a $20 cada una. Compra otras a $30 o registra una entrega.</p>
      <div class="moves">
        <button type="button">Comprar 5</button>
        <button type="button">Entregar 5</button>
        <button type="button">Reiniciar</button>
      </div>
      <output></output>`
    const [buy,issue,reset] = panel.querySelectorAll('button')
    const output = panel.querySelector('output')
    const money = new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'})
    let units, total
    function render() {
      issue.disabled = units < 5
      output.textContent = units+' en stock · Costo promedio '+(units ? money.format(total/units) : '—')+' · Valor total '+money.format(total)
      if (!reduce.matches) output.animate([{opacity:.6},{opacity:1}],{duration:450})
    }
    buy.onclick = () => { units += 5; total += 150; render() }
    issue.onclick = () => {
      if (units < 5) return
      total *= (units-5)/units
      units -= 5
      render()
    }
    reset.onclick = () => { units = 10; total = 200; render() }
    reset.onclick()
  }
}
for(const panel of document.querySelectorAll('[data-demo]')){
  const key = panel.dataset.demo
  if(!Object.hasOwn(simulations,key)) continue
  simulations[key](panel)
  panel.hidden = false
}
