function angle(value) {
  if (!value) return null
  const [hours, minutes] = value.split(':').map(Number)
  return 30 * (hours + minutes/60 - 12)
}

export function dial(value) {
  const degrees = angle(value)
  return `<svg viewBox="-35 -35 70 70" aria-hidden="true">
    <path d="M-15 26A30 30 0 1 1 15 26" fill="none" stroke="#deded6" stroke-width="3"/>
    <path d="M-15 26A30 30 0 ${degrees>30?1:0} 1 ${30*Math.sin(degrees*Math.PI/180)} ${-30*Math.cos(degrees*Math.PI/180)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <circle r="23" cy="2" fill="#0002"/><circle r="23" fill="#232e2e"/>
    <circle r="19" fill="#354040" stroke="#58615e"/>
    <path d="M0 -21V-7" transform="rotate(${degrees})" stroke="white" stroke-width="4" stroke-linecap="round"/>
  </svg>`
}

export function icon(key) {
  const knobs = {
    tube:[[20,23,8],[12,9,3],[28,9,3]],
    shred:[6,13,20,27,34].map(x=>[x,14,3]),
    delay:[[11,13,6],[29,13,6],[11,29,6],[29,29,6]]
  }
  const amp = key==='amp'
  const controls = amp ? [[20,16,4]] : knobs[key] || knobs.delay
  return `<svg viewBox="0 0 40 60" aria-hidden="true">
    <rect x="${key==='tube'?4:0}" y="${amp?9:2}" width="${key==='tube'?32:40}" height="${amp?42:56}" rx="5" fill="currentColor"/>
    ${controls.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#151a19" stroke="#fff9"/>`).join('')}
    ${amp?'<path stroke="#fff9" stroke-width="23" stroke-dasharray="1 2" d="M4 35h32"/>':'<circle cx="20" cy="46" r="6" stroke="#eee" stroke-width="2" fill="#bbb"/>'}
    ${key==='shred'?'<path d="M7 22h26" stroke="#f4bc73"/>':''}
  </svg>`
}

function spatial(delay,config,keys,data){
 const s=data || {}
 const sw=delay?'Subdivision':'PreDelay'
 const shift=({quarter:-1,dotted:0,both:1,short:-1,long:1})[s[sw]] ?? 0
 const colors=delay?['#1472b3','#299cea','#2089d2']:['#b41111','#fb3532','#df1817']
 function knob(x,y,deg){
 return `<g transform="translate(${x} ${y})"><circle cy="6" r="42" fill="#0006" filter="url(#blur)"/><circle r="40" fill="url(#black)" stroke="#141519" stroke-width="2"/>
 <g transform="rotate(${deg??0})"><rect x="-23" y="-36" width="46" height="72" rx="14" fill="#141414" stroke="#555"/><rect x="-18" y="-37" width="36" height="74" rx="10" fill="url(#black)" stroke="#666"/><path opacity="${deg===null?0:1}" d="M0 -36V-15" stroke="white" stroke-linecap="round" stroke-width="4"/></g></g>`
 }
 const idx=config.types.indexOf(s.Type)
 const types=config.types.map((v,i)=>{
 const r=(i-5)*Math.PI/6
 const x=233+Math.sin(r)*59+(i===4?-5:0),y=195-Math.cos(r)*54+(i===5?-6:0)
 const label=v.replace('TP','')
 return `<g transform="translate(${x} ${y})">${i===idx?'<rect x="-16" y="-8" width="32" height="16" rx="4" fill="#ffe59a"/>':''}<text y="4" fill="${i===idx?'#101214':'white'}" font-size="12" textLength="${Math.min(29,label.length*6)}" lengthAdjust="spacingAndGlyphs">${label}</text></g>`
 }).join('')
 const note=(x,y,flag)=>`<g transform="translate(${x} ${y})"><ellipse rx="3" ry="2" transform="rotate(-25)"/><path d="M2 0V-10${flag?'q7 5 3 7':''}" stroke="white" fill="none"/>${flag?'<circle cx="7" r="1.2"/>':''}</g>`
 return `<svg viewBox="0 0 330 555" aria-hidden="true" fill="white" font-family="Arial,sans-serif" text-anchor="middle" font-weight="bold">
 <defs><linearGradient id="paint"><stop stop-color="${colors[0]}"/><stop offset=".04" stop-color="${colors[1]}"/><stop offset=".14" stop-color="${colors[2]}"/><stop offset=".9" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient>
 <linearGradient id="steel" x2=".85" y2="1"><stop stop-color="#555"/><stop offset=".22" stop-color="white"/><stop offset=".48" stop-color="#999"/><stop offset=".7" stop-color="#eee"/><stop offset="1" stop-color="#444"/></linearGradient>
 <linearGradient id="black"><stop stop-color="#555"/><stop offset=".23" stop-color="#151515"/><stop offset=".8" stop-color="#333"/><stop offset="1" stop-color="#161616"/></linearGradient>
 <filter id="blur"><feGaussianBlur stdDeviation="5"/></filter></defs>
 ${[277,350].map(y=>`<rect x="3" y="${y}" width="324" height="38" rx="5" fill="url(#steel)"/>`).join('')}
 <rect x="24" y="10" width="282" height="536" rx="30" fill="url(#paint)" stroke="${colors[0]}" stroke-width="5"/>
 <rect x="27" y="12" width="276" height="530" rx="27" stroke="white" opacity=".25" fill="none"/>
 <text x="95" y="36">${keys[0].toUpperCase()}</text><text x="235" y="36">${keys[1].toUpperCase()}</text><text x="95" y="149">LEVEL</text>
 ${knob(95,80,angle(s[keys[0]]))}${knob(235,80,angle(s[keys[1]]))}${knob(95,195,angle(s.Level))}${knob(233,195,idx<0?null:(idx-5)*30)}${types}
 <rect visibility="${data?"visible":"hidden"}" x="142" y="${(delay?36:49)+(shift+1)*(delay?14:0)+(delay?0:(shift+1)*7)}" width="46" height="13" rx="4" fill="#101214" opacity=".65"/>
 ${delay?note(165,46,false)+note(165,60,true)+note(151,74,false)+'<text x="162" y="73" font-size="10">+</text>'+note(171,74,true):'<g font-size="10"><text x="165" y="43">PRE-DELAY</text><text x="165" y="57">SHORT</text><text x="165" y="71">LONG</text></g>'}
 <circle cx="165" cy="94" r="12" fill="#151515" stroke="url(#steel)" stroke-width="4"/>
 <g opacity="${data?1:0}"><path d="M165 94v${shift*13}" stroke="#ddd" stroke-width="8"/><circle cx="165" cy="${94+shift*13}" r="6" fill="url(#steel)" stroke="#333"/></g>
 <circle cx="148" cy="123" r="6" fill="#743604" stroke="#ddd"/><text x="176" y="127" font-size="11">MASH</text>
 <circle cx="165" cy="266" r="12" fill="${data?"#ff3923":"#521c15"}" stroke="#822513" stroke-width="3"/><circle cx="162" cy="262" r="4" fill="${data?"#fff7ba":"#886765"}"/>
 <text transform="translate(55 321) rotate(-90)" font-size="11">STEREO　OUT　MONO</text><text transform="translate(275 321) rotate(-90)" font-size="11">STEREO　IN　MONO</text>
 <text x="165" y="328" font-size="34" font-style="italic" textLength="190" lengthAdjust="spacingAndGlyphs">${delay?'FLASHBACK «':'HALL OF FAME 2'}</text><text x="165" y="348" font-size="12">${delay?'DELAY AND LOOPER':'REVERB'}</text>
 <circle cx="165" cy="418" r="45" fill="url(#steel)"/><circle cx="165" cy="418" r="30" fill="url(#steel)" stroke="#555" stroke-width="2"/><text x="244" y="423" font-size="13">))) MASH</text>
 <text x="165" y="478" font-size="12">TRUE BYPASS</text><text x="165" y="522" font-size="30" letter-spacing="-1">tc electronic</text></svg>`
}

function hardware(key,values) {
  const tube = key==='tube'
  const color = tube ? ['#25714b','#57b080','#369963','#26774e'] : ['#111114','#39393b','#1d1d20','#111113']
  const gradient = (id,colors)=>`<linearGradient id="${id}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
  function control(x,y,r,i) {
    const rotation = angle(values?.[i])
    return `<g transform="translate(${x} ${y}) scale(${r/40})">
      <circle r="41" cy="6" fill="#0008" filter="url(#shade)"/>
      <circle r="40" fill="url(#rim)" stroke="#141414"/>
      <circle r="33" fill="#303034" stroke="#101012" stroke-width="8" stroke-dasharray="4 3"/>
      <g transform="rotate(${rotation??0})">
        <circle r="30" fill="#19191a" stroke="#474749"/>
        ${tube && !i ? '<path d="M0 -33 Q12 -27 24 -26 Q25 -10 32 2 Q24 10 21 24 Q10 23 0 30 Q-10 23 -21 24 Q-24 10 -32 2 Q-25 -10 -24 -26 Q-12 -27 0 -33" stroke="#515153" stroke-width="2" fill="#161617"/>':''}
        ${values?`<path d="M0 -34V-6" stroke="#ffffee" stroke-width="${r<23?7:4}" stroke-linecap="round"/>`:''}
      </g></g>`
  }
  const lamp=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${values?'#ff2611':'#4a181b'}" stroke="#230e0e" stroke-width="2"/><ellipse cx="${-r/3}" cy="${-r/3}" rx="${r/3}" ry="${r/5}" fill="#fff9"/></g>`
  const foot=(x,y)=>`<g transform="translate(${x} ${y})">
    <circle r="42" cy="6" fill="#0009" filter="url(#shade)"/>
    <circle r="41" fill="url(#metal)"/>
    <path d="M-36 0 -18 -31H18L36 0 18 31H-18Z" stroke="#675f51" fill="url(#metal)"/>
    <circle r="27" stroke="#46433e" fill="url(#metal)"/>
    <rect x="-20" width="40" height="22" fill="url(#metal)"/>
    <circle cy="17" r="22" fill="#c7c4b8" stroke="url(#metal)" stroke-width="5"/></g>`
  return `<svg viewBox="${tube?'0 0 300 560':'0 0 530 560'}" fill="#faf7e9" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" aria-hidden="true">
    <defs>${gradient('coat',color)}${gradient('metal',['#555','#fefcf3','#898678','#eee9db','#76736d','#eee'])}
      ${gradient('rim',['#161618','#49494c','#222225','#101013'])}
      <filter id="shade"><feGaussianBlur stdDeviation="5"/></filter></defs>
    ${tube ? `
      <rect x="5" y="238" width="64" height="56" rx="6" fill="url(#metal)"/>
      <rect x="232" y="154" width="64" height="56" rx="6" fill="url(#metal)"/>
      <rect x="42" y="7" width="216" height="546" rx="21" fill="url(#coat)" stroke="#22573c" stroke-width="3"/>
      <rect x="44" y="9" width="212" height="542" rx="20" fill="none" stroke="#fff5" stroke-width="3"/>
      <text x="150" y="30" font-size="13">DC IN</text>
      <text x="95" y="56">TONE</text><text x="205" y="56">LEVEL</text>
      ${control(95,85,23,1)}${control(205,85,23,2)}${lamp(150,79,14)}
      <text x="150" y="131">OVERDRIVE</text>${control(150,211,71,0)}
      <text transform="translate(52 214) rotate(90)" font-size="14">OUTPUT</text>
      <text transform="translate(247 198) rotate(-90)" font-size="14">INPUT</text>
      <path d="M44 297H256V329H44" fill="#ffffff1f" stroke="#fff4" stroke-width="3"/>
      <rect x="58" y="344" width="184" height="188" rx="13" stroke="#fff9" stroke-width="4" fill="none"/>
      <text x="150" y="381" font-size="30" textLength="159" lengthAdjust="spacingAndGlyphs">TUBE SCREAMER</text>
      <text x="150" y="400" letter-spacing="3">MINI</text>
      ${foot(150,453)}
      <text x="150" y="539" font-size="26" font-style="italic" stroke="#307e55" stroke-width="6" paint-order="stroke">Ibanez</text>` : `
      <rect x="9" y="19" width="512" height="533" rx="13" fill="url(#coat)" stroke="#111" stroke-width="5"/>
      <rect x="18" y="23" width="494" height="102" rx="7" fill="#101013"/>
      ${['Gain','Bass','Contour','Treble','Volume'].map((label,i)=>control(85+90*i,72,39,i)+`<text x="${85+90*i}" y="153" font-size="17">${label}</text>`).join('')}
      <path d="M20 124H510M20 230H510M20 514H510" stroke="#515155" stroke-width="3"/>
      <path d="M38 164H492M38 217H492" stroke="#cdba59" stroke-width="3"/>
      <text x="265" y="207" font-size="50" font-style="italic" fill="#dac562" textLength="387" lengthAdjust="spacingAndGlyphs">SHREDMASTER</text>
      ${lamp(265,265,9)}${foot(265,344)}
      <text x="265" y="470" font-family="Brush Script MT, cursive" font-size="90" font-style="italic" fill="#121214" stroke="#414144" stroke-width="1">Marshall</text>`}
  </svg>`
}

export function face(key,values,panel,labels,data) {
  return panel ? spatial(key==='delay',panel,labels,data) : hardware(key,values)
}
