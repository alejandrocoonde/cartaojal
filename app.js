import {horario,cierres,libros} from './config.js'

const $ = selector => document.querySelector(selector)
function el(tag, text) {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  return node
}
function button(title, action) {
  const node = el('button',title)
  node.onclick = action
  return node
}

function theme(dark) {
  document.documentElement.classList.toggle('dark',dark)
  $('#moon').setAttribute('aria-pressed',String(dark))
}
try { theme(localStorage.getItem('night') === 'true') } catch {}
$('#moon').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark')
  theme(dark)
  try { localStorage.setItem('night',String(dark)) } catch {}
}

const sections = [...document.querySelectorAll('section')]
let current = -1
function track() {
  const index = window.innerHeight + scrollY >= document.documentElement.scrollHeight-2
    ? sections.length-1 : Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top < innerHeight*.38))
  if (index === current) return
  current = index
  $('#mark b').textContent = '0'+(index+1)
  $('#mark').setAttribute('aria-label','Página '+(index+1)+' de 4')
  document.querySelectorAll('nav a').forEach((a,i)=> {
    if (i===index) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',track,{passive:true})
addEventListener('resize',track)
track()

const clock = new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hourCycle:'h23',
  year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})
function updateHours() {
  const t = Object.fromEntries(clock.formatToParts(new Date()).map(p=>[p.type,p.value]))
  const date = [t.year,t.month,t.day].join('-')
  const day = new Date(date+'T12:00Z').getUTCDay()
  const now = t.hour+':'+t.minute
  const slot = !cierres.includes(date) && horario.find(h=>h.dias.includes(day))?.tramos.find(([a,b])=>now>=a && now<b)
  $('#status').textContent = slot ? 'Abierta hasta las '+slot[1] : 'Cerrada ahora'
  $('#status').classList.toggle('closed',!slot)
}
for (const h of horario) {
  $('#times').append(el('strong',h.nombre),el('div',h.tramos.map(s=>s.join(' – ')).join(' y ') || 'Cerrado'))
}
updateHours()
setInterval(updateHours,15000)
document.addEventListener('visibilitychange',updateHours)

function photo(post) {
  if(!/^(?:\.\/|\/)?(?:uploads|assets)\/[\w.-]+\.(?:png|jpe?g|webp|avif)$/i.test(post.foto)) return null
  const img = el('img')
  img.loading = 'lazy'
  img.alt = post.alt || ''
  img.src = post.foto.replace(/^\//,'')
  img.onerror = ()=>img.remove()
  return img
}
function read(title,body,meta,post={}) {
  const article = $('dialog article')
  const h = el('h2',title)
  h.id = 'heading'
  article.replaceChildren(el('small',meta),h)
  const img = photo(post)
  if(img) article.append(img)
  article.append(el('p',body))
  $('dialog').showModal()
  $('dialog').scrollTop = 0
}
$('#legal').onclick = ()=>read('Aviso legal y privacidad',
  'Sitio informativo de la Biblioteca Municipal de Cartaojal, Edificio de Usos Múltiples, Antequera. Para comunicar errores o solicitar la retirada de una imagen, escribe a telecentrocartaojal@gmail.com.\n\nLa búsqueda se realiza en tu dispositivo. Solo guardamos tu preferencia de lectura en el navegador. Puedes borrarla eliminando los datos del sitio. GitHub Pages aloja esta web y Google Fonts sirve las tipografías. Ambos reciben datos técnicos de conexión, como tu dirección IP. Los sitios enlazados y el servicio de acceso al panel aplican sus propias políticas.\n\nLos textos y fotografías pertenecen a sus respectivos autores. La portada es una interpretación artística de la localidad.','Información del sitio')

const clean = str=>str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
let entries = [], category = 'Todas'
function render() {
  const search = clean($('input').value.trim())
  $('#posts').replaceChildren()
  let count = 0
  for(const p of entries) {
    if(category!=='Todas' && category!==p.categoria) continue
    if(!clean([p.titulo,p.categoria,p.texto].join(' ')).includes(search)) continue
    const date = new Date(p.fecha+'T12:00:00Z').toLocaleDateString('es-ES',{dateStyle:'long',timeZone:'Europe/Madrid'})
    const meta = p.categoria+' · '+date
    const time = Math.max(1,Math.ceil(p.texto.trim().split(/\s+/).length/210))
    const row = el('article')
    const open = button('',()=>read(p.titulo,p.texto,meta+' · '+time+' min de lectura',p))
    const img = photo(p)
    if(img) open.append(img)
    const description = el('span')
    description.append(el('small',meta),el('h3',p.titulo),el('span',p.texto.split('\n')[0]))
    open.append(description)
    row.append(open)
    $('#posts').append(row)
    count++
  }
  $('#results').textContent = count ? count+(count===1?' entrada':' entradas') : 'Sin resultados. Prueba otra palabra o categoría.'
}
async function load() {
  try {
    const response = await fetch('posts/index.json',{cache:'no-cache'})
    if(!response.ok) throw Error()
    entries = (await response.json()).entradas.filter(p=>p && ['titulo','fecha','texto','categoria'].every(k=>typeof p[k]==='string') && /^\d{4}-\d\d-\d\d$/.test(p.fecha)).sort((a,b)=>b.fecha.localeCompare(a.fecha))
    for (const name of new Set(['Todas',...entries.map(p=>p.categoria)])) {
      const filter = button(name,()=>{
        category=name
        for(const b of $('#filters').children) b.setAttribute('aria-pressed',String(b===filter))
        render()
      })
      filter.setAttribute('aria-pressed',String(name===category))
      $('#filters').append(filter)
    }
    $('input').oninput = render
    render()
  } catch {
    $('#results').textContent = 'No se pudieron cargar las entradas. Vuelve a cargar la página o consulta el blog anterior.'
  }
}
load()

for(const [title,author,summary,status] of libros) {
  function choose() {
    for(const b of $('#books').children) b.setAttribute('aria-pressed',String(b===book))
    $('#detail').replaceChildren(el('small',author),el('h3',title),el('p',summary),el('b',status))
  }
  const book = button(title,choose)
  book.onmouseenter = book.onfocus = choose
  $('#books').append(book)
}
$('#books button')?.click()
