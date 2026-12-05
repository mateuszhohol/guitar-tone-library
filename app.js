const $=s=>document.querySelector(s),key='guitar-tone-library:v1'
const devices={shredmaster:'ShredMaster',flashback2:'Flashback 2',halloffame2:'Hall of Fame 2',soran:'Soran',rig:'Rig'}
let state={version:1,lang:'pl',items:{}},entries=[],fav=false,pos=0
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
const t=(pl,en)=>state.lang==='pl'?pl:en
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{alert(t('Nie zapisano. Wyeksportuj dane.','Save failed. Export your data.'))}}
function el(parent,tag,text='',cls=''){
 const n=document.createElement(tag);n.textContent=text;n.className=cls;parent.append(n);return n
}
function button(parent,text,fn,pressed){
 const b=el(parent,'button',text);b.onclick=fn
 if(pressed!==undefined)b.setAttribute('aria-pressed',pressed)
 return b
}
async function read(id){
 const path='./data/'+id+'.json'
 try{const res=await fetch(path);if(!res.ok)throw Error();return await res.json()}catch{throw Error(path)}
}
let en
try{
 const [dict,...docs]=await Promise.all(['en',...Object.keys(devices)].map(read))
 en=dict
 entries=docs.flatMap(doc=>doc.entries.map(x=>({...x,device:doc.device,controls:doc.controls})))
}catch(err){$('#count').textContent=err.message;button($('aside'),'Ponów / Retry',()=>location.reload());throw err}
const name=e=>t(e.name,en.names[e.id]||e.name)
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').replace(/[^a-z0-9]+/g,' ').trim()
const href=e=>'#/'+e.device+'/'+e.id
const item=e=>state.items[e.id]||{favorite:false,rating:0,note:''}
const status=()=>({documented:t('Udokumentowane','Documented'),reconstruction:t('Rekonstrukcja','Reconstruction'),proposal:t('Propozycja','Proposal')})
function options(sel,label,values){
 const old=sel.value;sel.replaceChildren();sel.setAttribute('aria-label',label)
 for(const [id,n] of Object.entries({'':label,...values}))el(sel,'option',n).value=id
 sel.value=old
}
function ui(){
 document.documentElement.lang=state.lang
 $('#lang').textContent=t('EN','PL')
 $('#backup').textContent=t('Dane','Data')
 $('#q').placeholder=t('Szukaj utworu, stylu, trybu…','Find a song, style, mode…')
 $('#q').setAttribute('aria-label',$('#q').placeholder)
 options($('#device'),t('Wszystkie urządzenia','All devices'),devices)
 options($('#status'),t('Wszystkie źródła','All sources'),status())
 $('#title').textContent=t('Moje dane','My data')
 $('#help').textContent=t('Oceny, ulubione i notatki są zapisane w tej przeglądarce. Pobierz kopię przed usunięciem danych strony.','Ratings, favorites and notes live in this browser. Download a backup before clearing site data.')
 $('#out').textContent=t('Eksportuj JSON','Export JSON')
 $('#load').textContent=t('Importuj','Import')
 render()
}
function render(){
 const nav=$('nav'),scroll=nav.scrollTop
 nav.replaceChildren()
 $('#fav').textContent='♥ '+t('Ulubione','Favorites')
 $('#fav').setAttribute('aria-pressed',fav)
 const words=norm($('#q').value).split(' ')
 const list=entries.filter(e=>
 (!fav||item(e).favorite)&&(!$('#device').value||$('#device').value===e.device)&&(!$('#status').value||$('#status').value===e.status)&&
 words.every(w=>norm([e.id,e.name,en.names[e.id],devices[e.device],en.tags[e.id],...Object.values(e.settings)].join(' ')).includes(w)))
 $('#count').textContent=t('Wyniki','Results')+' · '+list.length+' / '+entries.length
 let current=list.find(e=>href(e)===location.hash)||list[0]
 for(const e of list){
 const a=el(nav,'a',(item(e).favorite?'♥ ':'')+(e.device==='soran'?e.id+' · ':'')+name(e),current===e?'active':'')
 a.href=href(e);el(a,'small',devices[e.device]+' · '+status()[e.status])
 a.onclick=()=>{pos=scrollY}
 }
 nav.scrollTop=scroll
 const a=$('article');a.replaceChildren()
 if(!current){el(nav,'p',t('Brak wyników. Zmień filtry.','No matches. Try other filters.'));document.body.classList.remove('detail');return}
 card(a,current)
}
function angle(v){
 if(typeof v==='number')return v*30-150
 if(v==='MIN')return -150
 if(v==='MAX')return 150
 const [h,m]=v.split(':').map(Number)
 return 30*((h<7?h+12:h)-12)+m/2
}
function card(a,e){
 const data=item(e),update=()=>{state.items[e.id]=data;save()}
 const top=el(a,'section')
 el(top,'span',devices[e.device]+' · '+status()[e.status])
 const heart=button(top,data.favorite?'♥':'♡',()=>{data.favorite=!data.favorite;update();render();$('#heart')?.focus()},data.favorite)
 heart.id='heart';heart.setAttribute('aria-label',t('Ulubione','Favorite'))
 button(a,t('‹ Biblioteka','‹ Library'),()=>{location.hash=''}).id='back'
 el(a,'h1',name(e))
 const knobs=e.controls.filter(k=>k in e.settings)
 const unknown=t('brak danych','unknown')
 if(knobs.length){
 const panel=el(a,'div','','panel')
 for(const k of knobs){
 const v=e.settings[k],box=el(panel,'div',k)
 let ticks=''
 for(let i=-150;i<=150;i+=15)ticks+='<path d="M50 3v'+(i%30?3:6)+'" stroke="#c6c7ca" transform="rotate('+i+' 50 50)"/>'
 box.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 100 100">'+ticks+'<circle cx="50" cy="52" r="36" fill="#101113"/><circle cx="50" cy="49" r="33" fill="#252629" stroke="#595a60"/>'+(v==null?'':'<path d="M50 36V17" stroke="#ffbf69" stroke-width="5" transform="rotate('+angle(v)+' 50 50)"/>')+'</svg>')
 el(box,'b',typeof v==='number'?v+'/10':v??unknown)
 }}
 const dl=el(a,'dl')
 for(const [k,v] of Object.entries(e.settings))if(!knobs.includes(k)){
 const field=el(dl,'div')
 el(field,'dt',k.replace(/(Ms|Pct|Hz)$/,''))
 el(field,'dd',v==null?unknown:v===false?'OFF':v==='quarter'?t('ćwierćnuta','quarter note'):String(v).replace('Gitara',t('Gitara','Guitar'))+(k.endsWith('Pct')?'%':k.endsWith('Ms')?' ms':k.endsWith('Hz')?' Hz':''))
 }
 if(e.note)el(a,'p',t(e.note,en.notes[e.id]||e.note))
 const src=el(a,'small',t('Źródło · ','Source · '))
 if(e.source.startsWith('https://')){const link=el(src,'a',new URL(e.source).hostname);link.href=e.source;link.target='_blank';link.rel='noopener noreferrer'}
 else src.append(e.source)
 el(a,'hr')
 const stars=el(a,'section')
 el(stars,'small',t('Moja ocena','My rating'))
 for(let i=1;i<=5;i++){
 const b=button(stars,'★',()=>{data.rating=data.rating===i?0:i;update();render();$('#r'+i).focus()},i<=data.rating)
 b.id='r'+i;b.setAttribute('aria-label',i+'/5')
 }
 const label=el(a,'label',t('Moje notatki · tylko w tej przeglądarce','My notes · only in this browser'))
 const note=el(label,'textarea');note.value=data.note;note.maxLength=4000
 note.oninput=()=>{data.note=note.value;update()}
}
function route(){
 const detail=entries.some(e=>href(e)===location.hash)
 document.body.classList.toggle('detail',detail)
 render()
 if(detail){$('article').focus({preventScroll:true});scrollTo(0,0);$('nav .active')?.scrollIntoView({block:'nearest'})}
 else scrollTo(0,pos)
}
onhashchange=route
for(const s of ['#q','#device','#status'])$(s).oninput=()=>{history.replaceState(null,'',location.pathname+location.search);document.body.classList.remove('detail');render()}
$('#fav').onclick=()=>{fav=!fav;$('#q').oninput()}
$('#lang').onclick=()=>{state.lang=t('en','pl');save();ui()}
$('#backup').onclick=()=>$('dialog').showModal()
$('#out').onclick=()=>{
 const a=document.createElement('a');a.download='guitar-tones.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('#load').onclick=()=>$('#file').click()
$('#file').onchange=async ev=>{
 const file=ev.target.files[0];ev.target.value='';if(!file)return
 try{
 if(file.size>4000000)throw Error()
 const x=JSON.parse(await file.text())
 if(x.version!==1||!['pl','en'].includes(x.lang)||!x.items||x.items.constructor!==Object)throw Error()
 const conflicts=[]
 for(const [id,v] of Object.entries(x.items)){
 const e=entries.find(e=>e.id===id)
 if(!e||Object.keys(v).sort().join()!=='favorite,note,rating'||typeof v.favorite!=='boolean'||typeof v.note!=='string'||v.note.length>4000||!Number.isInteger(v.rating)||v.rating<0||v.rating>5)throw Error()
 if(state.items[id]&&JSON.stringify(state.items[id])!==JSON.stringify(v))conflicts.push(name(e)+' ('+id+')')
 }
 if(!confirm(t('Importować dane? Nadpisane wpisy: ','Import data? Overwritten entries: ')+(conflicts.join(', ')||'0')))return
 const next={version:1,lang:x.lang,items:{...state.items,...x.items}}
 localStorage.setItem(key,JSON.stringify(next));state=next;ui();$('dialog').close()
 }catch{alert(t('Import nieudany. Sprawdź plik i wolne miejsce.','Import failed. Check file and storage.'))}
}
ui();route()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
