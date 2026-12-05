import {pedal} from './pedal.js'
const $=s=>document.querySelector(s),key='guitar-tone-library:v1'
const devices={shredmaster:'ShredMaster',flashback2:'Flashback 2',halloffame2:'Hall of Fame 2',soran:'Soran',rig:'Rig'}
let state={version:1,lang:'pl',items:{}},entries=[],fav=false,pos=0
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
const t=(pl,en)=>state.lang==='pl'?pl:en
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{alert(t('Brak miejsca na zapis.','Browser storage unavailable.'))}}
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
let en,panels,matches,boards,mode="soran"
try{
 const [dict,layout,hints,sets,...docs]=await Promise.all(['en','panels','matches','boards',...Object.keys(devices)].map(read))
 boards=sets;en=dict;panels=layout;matches=hints
 entries=docs.flatMap(doc=>doc.entries.map(x=>({...x,device:doc.device,controls:doc.controls})))
}catch(err){$('#count').textContent=err.message;button($('aside'),'Ponów / Retry',()=>location.reload());throw err}
const name=e=>t(e.name,en.names[e.id]||e.name)
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').replace(/[^a-z0-9]+/g,' ').trim()
const href=e=>'#/'+(mode==='board'&&matches[e.id]?'board':e.device)+'/'+e.id
const item=e=>state.items[e.id]||{favorite:false,rating:0}
const status=()=>({documented:t('Udokumentowane','Documented'),reconstruction:t('Rekonstrukcja','Reconstruction'),proposal:t('Propozycja','Proposal')})
function options(sel,label,values){
 const old=sel.value;sel.replaceChildren();sel.setAttribute('aria-label',label)
 for(const [id,n] of Object.entries({'':label,...values}))el(sel,'option',n).value=id
 sel.value=old
}
function display(e){
 if(mode!=='board')return (matches[e.id]?e.id+' · ':'')+name(e)
 const m=matches[e.id]
 const q=norm($('#q').value)
 const titles=m.examples.split(' · ')
 if(e.id==='P01')return 'Radiohead · Creep · '+t('zwrotka','verse')
 if(e.id==='P46')return 'Radiohead · '+(q&&norm('My Iron Lung').includes(q)?'My Iron Lung':'Creep · '+t('refren','chorus'))
 const hit=titles.find(x=>q&&norm(x).includes(q))
 return (hit&&!titles.slice(0,2).includes(hit)?hit:titles.slice(0,2).join(' · '))||e.name
}
function modes(){
 const bar=$('#modes');bar.replaceChildren()
 for(const [id,label] of [['soran','Soran + Tube5'],['board',t('Kostki + Tube5','Pedals + Tube5')],['library',t('Pojedyncze kostki','Individual pedals')]]){
 button(bar,label,()=>{
 const current=$('nav .active')?.getAttribute('href')?.split('/')[2]
 mode=id
 $('#device').value='';$('#status').value=''
 const target=boards.map[current]&&id!=='library'&&(location.hash||$('#q').value)? '#/'+id+'/'+current:''
 history.replaceState(null,'',location.pathname+location.search+target)
 route()
 },mode===id)
 }
 $('#device').hidden=$('#status').hidden=mode!=='library'
}
function board(a,e){
 const rig=boards.map[e.id], [gain,echo,verb,wah]=boards.profiles[rig]
 const labels=['Cry Baby','ShredMaster','Flashback 2','Hall of Fame 2']
 const byId=id=>entries.find(x=>x.id===id)
 const shred=byId('creep')
 const values=boards.drive[gain]
 const drive=values?Object.fromEntries(shred.controls.map((k,i)=>[k,values[i]])):shred.settings
 const rev=boards.reverb[verb]
 const plate=byId('lady-plate')
 const data=[wah,gain&&drive,echo&&{...byId(echo).settings,...panels.flashback2.proposals[echo]},verb&&(rev||{...plate.settings,...panels.halloffame2.proposals[plate.id]})]
 el(a,'p',t('Tube5 na czysto, Tone 12:00. Zacznij cicho i wyrównaj głośność po włączeniu przesteru.','Clean Tube5, Tone at noon. Start low and match levels after engaging distortion.'))
 el(a,'small',t('Punkt wyjścia według charakteru brzmienia. Pozycje zegarowe są orientacyjne.','Suggested starting point by tone character. Clock positions are approximate.'))
 const tabs=el(a,'div','','tabs'),area=el(a,'div')
 function show(i){
 tabs.replaceChildren();area.replaceChildren()
 ;[t('Wszystkie','All'),...labels].forEach((x,j)=>button(tabs,x,()=>show(j-1),i===j-1))
 if(i===-1){
 area.className='board'
 labels.forEach((label,n)=>{
 const box=el(area,'div','','unit')
 button(box,label+'  ›',()=>show(n))
 el(box,'b',data[n]?'ON':'OFF')
 if(!data[n])return
 if(n===0){el(box,'p',t('Kołysz pedałem w rytm frazy.','Rock the pedal with the phrase.'));return}
 for(const [k,v] of Object.entries(data[n])){
 if(['TimeMs','Repeats','LevelPct'].includes(k))continue
 const row=el(box,'div','','pair')
 el(row,'small',k==='Subdivision'?t('Rytm','Rhythm'):k==='PreDelay'?'Pre-Delay':k)
 el(row,'span',({quarter:t('↑ ćwierćnuta','↑ quarter'),dotted:t('• ósemka z kropką','• dotted eighth'),both:t('↓ obie','↓ both'),short:'↑ SHORT',long:'↓ LONG'})[v]||v)
 }
 })
 return
 }
 area.className=''
 el(area,'h2',labels[i]+' · '+(data[i]?'ON':'OFF'))
 if(!data[i]){el(area,'p',t('Zostaw efekt wyłączony. Położenie gałek nie ma znaczenia.','Leave this effect bypassed. Knob positions do not matter.'));return}
 if(i===0){el(area,'p',t('Pięta daje ciemniejszą barwę, palce jaśniejszą. Kołysz pedałem w rytm frazy.','Heel down for darker sounds, toe down for brighter sounds. Rock with the phrase.'));return}
 if(i===1){
 original(area,{...shred,settings:drive,note:'',source:t('Propozycja Hohol Guitar Tone Library','Hohol Guitar Tone Library suggestion')})
 }else if(i===2)pedal(area,byId(echo),panels.flashback2,t,el,angle)
 else if(rev)pedal(area,{...plate,settings:rev},{...panels.halloffame2,proposals:{[plate.id]:rev}},t,el,angle)
 else pedal(area,plate,panels.halloffame2,t,el,angle)
 }
 show(-1)
}

function ui(){
 document.documentElement.lang=state.lang
 $('#lang').textContent=t('EN','PL')
 modes()
 $('#q').placeholder=t('Artysta, utwór, styl, tryb…','Artist, song, style, mode…')
 $('#q').setAttribute('aria-label',$('#q').placeholder)
 options($('#device'),t('Wszystkie kostki','All pedals'),Object.fromEntries(Object.entries(devices).slice(0,3)))
 options($('#status'),t('Wszystkie źródła','All sources'),status())
 render()
}
function render(){
 const nav=$('nav'),scroll=nav.scrollTop
 nav.replaceChildren()
 $('#fav').textContent='♥ '+t('Ulubione','Favorites')
 $('#fav').setAttribute('aria-pressed',fav)
 if(mode!=='library'){
 const hint=el(nav,'small',t('Wpisz styl, artystę lub tytuł. Spróbuj: ','Search by style, artist or title. Try: '))
 for(const x of ['Blues','Lady Pank','Creep'])button(hint,x,()=>{$('#q').value=x;$('#q').oninput()})
 }
 const words=norm($('#q').value).split(' ')
 const query=words.join(' ')
 const index=e=>[e.id,e.name,en.names[e.id],devices[e.device],en.tags[e.id],...Object.values(e.settings),...Object.values(panels[e.device]?.proposals[e.id]||{}),matches[e.id]?.style,matches[e.id]?.examples,matches[e.id]?.first].join(' ')
 const score=e=>{
 if(!query||!matches[e.id])return 0
 const m=matches[e.id]
 if(m.first?.some(term=>norm(term)===query))return 7
 if(norm(e.id)===query||norm(e.name)===query)return 6
 if(m.examples.split(' · ').some(x=>norm(x)===query))return 5
 if(norm(m.examples).includes(query))return 4
 if(norm(m.style).startsWith(query))return 3
 return 1
 }
 const list=entries.filter(e=>
 (mode==='library'?e.device!=='soran'&&e.device!=='rig':mode==='board'?!!boards.map[e.id]:e.device==='soran')&&
 (!fav||item(e).favorite)&&(!$('#device').value||$('#device').value===e.device)&&(!$('#status').value||$('#status').value===e.status)&&
 words.every(w=>norm(index(e)).includes(w))).sort((a,b)=>a.device===b.device?score(b)-score(a):0)
 $('#count').textContent=t('Wyniki','Results')+' · '+list.length
 let current=list.find(e=>href(e)===location.hash)||list[0]
 const topMatch=list.find(e=>matches[e.id])
 for(const e of list){
 const a=el(nav,'a',(item(e).favorite?'♥ ':'')+display(e),current===e?'active':'')
 a.href=href(e);el(a,'small',matches[e.id]?(mode==='board'?t('Kostki · propozycja','Pedals · suggestion'):t('Soran · program fabryczny','Soran · factory program')):devices[e.device]+' · '+status()[e.status])
 if(matches[e.id]&&query&&mode==='soran'){
 const m=matches[e.id]
 el(a,'small',(e===topMatch?t('Zacznij tutaj · ','Try first · '):'')+t(m.reason,m.style))
 }
 a.onclick=()=>{pos=scrollY}
 }
 nav.scrollTop=scroll
 const a=$('article');a.replaceChildren()
 if(!current){el(nav,'p',t('Brak dopasowania. Spróbuj stylu, np. blues, funk lub metal.','No match. Try a style such as blues, funk or metal.'));document.body.classList.remove('detail');return}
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
 el(top,'span',matches[e.id]?(mode==='board'?t('Kostki + Tube5 · propozycja','Pedals + Tube5 · suggestion'):'Soran + Tube5'):devices[e.device]+' · '+status()[e.status])
 const heart=button(top,data.favorite?'♥':'♡',()=>{data.favorite=!data.favorite;update();render();$('#heart')?.focus()},data.favorite)
 heart.id='heart';heart.setAttribute('aria-label',t('Ulubione','Favorite'))
 button(a,t('‹ Biblioteka','‹ Library'),()=>{location.hash=''}).id='back'
 el(a,'h1',display(e))
 if(mode==='board')board(a,e)
 else original(a,e)
 ratings(a,data,update)
}
function original(a,e){
 const knobs=e.controls.filter(k=>k in e.settings)
 const unknown=t('brak danych','unknown')
 const config=panels[e.device]
 const hasPanel=config&&e.settings.Enabled!==false
 if(hasPanel)pedal(a,e,config,t,el,angle)
 else if(knobs.length){
 const panel=el(a,'div','','panel')
 for(const k of knobs){
 const v=e.settings[k],box=el(panel,'div',k)
 let ticks=''
 for(let i=-150;i<=150;i+=15)ticks+='<path d="M50 3v'+(i%30?3:6)+'" stroke="#c6c7ca" transform="rotate('+i+' 50 50)"/>'
 box.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 100 100">'+ticks+'<circle cx="50" cy="52" r="36" fill="#101113"/><circle cx="50" cy="49" r="33" fill="#252629" stroke="#595a60"/>'+(v==null?'':'<path d="M50 36V17" stroke="#ffbf69" stroke-width="5" transform="rotate('+angle(v)+' 50 50)"/>')+'</svg>')
 el(box,'b',typeof v==='number'?v+'/10':v??unknown)
 }}
 const dl=el(a,'dl')
 for(const [k,v] of Object.entries(e.settings))if(!knobs.includes(k)&&(!hasPanel||!['Type','Subdivision','PreDelay'].includes(k))){
 const field=el(dl,'div')
 el(field,'dt',k.replace(/(Ms|Pct|Hz)$/,''))
 el(field,'dd',v==null?unknown:v===false?'OFF':v==='quarter'?t('ćwierćnuta','quarter note'):String(v).replace('Gitara',t('Gitara','Guitar'))+(k.endsWith('Pct')?'%':k.endsWith('Ms')?' ms':k.endsWith('Hz')?' Hz':''))
 }
 if(matches[e.id]){
 const m=matches[e.id]
 el(a,'b',t('Propozycja brzmienia','Suggested match'))
 el(a,'p',t(m.reason,'Suggested style: '+m.style.replace('bas gitara basowa ','')))
 if(m.examples)el(a,'p',m.examples)
 el(a,'small',t('Fabryczne są numer i nazwa. Dobór do muzyki jest propozycją do odsłuchu.','Only the number and name are factory data. Musical matches are listening suggestions.'))
 }
 if(e.note)el(a,'p',t(e.note,en.notes[e.id]||e.note))
 const src=el(a,'small',t('Źródło · ','Source · '))
 if(e.source.startsWith('https://')){const link=el(src,'a',new URL(e.source).hostname);link.href=e.source;link.target='_blank';link.rel='noopener noreferrer'}
 else src.append(e.source)
}
function ratings(a,data,update){
 el(a,'hr')
 const stars=el(a,'section')
 el(stars,'small',t('Moja ocena','My rating'))
 for(let i=1;i<=5;i++){
 const b=button(stars,'★',()=>{data.rating=data.rating===i?0:i;update();render();$('#r'+i).focus()},i<=data.rating)
 b.id='r'+i;b.setAttribute('aria-label',i+'/5')
 }

}
function route(){
 const part=location.hash.split('/')[1]
 if(part)mode=part==='board'?'board':part==='soran'?'soran':'library'
 modes()
 const detail=entries.some(e=>href(e)===location.hash)
 document.body.classList.toggle('detail',detail)
 render()
 if(detail){$('article').focus({preventScroll:true});scrollTo(0,0);$('nav .active')?.scrollIntoView({block:'nearest'})}
 else scrollTo(0,pos)
}
onhashchange=route
for(const s of ['#q','#device','#status'])$(s).oninput=()=>{history.replaceState(null,'',location.pathname+location.search);document.body.classList.remove('detail');$('nav').scrollTop=0;render()}
$('#fav').onclick=()=>{fav=!fav;$('#q').oninput()}
$('#lang').onclick=()=>{state.lang=t('en','pl');save();ui()}
ui();route()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
