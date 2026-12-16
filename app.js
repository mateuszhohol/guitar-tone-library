import {dial, icon, face} from './pedal.js'

const $ = selector => document.querySelector(selector)
const main = $('main')
const search = $('#search')
let lang = 'pl'
try { if (localStorage.getItem('gtl-language') === 'en') lang = 'en' } catch {}
const t = (pl,en) => lang === 'pl' ? pl : en
const normalize = s => s.toLowerCase().normalize('NFD').replace(/ł/g,'l').replace(/[^a-z0-9]/g,'')
function add(parent,tag,text='',cls='') {
  const node = document.createElement(tag)
  node.className = cls
  node.textContent = text
  parent.append(node)
  return node
}
async function load(file) {
  try {
    const response = await fetch('./data/'+file+'.json')
    if (!response.ok) throw Error()
    return await response.json()
  } catch { throw Error(file+'.json') }
}
const [catalog,boards,panels] = await Promise.all(['board-search','boards','panels'].map(load)).catch(error=>{
  main.replaceChildren()
  add(main,'p',t('Błąd odczytu ','Cannot load ')+error.message)
  add(main,'button',t('Ponów','Retry')).onclick = ()=>location.reload()
  throw error
})

const devices = {
  tube:['Tube Screamer Mini','TS Mini',['Overdrive','Tone','Level']],
  shred:['ShredMaster','ShredMaster',['Gain','Bass','Contour','Treble','Volume']],
  delay:['Flashback 2','Flashback 2',['Delay','Feedback','Level']],
  reverb:['Hall of Fame 2','Hall of Fame 2',['Decay','Tone','Level']],
  amp:['Amp','Amp',['Tone']]
}
const entries = Object.entries(catalog)
let group = 'style', current = entries[0][0], mode = 'drive'
function tab(id,text,pressed) {
  const button = $('#'+id)
  button.textContent = text
  button.setAttribute('aria-pressed',pressed)
}
function list() {
  const nav = $('nav')
  nav.replaceChildren()
  const query = normalize(search.value)
  tab('style',t('Style','Styles'),!query && group==='style')
  tab('band',t('Zespoły','Bands'),!query && group==='band')
  const matches = entries.filter(([,item])=> query
    ? [item.pl,item.en].some(name=>normalize(name).includes(query))
    : item.group===group)
  matches.sort((a,b)=>a[1][lang].localeCompare(b[1][lang],lang))
  for (const [id,item] of matches) {
    const link = add(nav,'a',item[lang])
    link.href = '#/board/'+id+'/'+mode
    if (id===current) link.setAttribute('aria-current','page')
    link.onclick = event=>{
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      history.pushState(null,'',link.href)
      route()
      if (getComputedStyle($('#back')).display!=='none') {
        window.scrollTo(0,0)
        $('#back').focus()
      }
    }
  }
  if (!matches.length) add(nav,'p',t('Brak wyników','No matches'))
}

const dialog = $('dialog')
$('#close').onclick = ()=>dialog.close()
dialog.onclick = e=>{
  if (e.target===dialog) dialog.close()
}
function preview(key,values,panel,data,switchText) {
  const [name,,labels] = devices[key]
  $('#model').textContent = name
  $('#close').setAttribute('aria-label',t('Zamknij','Close'))
  $('#face').innerHTML = face(key,values,panel,labels,data)
  const readout = $('#readout')
  readout.replaceChildren()
  add(readout,'strong',catalog[current][lang]+' · '+$('#'+mode).textContent)
  add(readout,'small',values ? t('Włączony · ON *','Enabled · ON *') : t('Wyłączony · OFF','Bypassed · OFF'))
  if (values) {
    const rows = labels.map((label,i)=>[label,values[i]])
    if (data) rows.push([t('Typ','Type'),data.Type],[key==='delay'?t('Podział','Subdivision'):'Pre-Delay',switchText])
    for (const [label,value] of rows) {
      const row = add(readout,'div')
      add(row,'span',label)
      add(row,'b',value)
    }
  } else {
    add(readout,'p',t('W tym wariancie pozostaw efekt wyłączony. Pozycje gałek i przełączników są dowolne.','Leave this pedal off for this sound. Knob and switch positions do not matter.'))
  }
  dialog.showModal()
  dialog.scrollTop = 0
}

function render() {
  dialog.close()
  document.documentElement.lang = lang
  tab('pl','PL',lang==='pl')
  tab('en','ANG',lang==='en')
  tab('clean',t('Czyste','Clean'),mode==='clean')
  tab('drive',t('Przester','Drive'),mode==='drive')
  $('#back').textContent = t('‹  Wybierz styl lub zespół','‹  Choose style or band')
  search.placeholder = t('Szukaj stylu lub zespołu','Search styles and bands')
  search.setAttribute('aria-label',search.placeholder)
  list()
  const item = catalog[current]
  $('#label').textContent = item.group==='style' ? t('Styl','Style') : t('Zespół','Band')
  $('h1').textContent = item[lang]
  const chain = $('#chain'), settings = $('#settings')
  chain.replaceChildren()
  settings.replaceChildren()
  const preset = boards.settings[current][mode]
  const switches = {
    quarter:t('↑ góra · 1/4','↑ up · 1/4'),
    dotted:t('środek · 1/8 z kropką','middle · dotted 1/8'),
    both:t('↓ dół · oba','↓ down · both'),
    short:t('↑ góra · SHORT','↑ up · SHORT'),
    long:t('↓ dół · LONG','↓ down · LONG')
  }
  for (const [key,[name,short,labels]] of Object.entries(devices)) {
    const ref = preset[key]
    const panel = key==='delay' ? panels.flashback2 : key==='reverb' ? panels.halloffame2 : null
    const data = panel?.recommendations[ref]
    const values = !ref ? null : data ? labels.map(label=>data[label]) : key==='amp' ? [ref] : boards[key][ref]
    const button = add(chain,key==='amp'?'span':'button',short+(ref?'':' OFF'),ref?key:'off')
    const open = ()=>preview(key,values,panel,data,switches[data?.Subdivision || data?.PreDelay])
    if (key!=='amp') {
      button.onclick = open
      button.setAttribute('aria-haspopup','dialog')
    }
    if (!ref) continue
    const card = add(settings,'section','',key)
    if (key!=='amp') {
      const expand = add(card,'button','↗','expand')
      expand.setAttribute('aria-label',t('Pokaż efekt ','View pedal ')+name)
      expand.setAttribute('aria-haspopup','dialog')
      expand.onclick = open
    }
    const head = add(card,'div','','head')
    add(head,'div','','icon').innerHTML = icon(key)
    const info = add(head,'div')
    add(info,'h2',name)
    if (data) {
      add(info,'b',data.Type)
      add(info,'span',(key==='delay'?'':'Pre-Delay ')+switches[data.Subdivision || data.PreDelay])
    }
    const knobs = add(card,'div','','knobs')
    labels.forEach((label,i)=>{
      const knob = add(knobs,'div')
      add(knob,'span',label)
      add(knob,'div').innerHTML = dial(values[i])
      add(knob,'strong',values[i])
    })
  }
  $('footer').textContent = t('* Wszystkie nastawy są propozycjami. Zacznij od czystego brzmienia wzmacniacza.','* All settings are suggestions. Start with a clean amp.')
  $('#label').textContent += t(' · propozycja *',' · suggestion *')
}

function route() {
  const [,section,requested,variant] = location.hash.split('/')
  const id = entries.find(([,item])=>item.aliases?.includes(requested))?.[0] ?? requested
  const valid = section==='board' && Object.hasOwn(catalog,id)
  if (valid) {
    current = id
    group = catalog[id].group
    mode = variant==='clean' ? 'clean' : 'drive'
  }
  main.classList.toggle('detail',valid)
  render()
}
for (const language of ['pl','en']) $('#'+language).onclick = ()=>{
  lang = language
  try { localStorage.setItem('gtl-language',lang) } catch {}
  render()
}
for (const kind of ['style','band']) $('#'+kind).onclick = ()=>{
  group = kind
  search.value = ''
  list()
  $('nav').scrollTop = 0
}
for (const variant of ['drive','clean']) $('#'+variant).onclick = ()=>{
  mode = variant
  history.replaceState(null,'','#/board/'+current+'/'+mode)
  main.classList.add('detail')
  render()
}
$('#back').onclick = ()=>{
  history.replaceState(null,'',location.pathname+location.search)
  main.classList.remove('detail')
  $('nav [aria-current]')?.focus()
}
search.oninput = list
window.onhashchange = route
route()
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
