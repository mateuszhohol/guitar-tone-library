export function pedal(a,e,config,t,el,angle){
 const delay=e.device==='flashback2'
 const extra=config.proposals[e.id]
 const s={...e.settings,...extra}
 const keys=e.controls
 const sw=delay?'Subdivision':'PreDelay'
 const choices={
 quarter:t('Góra · ćwierćnuta','Up · quarter note'),
 dotted:t('Środek · ósemka z kropką','Middle · dotted eighth'),
 both:t('Dół · ćwierćnuta + ósemka z kropką','Down · quarter + dotted eighth'),
 short:t('Góra · krótki (SHORT)','Up · SHORT'),
 long:t('Dół · długi (LONG)','Down · LONG')}
 const shift=({quarter:-1,dotted:0,both:1,short:-1,long:1})[s[sw]]
 const face=el(a,'div','','pedal')
 const colors=delay?['#1472b3','#299cea','#2089d2']:['#b41111','#fb3532','#df1817']
 function knob(x,y,deg){
 return `<g transform="translate(${x} ${y})"><circle cy="6" r="42" fill="#0006" filter="url(#blur)"/><circle r="40" fill="url(#black)" stroke="#141519" stroke-width="2"/>
 <g transform="rotate(${deg})"><rect x="-23" y="-36" width="46" height="72" rx="14" fill="#141414" stroke="#555"/><rect x="-18" y="-37" width="36" height="74" rx="10" fill="#303032" stroke="#666"/><path d="M0 -36V-15" stroke="white" stroke-linecap="round" stroke-width="4"/></g></g>`
 }
 const idx=config.types.indexOf(s.Type)
 const types=config.types.map((v,i)=>{
 const r=(i-5)*Math.PI/6
 const x=233+Math.sin(r)*59,y=195-Math.cos(r)*54
 const label=v.replace('TP','')
 return `<g transform="translate(${x} ${y})">${i===idx?'<rect x="-20" y="-9" width="40" height="18" rx="4" fill="#ffe59a"/>':''}<text y="4" fill="${i===idx?'#101214':'white'}" font-size="12" textLength="${Math.min(32,label.length*6)}" lengthAdjust="spacingAndGlyphs">${label}</text></g>`
 }).join('')
 const note=(x,y,flag)=>`<g transform="translate(${x} ${y})"><ellipse rx="3" ry="2" transform="rotate(-25)"/><path d="M2 0V-10${flag?'q7 5 3 7':''}" stroke="white" fill="none"/>${flag?'<circle cx="7" r="1.2"/>':''}</g>`
 face.innerHTML=`<svg viewBox="0 0 330 555" aria-hidden="true" fill="white" font-family="Arial,sans-serif" text-anchor="middle" font-weight="bold">
 <defs><linearGradient id="paint"><stop stop-color="${colors[0]}"/><stop offset=".04" stop-color="${colors[1]}"/><stop offset=".14" stop-color="${colors[2]}"/><stop offset=".9" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient>
 <linearGradient id="steel" x2=".85" y2="1"><stop stop-color="#555"/><stop offset=".22" stop-color="white"/><stop offset=".48" stop-color="#999"/><stop offset=".7" stop-color="#eee"/><stop offset="1" stop-color="#444"/></linearGradient>
 <linearGradient id="black"><stop stop-color="#555"/><stop offset=".23" stop-color="#151515"/><stop offset=".8" stop-color="#333"/><stop offset="1" stop-color="#161616"/></linearGradient>
 <filter id="blur"><feGaussianBlur stdDeviation="5"/></filter></defs>
 ${[277,350].map(y=>`<rect x="3" y="${y}" width="324" height="38" rx="5" fill="url(#steel)"/>`).join('')}
 <rect x="24" y="10" width="282" height="536" rx="30" fill="url(#paint)" stroke="${colors[0]}" stroke-width="5"/>
 <rect x="27" y="12" width="276" height="530" rx="27" stroke="white" opacity=".25" fill="none"/>
 <text x="95" y="36">${keys[0].toUpperCase()}</text><text x="235" y="36">${keys[1].toUpperCase()}</text><text x="95" y="149">LEVEL</text>
 ${knob(95,80,angle(s[keys[0]]))}${knob(235,80,angle(s[keys[1]]))}${knob(95,195,angle(s.Level))}${knob(233,195,(idx-5)*30)}${types}
 <rect x="142" y="${(delay?36:49)+(shift+1)*(delay?14:0)+(delay?0:(shift+1)*7)}" width="46" height="13" rx="4" fill="#101214" opacity=".65"/>
 ${delay?note(165,46,false)+note(165,60,true)+note(151,74,false)+'<text x="162" y="73" font-size="10">+</text>'+note(171,74,true):'<g font-size="10"><text x="165" y="43">PRE-DELAY</text><text x="165" y="57">SHORT</text><text x="165" y="71">LONG</text></g>'}
 <circle cx="165" cy="94" r="12" fill="#151515" stroke="url(#steel)" stroke-width="4"/>
 <path d="M165 94v${shift*13}" stroke="#ddd" stroke-width="8"/><circle cx="165" cy="${94+shift*13}" r="6" fill="url(#steel)" stroke="#333"/>
 <circle cx="148" cy="123" r="6" fill="#743604" stroke="#ddd"/><text x="176" y="127" font-size="11">MASH</text>
 <circle cx="165" cy="266" r="12" fill="#ff3923" stroke="#822513" stroke-width="3"/><circle cx="162" cy="262" r="4" fill="#fff7ba"/>
 <text transform="translate(55 321) rotate(-90)" font-size="11">STEREO　OUT　MONO</text><text transform="translate(275 321) rotate(-90)" font-size="11">STEREO　IN　MONO</text>
 <text x="165" y="328" font-size="34" font-style="italic" textLength="190" lengthAdjust="spacingAndGlyphs">${delay?'FLASHBACK «':'HALL OF FAME 2'}</text><text x="165" y="348" font-size="12">${delay?'DELAY AND LOOPER':'REVERB'}</text>
 <circle cx="165" cy="418" r="45" fill="url(#steel)"/><circle cx="165" cy="418" r="30" fill="url(#steel)" stroke="#555" stroke-width="2"/><text x="244" y="423" font-size="13">))) MASH</text>
 <text x="165" y="478" font-size="12">TRUE BYPASS</text><text x="165" y="522" font-size="30" letter-spacing="-1">tc electronic</text></svg>`
 const values=el(face,'div')
 for(const k of [...keys,'Type',sw]){
 const line=el(values,'div','','setting')
 el(line,'small',k==='Type'?t(delay?'Typ delaya':'Typ pogłosu',delay?'Delay type':'Reverb type'):k===sw?(delay?t('Przełącznik rytmu','Subdivision'):'Pre-Delay'):k)
 el(line,'b',(k===sw?choices[s[k]]:s[k])+(k in extra?' *':''))
 }
 el(values,'small',t('* Nowa propozycja do wypróbowania.','* New suggested starting point.'))
 if(e.settings.TimeMs)el(values,'p',t('Pozycje startowe są orientacyjne. Czas i liczbę powtórzeń dopasuj ze słuchu do celu poniżej.','Dial positions are approximate. Adjust by ear to the targets below.'))
 if(s.Type==='TP1')el(values,'p',t('Najpierw zapisz chorus w TP1. Działanie gałek zależy od mapowania TonePrint.','First save the chorus in TP1. Knob behavior depends on TonePrint mapping.'))
 const link=el(values,'a',t('Instrukcja panelu ↗','Panel guide ↗'));link.href=config.source;link.target='_blank';link.rel='noopener'
}
