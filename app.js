import {pedal} from './pedal.js'
const $=s=>document.querySelector(s),key='guitar-tone-library:v1'
const devices={shredmaster:'ShredMaster',flashback2:'Flashback 2',halloffame2:'Hall of Fame 2',soran:'Soran',rig:'Rig'}
let state={version:1,items:{}},entries=[],fav=false,pos=0
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
let lang='pl',pl={},amp,songs
try{if(localStorage.getItem('gtl-language')==='en')lang='en'}catch{}
const t=(polish,english)=>lang==='pl'?polish:english
const tr=x=>lang==='pl'&&Object.hasOwn(pl,x)?pl[x]:x
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{alert(t('Nie można zapisać danych w przeglądarce.','Browser storage unavailable.'))}}
function el(parent,tag,text='',cls=''){
 const n=document.createElement(tag);n.textContent=tr(text);n.className=cls;parent.append(n);return n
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
let en,panels,matches,boards,mode="board"
try{
 const [dict,layout,hints,sets,translations,tones,tracks,...docs]=await Promise.all(['en','panels','matches','boards','pl','amp','songs',...Object.keys(devices)].map(read))
 pl=translations;amp=tones;songs=tracks;boards=sets;en=dict;panels=layout;matches=hints
 entries=docs.flatMap(doc=>doc.entries.map(x=>({...x,device:doc.device,controls:doc.controls})))
 installSongs()
}catch(err){$('#count').textContent=err.message;button($('aside'),'Retry',()=>location.reload());throw err}
const name=e=>tr(en.names[e.id]||e.name)
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').replace(/[^a-z0-9]+/g,' ').trim()
const href=e=>'#/'+(mode==='board'&&matches[e.id]?'board':e.device)+'/'+e.id
const item=e=>state.items[e.id]||{favorite:false,rating:0}
const status=()=>({documented:'Documented',reconstruction:'Reconstruction',proposal:'Proposal'})
function options(sel,label,values){
 const old=sel.value;sel.replaceChildren();sel.setAttribute('aria-label',tr(label))
 for(const [id,n] of Object.entries({'':label,...values}))el(sel,'option',n).value=id
 sel.value=old
}
function installSongs(){
 const extra=[]
 for(const [id,s] of Object.entries(songs)){
 const preset=entries.find(e=>e.id===s.program)
 const song=s.artist+' · '+s.title
 extra.push({...preset,id,name:s.title,settings:{Program:s.program}})
 matches[id]={style:s.genre,examples:song,reason:s.part[0]}
 boards.map[id]=id
 boards.drive[id]=s.drive
 boards.profiles[id]=[id,s.delay,s.reverb]
 boards.guides[id]={genre:s.genre,title:s.title,song,pickup:'Bridge · humbucker',tone:s.tone,play:s.play[1],fix:s.fix[1]}
 pl[s.play[1]]=s.play[0];pl[s.fix[1]]=s.fix[0]
 amp[id]=s.amp
 }
 entries.unshift(...extra)
}
function ampInfo(a,e){
 const info=el(a,'details','','ampInfo')
 const title=el(info,'summary')
 const dial=el(title,'span','','ampKnob')
 dial.style.transform='rotate('+angle(amp[e.id])+'deg)'
 el(title,'b','AMP · Tone '+amp[e.id])
 el(title,'small',t('Jak ustawić? ▾','Setup tips ▾'))
 el(info,'p',t('Tube5 Celestion ma jedną regulację barwy. Ustaw Tone jak na tarczy, a Volume dobierz do głośności, przy której akordy pozostają czyste. Przełącznik 5 W / 1 W zmienia moc. Po jego przełączeniu ponownie porównaj poziomy.','The Tube5 Celestion has one tone control. Set Tone as shown and use Volume to keep chords clean. The 5 W / 1 W switch changes power. Compare levels again after switching.'))
 el(info,'p',t('Zagraj ten sam riff w trzech ustawieniach: wskazanym, pół godziny w lewo i pół godziny w prawo. Gdy atak kłuje, wybierz łagodniejsze brzmienie. Gdy nuty się zlewają, wybierz jaśniejsze. Godziny to propozycje, 12:00 oznacza środek skali.','Play the same riff at the suggested setting and half an hour to either side. Choose the softer sound for harsh attacks or the brighter one for blurred notes. These are suggestions. Noon is the midpoint of the dial.'))
 const link=el(info,'a',t('Instrukcja wzmacniacza ↗','Amp manual ↗'))
 link.href='https://www.manualslib.com/manual/3070378/Harley-Benton-Tube5-Celestion.html?page=14';link.target='_blank';link.rel='noopener'
}

function guideFor(e){
 const g=boards.guides[e.id],q=norm($('#q').value)
 if(!g||!q)return g
 if(norm(matches[e.id].examples).includes(q)&&!norm(g.song).includes(q))return null
 return g
}
function display(e){
 if(songs[e.id])return mode==='board'?e.name:e.settings.Program+' · '+entries.find(x=>x.id===e.settings.Program).name+' / '+e.name
 if(mode!=='board')return (matches[e.id]?e.id+' · ':'')+name(e)
 const m=matches[e.id]
 if(guideFor(e))return tr(guideFor(e).title)
 const q=norm($('#q').value)
 const titles=m.examples.split(' · ')
 if(e.id==='P01')return 'Radiohead · Creep · '+t('zwrotka','verse')
 if(e.id==='P46')return 'Radiohead · '+(q&&norm('My Iron Lung').includes(q)?'My Iron Lung':'Creep · '+t('refren','chorus'))
 const hit=titles.find(x=>q&&norm(x).includes(q))
 return (hit&&!titles.slice(0,2).includes(hit)?hit:titles.slice(0,2).join(' · '))||e.name
}
function modes(){
 const bar=$('#modes');bar.replaceChildren()
 for(const [id,label] of [['board','Pedals + Amp'],['library','Individual Pedals'],['soran','Soran + Amp']]){
 button(bar,label,()=>{
 const current=$('nav .active')?.getAttribute('href')?.split('/')[2]
 if(id==='library'||mode==='library')$('#q').value=''
 mode=id
 $('#device').value='';$('#status').value=''
 const target=boards.map[current]&&id!=='library'&&(location.hash||$('#q').value)? '#/'+id+'/'+current:''
 history.replaceState(null,'',location.pathname+location.search+target)
 route()
 },mode===id)
 }
 $('#device').hidden=$('#status').hidden=mode!=='library'
}
function signalPath(parent, effects){
 const group=el(parent,'div','','signalPath')
 el(group,'small',t('Tor sygnału','Signal path'))
 const path=el(group,'ol')
 const nodes=[[t('Gitara','Guitar'),null],...effects,[t('Wzmacniacz','Amp'),null]]
 for(const [label,enabled] of nodes){
 const node=el(path,'li')
 el(node,'span',label)
 if(enabled!==null)el(node,'small',enabled?'ON':'OFF',enabled?'activeEffect':'bypassedEffect')
 }
}
function soranDiagram(parent){
 const diagram=el(parent,'figure','','soranDiagram')
 const image=el(diagram,'img')
 image.src='./soran.svg'
 image.width=640
 image.height=365
 image.alt=t('Schemat Sorana Dual Stomp z ekranem po lewej i pedałem ekspresji po prawej','Soran Dual Stomp diagram with the display on the left and expression pedal on the right')
}

function board(a,e){
 const rig=guideFor(e)?boards.map[e.id]:(boards.previous[e.id]||boards.map[e.id]), [gain,echo,verb]=boards.profiles[rig]
 const labels=['ShredMaster','Flashback 2','Hall of Fame 2']
 const byId=id=>entries.find(x=>x.id===id)
 const shred=byId('creep')
 const values=boards.drive[gain]
 const drive=values?Object.fromEntries(shred.controls.map((k,i)=>[k,values[i]])):shred.settings
 const rev=boards.reverb[verb]
 const plate=byId('lady-plate')
 const data=[gain&&drive,echo&&{...byId(echo).settings,...panels.flashback2.proposals[echo]},verb&&(rev||{...plate.settings,...panels.halloffame2.proposals[plate.id]})]
 const guide=guideFor(e)
 if(guide)el(a,'p',songs[e.id]?songs[e.id].artist+' · '+t(...songs[e.id].part):guide.song,'track')
 const strip=el(a,'div','','strip')
 for(const [label,value] of [['Pickup',guide?.pickup||'Start with bridge'],['Guitar tone',guide?guide.tone+' / 10':'Try 8 / 10']]){
 const group=el(strip,'div');el(group,'small',label);el(group,'strong',value)
 }
 signalPath(a,labels.map((label,i)=>[label,Boolean(data[i])]))
 ampInfo(a,e)
 const tabs=el(a,'div','','tabs'),area=el(a,'div')
 function show(i){
 tabs.replaceChildren();area.replaceChildren()
 ;['All',...labels].forEach((x,j)=>button(tabs,x,()=>show(j-1),i===j-1))
 if(i===-1){
 area.className='board'
 labels.forEach((label,n)=>{
 const box=el(area,'div','','unit')
 button(box,label+'  ›',()=>show(n))
 el(box,'b',data[n]?'ON':'OFF')
 box.classList.toggle('off',!data[n])
 const art=button(box,'',()=>show(n));art.className='art';art.setAttribute('aria-label',t('Otwórz ','Open ')+label)
 if(n===0){
 const d=data[n]
 art.innerHTML='<div class="marshall"><div class="dials">'+Object.keys(drive).map(k=>'<div><i style="transform:rotate('+(d?angle(d[k]):0)+'deg)"></i>'+k+'</div>').join('')+'</div><em>Marshall</em><strong>ShredMaster</strong><div class="stomp"></div></div>'
 }else{
 const tmp=document.createElement('div')
 const device=n===1?'flashback2':'halloffame2'
 const config=panels[device]
 const settings=data[n]||{...byId(n===1?'fb1':'lady-plate').settings,...config.proposals[n===1?'fb1':'lady-plate']}
 pedal(tmp,{id:'thumbnail',device,settings,controls:byId(n===1?'fb1':'lady-plate').controls},{...config,proposals:{thumbnail:{}}},t,el,angle)
 const svg=tmp.querySelector('svg')
 svg.innerHTML=svg.innerHTML.replace(/id="(.*?)"/g,'id="'+device+'-$1"').replaceAll('url(#','url(#'+device+'-')
 art.append(svg)
 }
 if(!data[n])el(box,'small','Bypassed · leave off')

 if(!data[n])return
 for(const [k,v] of Object.entries(data[n])){
 if(['TimeMs','Repeats','LevelPct'].includes(k))continue
 const row=el(box,'div','','pair')
 el(row,'small',k==='Subdivision'?'Rhythm':k==='PreDelay'?'Pre-Delay':k)
 el(row,'span',({quarter:'↑ quarter',dotted:'• dotted eighth',both:'↓ both',short:'↑ SHORT',long:'↓ LONG'})[v]||v)
 }
 })
 return
 }
 area.className=''
 el(area,'h2',labels[i]+' · '+(data[i]?'ON':'OFF'))
 if(!data[i]){el(area,'p','Leave this effect bypassed. Knob positions do not matter.');return}
 if(i===0){
 original(area,{...shred,settings:drive,note:'',source:'Hohol Guitar Tone Library suggestion'})
 }else if(i===1)pedal(area,byId(echo),panels.flashback2,t,el,angle)
 else if(rev)pedal(area,{...plate,settings:rev},{...panels.halloffame2,proposals:{[plate.id]:rev}},t,el,angle)
 else pedal(area,plate,panels.halloffame2,t,el,angle)
 }
 show(-1)
 if(guide)tips(a,guide)
 el(a,'small','Suggested settings · Match output levels at low volume.','foot')
}
function tips(a,g){
 const group=el(a,'div','','tips')
 for(const [label,text] of [['Playing tip',g.play],['Fine-tune',g.fix]]){
 const line=el(group,'div');el(line,'b',label);el(line,'p',text)
 }
}

function ui(){
 document.documentElement.lang=lang
 for(const b of document.querySelectorAll('#language button'))b.setAttribute('aria-pressed',b.dataset.lang===lang)
 modes()
 $('#q').placeholder=tr('Artist, song, style, mode…')
 $('#q').setAttribute('aria-label',$('#q').placeholder)
 options($('#device'),'All pedals',Object.fromEntries(Object.entries(devices).slice(0,3)))
 options($('#status'),'All sources',status())
 render()
}
function render(){
 const nav=$('nav'),scroll=nav.scrollTop
 nav.replaceChildren()
 $('#fav').textContent='♥ '+tr('Favorites')
 $('#fav').setAttribute('aria-pressed',fav)
 const genres=$('#genres');genres.replaceChildren();genres.hidden=mode==='library'
 if(!genres.hidden)for(const x of ['Pop Rock','Metal','Reggae','Blues','Jazz','Funk']){
 button(genres,x,()=>{$('#q').value=$('#q').value===x?'':x;$('#q').oninput()},$('#q').value===x)
 }
 const words=norm($('#q').value).split(' ')
 const query=words.join(' ')
 const index=e=>[tr(boards.guides[e.id]?.title),tr(e.name),songs[e.id]?.program,songs[e.id]?.title.replaceAll('.',''),boards.guides[e.id]?.title,boards.guides[e.id]?.song,boards.guides[e.id]?.genre,e.id,e.name,en.names[e.id],devices[e.device],en.tags[e.id],...Object.values(e.settings),...Object.values(panels[e.device]?.proposals[e.id]||{}),matches[e.id]?.style,matches[e.id]?.examples,matches[e.id]?.first].join(' ')
 const score=e=>{
 const g=boards.guides[e.id]
 if(songs[e.id]&&query===norm(e.name))return 30
 if(songs[e.id]&&query&&norm(g.song+' '+g.genre+' '+e.name.replaceAll('.','')).includes(query))return 20
 if(!query)return mode==='board'&&g?200-Object.keys(boards.guides).indexOf(e.id):0
 if(!matches[e.id])return 0
 if(g&&norm(g.song).includes(query))return 10
 if(g&&norm(g.genre)===query)return 12-Object.keys(boards.guides).indexOf(e.id)/100

 const m=matches[e.id]
 if(m.first?.some(term=>norm(term)===query))return 11
 if(norm(e.id)===query||norm(e.name)===query)return 6
 if(m.examples.split(' · ').some(x=>norm(x)===query))return 5
 if(norm(m.examples).includes(query))return 4
 if(norm(m.style).startsWith(query))return 3
 return 1
 }
 const list=entries.filter(e=>
 (mode!=='soran'||!songs[e.id]||query||fav||href(e)===location.hash)&&
 (mode==='library'?e.device!=='soran'&&e.device!=='rig':mode==='board'?!!boards.map[e.id]:e.device==='soran')&&
 (!fav||item(e).favorite)&&(!$('#device').value||$('#device').value===e.device)&&(!$('#status').value||$('#status').value===e.status)&&
 words.every(w=>norm(index(e)).includes(w))).sort((a,b)=>a.device===b.device?score(b)-score(a):0)
 $('#count').textContent=tr('Results')+' · '+list.length
 let current=list.find(e=>href(e)===location.hash)||list[0]
 const topMatch=list.find(e=>matches[e.id])
 for(const e of list){
 const a=el(nav,'a',(item(e).favorite?'♥ ':'')+display(e),current===e?'active':'')
 a.href=href(e);el(a,'small',songs[e.id]?songs[e.id].artist+' · '+t(...songs[e.id].part):mode==='board'&&guideFor(e)?boards.guides[e.id].song:matches[e.id]?(mode==='board'?'Pedals · suggestion':'Soran · factory program'):devices[e.device]+' · '+tr(status()[e.status]))
 if(matches[e.id]&&query&&mode==='soran'){
 const m=matches[e.id]
 el(a,'small',(e===topMatch?t('Zacznij tutaj · ','Try first · '):'')+t(m.reason,m.style))
 }
 a.onclick=()=>{pos=scrollY}
 }
 nav.scrollTop=scroll
 const a=$('article');a.replaceChildren()
 if(!current){el(nav,'p','No match. Try a style such as blues, funk or metal.');document.body.classList.remove('detail');return}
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
 el(top,'span',mode==='board'&&guideFor(e)?boards.guides[e.id].genre+'  /  '+tr('Pedals + Amp'):matches[e.id]?(mode==='board'?'Pedals + Amp · suggestion':'Soran + Amp'):devices[e.device]+' · '+tr(status()[e.status]))
 const heart=button(top,data.favorite?'♥':'♡',()=>{data.favorite=!data.favorite;update();render();$('#heart')?.focus()},data.favorite)
 heart.id='heart';heart.setAttribute('aria-label',tr('Favorite'))
 button(a,'‹ Library',()=>{location.hash=''}).id='back'
 el(a,'h1',display(e))
 if(mode==='board')board(a,e)
 else {
 if(mode==='soran'){
 signalPath(a,[['Soran Dual Stomp',null]])
 soranDiagram(a)
 }
 ampInfo(a,e)
 original(a,e)
 }
 ratings(a,data,update)
}
function original(a,e){
 const knobs=e.controls.filter(k=>k in e.settings)
 const unknown='unknown'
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
 el(field,'dd',v==null?unknown:v===false?'OFF':v==='quarter'?'quarter note':String(v).replace('Gitara','Guitar')+(k.endsWith('Pct')?'%':k.endsWith('Ms')?' ms':k.endsWith('Hz')?' Hz':''))
 }
 if(matches[e.id]){
 const m=matches[e.id]
 el(a,'b','Suggested match')
 el(a,'p',songs[e.id]?t(...songs[e.id].part):t(m.reason,'Suggested style: '+m.style))
 if(guideFor(e)){
 const g=boards.guides[e.id];el(a,'h2',g.title);el(a,'p',g.song);el(a,'p',tr(g.pickup)+t(' · Tone gitary ',' · Guitar tone ')+g.tone+'/10');tips(a,g)
 }
 if(m.examples&&!songs[e.id])el(a,'p',t('Spróbuj także · ','Also try · ')+m.examples)
 el(a,'small','Only the number and name are factory data. Musical matches are listening suggestions.')
 }
 if(e.note)el(a,'p',tr(en.notes[e.id]||e.note))
 const src=el(a,'small',t('Źródło · ','Source · '))
 if(e.source.startsWith('https://')){const link=el(src,'a',new URL(e.source).hostname);link.href=e.source;link.target='_blank';link.rel='noopener noreferrer'}
 else src.append(tr(matches[e.id]?'Soran factory MIDI program list':'Hohol Guitar Tone Library · practice suggestions'))
}
function ratings(a,data,update){
 el(a,'hr')
 const stars=el(a,'section')
 el(stars,'small','My rating')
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
for(const btn of document.querySelectorAll('#language button'))btn.onclick=()=>{
 lang=btn.dataset.lang
 try{localStorage.setItem('gtl-language',lang)}catch{}
 ui()
}
ui();route()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js')
