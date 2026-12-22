import { useId, useRef, useState } from 'react'
import type { FormEvent, PointerEvent } from 'react'

const ink = '#23160E'
const rose = '#E8B6B9'
const mist = '#9BBCB7'
const button = 'inline-flex min-h-12 items-center justify-between gap-5 border border-current px-5 py-3 text-left text-sm'
const heading = 'font-display text-[clamp(3rem,7.7vw,7rem)] leading-[.88] tracking-[-.045em]'
const money = (value: number) => `${new Intl.NumberFormat('uk-UA').format(value)} ₴`

const flavors = [
  { name: 'Вишня', word: 'вишня', color: rose, mark: 'cherry', price: 80 },
  { name: 'Шоколад', word: 'шоколад', color: ink, mark: 'hatch', price: 120 },
  { name: 'Фісташка', word: 'фісташка', color: mist, mark: 'seed', price: 170 },
  { name: 'Лаванда', word: 'лаванда', color: mist, mark: 'lattice', price: 100 },
]
const occasions = ['День народження', 'Весілля', 'Просто так', 'Якщо далеко']
const desserts = [
  { name: 'Вишневий півмісяць', ingredients: 'Вишня, ванільний бісквіт, вершки', weight: '1 кг', price: 1260, tags: [0, 2], place: 'md:col-start-1 md:col-span-4 md:row-start-1', angle: -5 },
  { name: 'Тиха лаванда', ingredients: 'Лаванда, лимон, вершковий крем', weight: '1 кг', price: 1320, tags: [1, 3], place: 'md:col-start-5 md:col-span-3 md:row-start-1 md:mt-16', angle: 4 },
  { name: 'Нічний трюфель', ingredients: 'Темний шоколад, какао, вершки', weight: '1 кг', price: 1450, tags: [0, 3], place: 'md:col-start-8 md:col-span-5 md:row-start-1', angle: -3 },
  { name: 'Фісташковий ґудзик', ingredients: 'Фісташка, ваніль, білий шоколад', weight: '0,8 кг', price: 1180, tags: [2], place: 'md:col-start-2 md:col-span-3 md:row-start-2 md:-mt-10', angle: 5 },
  { name: 'Місяць у кремі', ingredients: 'Груша, ваніль, вершковий крем', weight: '1,5 кг', price: 1810, tags: [0, 1], place: 'md:col-start-5 md:col-span-4 md:row-start-2', angle: -4 },
  { name: 'Малинове марево', ingredients: 'Малина, мигдаль, вершки', weight: '1 кг', price: 1390, tags: [1, 3], place: 'md:col-start-9 md:col-span-4 md:row-start-2 md:mt-9', angle: 6 },
  { name: 'Слива під зірками', ingredients: 'Слива, кориця, какао', weight: '0,9 кг', price: 1240, tags: [2, 3], place: 'md:col-start-4 md:col-span-5 md:row-start-3 md:-mt-10', angle: -5 },
]
type OrderItem = { name: string; weight: string; price: number }

function Grain() {
  return <svg className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-35" aria-hidden="true">
    <filter id="paper-grain"><feTurbulence type="fractalNoise" baseFrequency=".84" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 .137  0 0 0 0 .086  0 0 0 0 .055  4 0 0 0 -1.83" /></filter>
    <filter id="paper-fiber"><feTurbulence type="fractalNoise" baseFrequency=".73" numOctaves="3" seed="9" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 .91  0 0 0 0 .714  0 0 0 0 .725  3 0 0 0 -1.76" /></filter>
    <rect width="100%" height="100%" filter="url(#paper-grain)" />
    <rect width="100%" height="100%" opacity=".44" filter="url(#paper-fiber)" />
  </svg>
}

function Star({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true"><path d="M16 0l2.5 12 8.8-7.3L20 13.5 32 16l-12 2.5 7.3 8.8-8.8-7.3L16 32l-2.5-12-8.8 7.3 7.3-8.8L0 16l12-2.5-7.3-8.8 8.8 7.3Z"/></svg>
}

function Grid({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 mx-[max(4vw,16px)] grid grid-cols-12 border-x border-current opacity-20 ${className}`}>
    {[2, 5, 8, 11].map(col => <span key={col} className="row-start-1 border-l border-current" style={{ gridColumnStart: col }} />)}
  </div>
}

function Wordmark({ className = '', title = false }: { className?: string; title?: boolean }) {
  const graphic = <svg aria-hidden={title || undefined} role={title ? undefined : 'img'} aria-label={title ? undefined : 'Daydream'} viewBox="0 0 1320 222" className="block w-full overflow-visible"><text x="5" y="183" textLength="1308" lengthAdjust="spacingAndGlyphs" fill="currentColor" className="font-display text-[220px]">Daydream</text></svg>
  return title ? <h1 className={className}><span className="sr-only">Daydream</span>{graphic}</h1> : <div className={className}>{graphic}</div>






  


  
}

function Cake({ left = 0, right = 3, interactive = false }: { left?: number; right?: number; interactive?: boolean }) {
  const id = useId()
  const [split, setSplit] = useState(false)
  const [hover, setHover] = useState(false)
  const open = interactive && (split || hover)
  const sideL = 'M84 202Q81 171 112 150Q180 115 320 118L320 367Q183 380 101 341Q85 333 84 305Z'
  const sideR = 'M320 118Q454 118 522 151Q557 169 555 201L555 307Q555 329 535 340Q450 378 320 367Z'
  const art = <svg aria-hidden="true" viewBox="0 0 640 431" className="block w-full overflow-visible">
    <defs>
      <clipPath id={`${id}-l`}><path d={sideL}/></clipPath><clipPath id={`${id}-r`}><path d={sideR}/></clipPath>
      <pattern id={`${id}-lattice`} width="30" height="38" patternUnits="userSpaceOnUse"><path d="M-15 0L15 38 45 0M-15 38L15 0 45 38" fill="none" stroke={ink} strokeWidth="1.5"/><circle cx="15" cy="19" r="1.6" fill={ink}/></pattern>
      <pattern id={`${id}-speck`} width="31" height="29" patternUnits="userSpaceOnUse"><path d="M2 3h1m9 5h1m5 13h2m7-11h2M7 20h1m19 6h1M20 2h1M3 27h1" stroke={ink} strokeWidth="1.15" opacity=".65"/></pattern>
    </defs>
    {([left, right]).map((flavor, side) => {
      const isLeft = side === 0
      const color = flavors[flavor].color
      const detail = color === ink ? rose : ink
      const sidePath = isLeft ? sideL : sideR
      return <g key={side} className="transition-transform duration-500 ease-in-out" style={{ transform: open ? `translateX(${isLeft ? '-' : ''}60px)` : undefined }}>
        <path d={isLeft ? 'M70 329Q38 345 65 359Q137 397 320 396V367Z' : 'M570 329Q602 345 575 359Q503 397 320 396V367Z'} fill={mist} stroke={ink} strokeWidth="2"/>
        <path d={isLeft ? 'M54 346Q133 388 320 386' : 'M586 346Q507 388 320 386'} fill="none" stroke={ink} strokeWidth="1.4"/>
        <path d={sidePath} fill={color} stroke={ink} strokeWidth="2"/>
        <g clipPath={`url(#${id}-${isLeft ? 'l' : 'r'})`}>
          <rect x="77" y="117" width="480" height="255" fill={`url(#${id}-speck)`}/>
          {flavors[flavor].mark === 'lattice' && <path d="M78 205Q210 275 320 247Q469 243 560 195V354Q425 395 320 366Q173 389 78 338Z" fill={`url(#${id}-lattice)`}/>}
          {flavors[flavor].mark === 'hatch' && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M77 ${228 + i * 15}Q252 ${285 + i * 15} 320 ${253 + i * 15}Q470 ${250 + i * 15} 561 ${214 + i * 15}`} fill="none" stroke={detail} strokeWidth="1.4"/>)}
          {flavors[flavor].mark === 'seed' && Array.from({ length: 29 }, (_, i) => <ellipse key={i} cx={81 + (i * 31) % 480} cy={238 + (i * 43) % 111} rx="4.5" ry="1.8" fill={detail} transform={`rotate(${i * 49} ${81 + (i * 31) % 480} ${238 + (i * 43) % 111})`}/>)}
          {flavors[flavor].mark === 'cherry' && <g fill="none" stroke={detail} strokeWidth="1.5">
            <path d="M81 232q13 22 24 9 10-13 20 6t24 5q12-13 22 6t25 3q12-12 23 6t25 0q11-15 23 1t26-2q12-15 27 0m0 0q20 10 37-3t25-1q15 14 28-4t24-3q12 13 25-6t24-7q14 11 23-7t25-8q15 10 25-12"/>
            <path d="M81 292Q210 357 320 323Q461 324 560 278M81 301Q210 368 320 333Q461 334 560 288" strokeDasharray="2 4"/>
          </g>}
        </g>
        <path d={isLeft ? 'M84 194C77 152 185 109 320 118V246C189 249 88 230 84 194Z' : 'M320 118C454 117 562 155 555 194C550 227 448 249 320 246Z'} fill={color} stroke={detail} strokeWidth="2"/>
        {isLeft ? <g stroke={detail} fill="none">
          <path d="M92 184C112 137 242 124 320 130M96 204C124 225 224 242 319 236" strokeDasharray="2 4"/>
          <path d="M95 193q13-21 27-3t27 2q16-20 30-1t28 2q17-19 32 1t31-2q17-16 28 1t22 2M98 199q12-15 26-1t27 3q16-15 29-1t28 3q17-15 31 1t31-1q17-13 28 1t22 2" strokeWidth="2"/>
          <path d="M170 159q20-32 40-22m-15 30q4-21 15-30" strokeWidth="2.5"/>
          <circle cx="169" cy="161" r="11" fill={detail}/><circle cx="194" cy="169" r="10" fill={detail}/>
          <path d="M239 179l4-45q3-10 8-1l-2 46z" fill={color} strokeWidth="1.8"/><path d="M246 131q-2-9 6-11"/>
          <path d="M251 121q-12-8 5-27 5 19-5 27Z" fill={detail}/>
        </g> : <g fill="none" stroke={detail}>
          <path d="M329 130Q470 128 536 175Q566 211 439 229Q391 236 329 236" strokeDasharray="2 4"/>
          {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${337 + i * 26} ${133 + i * i * .9}Q${420 + i * 17} 165 ${465 + i * 12} ${228 - i * i * 1.3}M${337 + i * 29} ${229 - i * i * 1.2}Q${421 + i * 15} 189 ${469 + i * 11} ${146 + i * i * 1.2}`} strokeWidth="1.45"/>)}
          <path d="M399 167q15-31 34-28m-13 33q2-18 13-33" strokeWidth="2"/><circle cx="398" cy="170" r="8" fill={detail}/><circle cx="420" cy="174" r="7" fill={detail}/>
        </g>}
        <path d={isLeft ? 'M320 118Q357 156 363 194L363 328Q352 354 320 367Z' : 'M320 118Q283 156 277 194L277 328Q288 354 320 367Z'} fill={isLeft ? rose : mist} stroke={ink} strokeWidth="2" className={`transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}/>
        {open && <g fill="none" stroke={ink} strokeWidth="4">{[0, 1, 2, 3].map(i => <path key={i} d={`M320 ${218 + i * 29}Q${isLeft ? 344 : 296} ${210 + i * 29} ${isLeft ? 363 : 277} ${191 + i * 29}`} strokeDasharray={i % 2 ? '1 3' : undefined}/>)}</g>}
      </g>
    })}
  </svg>
  return interactive ? <button type="button" aria-label="Розділити торт" aria-pressed={split} onClick={() => setSplit(!split)} onPointerEnter={e => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={() => setHover(false)} className="block w-full touch-manipulation">{art}</button> : art
}

function MailSeal() {
  return <svg viewBox="0 0 228 160" className="w-full" aria-hidden="true">
    <g fill="none" stroke={rose} strokeWidth="1.35" opacity=".8">{[0,1,2,3].map(i => <path key={i} d={`M110 ${69 + i * 11}q20-14 41-2t55-5`}/>)}</g>
    <g transform="rotate(12 84 77)">
      <circle cx="84" cy="77" r="58" fill={mist}/><circle cx="84" cy="77" r="55" fill="none" stroke={ink} strokeWidth="4" strokeDasharray="1 4"/>
      <circle cx="84" cy="77" r="46" fill="none" stroke={ink}/><circle cx="84" cy="77" r="38" fill="none" stroke={ink} strokeDasharray="1 3"/>
      <path d="M89 49a28 28 0 1 0 18 43A29 29 0 0 1 89 49Z" fill={ink}/>
      <path d="M105 55l2 8 8 2-8 2-2 8-2-8-8-2 8-2Z" fill={ink}/>
      <circle cx="103" cy="83" r="2" fill={ink}/><circle cx="116" cy="75" r="1.5" fill={ink}/>
    </g>
  </svg>
}

function FlavorIcon({ index }: { index: number }) {
  const f = flavors[index]
  const detail = index === 1 ? rose : ink
  return <svg viewBox="0 0 44 44" className="size-10 shrink-0 md:size-11" aria-hidden="true">
    <circle cx="22" cy="22" r="20" fill={f.color} stroke={ink}/><path d="M22 22 6 14a18 18 0 0 1 25-8Z" fill={index === 1 ? rose : ink} stroke={ink}/>
    {index === 0 ? <g fill={ink}><circle cx="23" cy="29" r="3.5"/><circle cx="31" cy="28" r="3.5"/><path d="M23 29q1-13 10-12l-2 11" fill="none" stroke={ink}/></g> : <path d={index === 3 ? 'm10 26 11 14m-6-22 16 20m-8-24 15 18m-4-20 6 11m-27 9 12-20m-6 27 17-26m-8 26 12-18' : 'm11 27 3-2m3 8 4-3m3-7 3-3m3 12 4-3m-12 8 3-2m6-13 4-3'} stroke={detail} strokeWidth="1.5" strokeLinecap="round" fill="none"/>}
  </svg>
}

function DessertArt({ index }: { index: number }) {
  const id = useId()
  const shape = [
    'M39 134Q29 98 69 91Q84 40 132 37Q183 34 210 89Q257 94 248 132L241 152Q148 179 46 153Z',
    'M65 144 76 78Q99 59 152 63Q207 65 219 84L231 144Q160 168 65 144Z',
    'M30 142 57 115 65 80 147 38 237 73 250 133 221 158 102 168Z',
    'M40 124Q33 96 69 83Q91 59 146 60Q212 57 235 90Q259 107 246 134Q219 154 142 154Q83 154 40 124Z',
    'M58 139Q44 113 72 97Q70 54 133 45Q208 39 222 94Q250 108 233 139Q146 174 58 139Z',
    'M48 147 57 86Q68 64 109 66Q117 42 145 53Q171 42 188 66Q232 64 239 87L250 147Q158 174 48 147Z',
    'M33 138 50 91Q85 74 106 63L193 61 242 94 258 138Q195 165 144 160Q82 164 33 138Z',
  ][index]
  const base = [rose, mist, ink, mist, rose, rose, ink][index]
  const detail = base === ink ? mist : ink
  return <svg viewBox="0 0 290 195" className="block h-full w-full" aria-hidden="true">
    <defs><clipPath id={`${id}-cut`}><path d={shape}/></clipPath><pattern id={`${id}-dot`} width="11" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".65" fill={detail}/><circle cx="8" cy="6" r=".85" fill={detail}/></pattern></defs>
    <ellipse cx="146" cy="151" rx="125" ry="24" fill={mist} stroke={ink} strokeWidth="2"/><path d="M27 151q109 38 238 0" fill="none" stroke={ink} strokeDasharray="2 4"/>
    <path d={shape} fill={base} stroke={ink} strokeWidth="2.5"/>
    <g clipPath={`url(#${id}-cut)`}>
      <rect width="290" height="195" fill={`url(#${id}-dot)`} opacity=".6"/>
      {[0, 1, 2, 3].map(i => <path key={i} d={index % 3 === 0 ? `M25 ${95 + i * 13}q55 14 92 12t68-2 76-11` : `M23 ${88 + i * 15}q34-10 48 6t41 0 41 1 41-2 39 0 35-14`} stroke={detail} strokeWidth={i === 2 ? 4 : 1.4} strokeDasharray={i === 1 ? '2 3' : undefined} fill="none"/>)}
    </g>
    {index % 2 === 0 ? <g fill={ink}><path d="M130 67q-4-29 21-39m5 46q10-24-5-46" fill="none" stroke={ink} strokeWidth="2"/><circle cx="128" cy="68" r="8"/><circle cx="155" cy="75" r="8"/><path d="M150 31q10-17 28-11-10 11-28 11Z"/></g> : <path d="M124 69q20-31 32-36m-17 22q-15 1-17-12 12-2 17 12m3-4q12-18 26-9-6 10-26 9" fill="none" stroke={ink} strokeWidth="2"/>}
  </svg>
}

const torn = 'polygon(1% 4%, 12% 2%, 21% 4%, 33% 1%, 46% 3%, 57% 0, 71% 3%, 88% 1%, 98% 4%, 99% 17%, 97% 29%, 100% 41%, 98% 58%, 100% 72%, 98% 86%, 99% 96%, 86% 98%, 70% 96%, 61% 100%, 49% 97%, 38% 99%, 20% 97%, 11% 100%, 2% 97%, 0 85%, 2% 71%, 0 59%, 2% 42%, 0 27%, 2% 17%)'

function Cutout({ item, index, filtered, add }: { item: typeof desserts[number]; index: number; filtered: boolean; add: (item: OrderItem) => void }) {
  const [flipped, setFlipped] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [raised, setRaised] = useState(false)
  const card = useRef<HTMLElement>(null)
  const gesture = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null)
  function down(e: PointerEvent<HTMLButtonElement>) {
    if (e.button !== 0) return
    gesture.current = { x: e.clientX, y: e.clientY, ox: position.x, oy: position.y, moved: false }
    setRaised(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const g = gesture.current
    const board = card.current?.parentElement
    if (!g || !board || !card.current) return
    const dx = e.clientX - g.x
    const dy = e.clientY - g.y
    if (Math.abs(dx) + Math.abs(dy) < 7 && !g.moved) return
    g.moved = true
    const el = card.current
    const bounds = board.getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    const x0 = rect.left - position.x
    const y0 = rect.top - position.y
    setPosition({
      x: Math.max(bounds.left - x0, Math.min(bounds.right - x0 - rect.width, g.ox + dx)),
      y: Math.max(bounds.top - y0, Math.min(bounds.bottom - y0 - rect.height, g.oy + dy)),
    })
  }
  return <article ref={card} className={`relative min-w-0 self-start ${filtered ? 'md:col-span-4' : item.place} ${raised ? 'z-20' : 'z-10'}`} style={{ transform: `translate(${position.x}px,${position.y}px) rotate(${item.angle}deg)` }}>
    <div className="grid min-h-[205px] transition-transform duration-400 [transform-style:preserve-3d] sm:min-h-[245px]" style={{ transform: flipped ? 'rotateY(180deg)' : undefined }}>
      <button type="button" aria-label={item.name} aria-expanded={flipped} aria-hidden={flipped} tabIndex={flipped ? -1 : 0} onPointerDown={down} onPointerMove={move} onPointerCancel={() => { gesture.current = null; setRaised(false) }} onPointerUp={() => setRaised(false)} onClick={e => { if (!gesture.current?.moved || e.detail === 0) { setFlipped(true); requestAnimationFrame(() => card.current?.querySelector<HTMLButtonElement>('[data-back]')?.focus()) } gesture.current = null }} className={`col-start-1 row-start-1 grid touch-none select-none grid-rows-[1fr_auto] p-3 text-left [backface-visibility:hidden] [outline-offset:4px] active:cursor-grabbing ${flipped ? 'pointer-events-none' : ''}`}>
        <span className={`pointer-events-none absolute inset-0 -z-10 ${index % 3 === 0 ? 'bg-ink' : 'bg-mist'}`} style={{ clipPath: torn }} />
        <span className="pointer-events-none grid min-h-0 place-items-center"><DessertArt index={index}/></span>
        <span className={`flex items-center justify-between gap-2 py-1 ${index % 3 === 0 ? 'text-rose' : 'text-ink'}`}><span>{item.name}</span><span aria-hidden="true">↗</span></span>
      </button>
      <div inert={!flipped} className="relative col-start-1 row-start-1 flex flex-col justify-center gap-2 p-4 text-rose [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-6">
        <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink" style={{ clipPath: torn }}/>
        <button type="button" data-back aria-label="Повернути вирізку" className="absolute top-2 right-2 grid size-11 place-items-center" onClick={() => {setFlipped(false); requestAnimationFrame(() => card.current?.querySelector<HTMLButtonElement>('button')?.focus())}}>↶</button>
        <dl className="pr-6"><dt>Склад</dt><dd className="mb-2">{item.ingredients}</dd><dt className="inline">Вага</dt><dd className="inline"> · {item.weight}</dd><br/><dt className="inline">Ціна</dt><dd className="inline"> · {money(item.price)}</dd></dl>
        <button type="button" className={`${button} self-start bg-rose text-ink`} onClick={() => add(item)}>До замовлення<span aria-hidden="true">↗</span></button>
      </div>
    </div>
  </article>
}

function Stamp({ index, active, onClick }: { index: number; active: boolean; onClick: () => void }) {
  const paths = [
    'M26 86h90v12H26zM34 56q10-12 20 0t20 0 20 0 14 0v27H34zm31-20h11v15H65zm5-4q-11-3 1-21 9 15-1 21Z',
    'M15 71q27-1 46-21-9-16-2-25 15-13 29 8 12-19 28-7 11 11-8 32L89 80 74 65q-20 17-59 6Zm85 9 12-11 16 9-11 13Z',
    'M72 12l7 26 24-16-15 25 28 7-27 8 16 23-25-13-8 27-8-27-25 13 16-23-28-8 28-7-15-25 24 16Z',
    'M20 37h100v55H20zm5-5 45-23 45 23ZM23 42l47 34 47-34-47 22Z',
  ]
  return <button type="button" aria-pressed={active} onClick={onClick} className="group relative min-h-[136px] px-3 pt-3 pb-4 text-center sm:min-h-[173px]">
    <svg aria-hidden="true" viewBox="0 0 180 158" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <rect x="5" y="5" width="170" height="148" fill={index % 2 ? rose : mist} stroke={ink} strokeWidth="9" strokeDasharray=".1 8" strokeLinecap="round"/>
      <rect x="14" y="14" width="152" height="130" fill="none" stroke={ink} strokeWidth="1"/>
    </svg>
    <span className="relative block text-xs">0{index + 1}</span>
    <svg aria-hidden="true" viewBox="0 0 140 105" className="relative mx-auto h-[62px] w-23 sm:h-[89px] sm:w-28"><path fill={ink} fillRule="evenodd" d={paths[index]}/></svg>
    <span className="relative block">{occasions[index]}</span>
    {active && <svg aria-hidden="true" viewBox="0 0 145 110" className="pointer-events-none absolute -top-3 right-[-6%] w-[76%] rotate-[-17deg] text-ink"><g fill="none" stroke="currentColor" strokeWidth="2"><circle cx="48" cy="56" r="39"/><circle cx="48" cy="56" r="34" strokeDasharray="2 2"/><path d="M26 57h44M48 35v44M84 43q15-12 27 0t30 0M87 55q12-12 25 0t29 0M85 68q15-12 27 0t29 0"/></g></svg>}
  </button>
}

function Order({ items, revision, remove, clear }: { items: OrderItem[]; revision: number; remove: (index: number) => void; clear: () => void }) {
  const fields = ['Ім’я', 'Телефон', 'Дата', 'Ваше побажання']
  const [errors, setErrors] = useState<string[]>([])
  const [datePast, setDatePast] = useState(false)
  const [sent, setSent] = useState<number | null>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const blank = fields.filter((_, i) => !String(data.get(`f${i}`) ?? '').trim())
    setDatePast(false)
    if (blank.length) {
      setErrors(blank)
      form.querySelector<HTMLElement>(`[name="f${fields.indexOf(blank[0])}"]`)?.focus()
      return
    }
    if (String(data.get('f2')) < minDate) {
      setDatePast(true)
      setErrors(['Дата'])
      form.querySelector<HTMLElement>('[name="f2"]')?.focus()
      return
    }
    setErrors([])
    form.reset()
    setSent(revision)
    clear()
    requestAnimationFrame(() => status.current?.focus())
  }
  const shown = sent === revision
  return <section id="order" className="relative isolate overflow-hidden border-b border-ink bg-mist px-[max(4vw,16px)] pt-10 pb-13 text-ink sm:pt-14 sm:pb-20">
    <Grid/><div className="relative flex justify-between border-b border-ink pb-4"><h2 className="font-display text-4xl sm:text-5xl">Order Now</h2><span aria-hidden="true"></span></div>
    <div className="relative isolate mx-auto mt-8 max-w-[760px] px-[5%] pt-12 pb-25 sm:mt-12 sm:px-[8%] sm:pb-32">
      <div className="absolute inset-x-0 top-[20%] bottom-0 -z-10 bg-ink"/>
      <div className="absolute inset-x-0 top-0 -z-10 h-[42%] bg-ink [clip-path:polygon(0_100%,50%_0,100%_100%)]"/>
      <div className={`relative mx-auto min-h-[350px] border border-ink bg-rose px-5 pt-6 pb-13 sm:px-9 sm:pt-8 ${shown ? 'pointer-events-none animate-[letter-away_.65s_ease-in-out_forwards]' : ''}`} inert={shown}>
        <form noValidate onSubmit={submit} className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          {fields.map((label, i) => {
            const invalid = errors.includes(label)
            const props = { name: `f${i}`, id: `order-f${i}`, required: true, 'aria-invalid': invalid, 'aria-describedby': invalid ? `error-${i}` : undefined, onChange: () => setErrors(old => old.filter(err => err !== label)), className: 'mt-1 block min-h-11 w-full min-w-0 border-b border-ink bg-transparent px-1 text-ink' }
            return <div key={label} className={i === 3 ? 'sm:col-span-2' : ''}><label htmlFor={`order-f${i}`}>{label}</label>
              {i === 3 ? <textarea {...props} rows={2}/> : <input {...props} type={i === 2 ? 'date' : i === 1 ? 'tel' : 'text'} min={i === 2 ? minDate : undefined} autoComplete={i === 0 ? 'name' : i === 1 ? 'tel' : undefined}/>}
              {invalid && <p id={`error-${i}`} role="alert" className="mt-1 underline">{i === 2 && datePast ? 'Оберіть сьогоднішню або майбутню дату' : 'Заповніть це поле'}</p>}
            </div>
          })}
          {items.length > 0 && <ul className="divide-y divide-ink border-y border-ink sm:col-span-2">{items.map((item, i) => <li key={`${item.name}-${i}`} className="flex items-center justify-between gap-2 py-1"><span>{item.name} · {item.weight} · {money(item.price)}</span><button type="button" className="size-11 shrink-0" aria-label={`Вилучити: ${item.name}`} onClick={() => remove(i)}>×</button></li>)}</ul>}
          <button type="submit" className={`${button} self-start bg-ink text-rose sm:col-span-2 sm:justify-self-start`}>Надіслати листа <span aria-hidden="true">↗</span></button>
          <p className="sm:col-span-2">See you in the half-dream</p>
        </form>
      </div>
      <svg aria-hidden="true" viewBox="0 0 760 170" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-25 w-full sm:h-33"><path d="M0 2 380 109 760 2V170H0Z" fill={mist} stroke={ink} strokeWidth="2"/><path d="M0 169 379 65 760 169" fill="none" stroke={ink} strokeWidth="2"/></svg>
      {shown && <><div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[20%] h-[45%] origin-top animate-[seal-letter_.55s_.62s_both] bg-ink [clip-path:polygon(0_0,100%_0,50%_100%)]"/><div className="absolute inset-x-[7%] bottom-5 z-10 flex flex-col items-center gap-2 bg-mist p-3 text-center sm:bottom-8"><p tabIndex={-1} ref={status} role="status">Листа надіслано, ми зателефонуємо</p><button type="button" className="min-h-11 underline" onClick={() => {setSent(null); requestAnimationFrame(() => document.getElementById('order-f0')?.focus())}}>Написати ще листа</button></div></>}
    </div>
  </section>
}

export default function App() {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(3)
  const [size, setSize] = useState(1)
  const [filter, setFilter] = useState<number | null>(null)
  const [items, setItems] = useState<OrderItem[]>([])
  const [revision, setRevision] = useState(0)
  const price = (1050 + flavors[left].price + flavors[right].price) * size
  const cakeName = `Сон: ${flavors[left].word} і ${flavors[right].word}`
  function add(item: OrderItem) {
    setItems(old => [...old, item])
    setRevision(old => old + 1)
    window.location.hash = 'order'
    requestAnimationFrame(() => {const field = document.getElementById('order-f0'); field?.focus({ preventScroll: true }); document.getElementById('order')?.scrollIntoView()})
  }

  return <>
    <Grain/>
    <header id="top" className="relative border-b border-rose bg-ink px-[max(4vw,16px)] text-rose">
      <nav aria-label="Навігація" className="grid grid-cols-12 border-x border-rose/40">
        <a href="#top" className="col-span-5 col-start-1 row-start-1 flex min-h-14 items-center gap-2 border-r border-rose/40 px-3 font-display text-[27px] leading-none sm:col-span-3 sm:px-4 lg:col-span-4"><Star className="size-4"/><span>Daydream</span></a>
        {([['Торти', 'cakes'], ['Конструктор', 'builder'], ['Про нас', 'about']]).map(([label, link]) => <a key={link} href={`#${link}`} className="row-start-2 col-span-4 grid min-h-12 place-items-center border-t border-r border-rose/40 px-1 text-center hover:bg-rose hover:text-ink sm:row-start-1 sm:col-span-2 sm:border-t-0">{label}</a>)}
        <a href="#order" className="col-span-7 col-start-6 row-start-1 grid min-h-14 place-items-center px-2 text-center hover:bg-rose hover:text-ink sm:col-span-3 sm:col-start-10 lg:col-span-2 lg:col-start-11">Замовити зараз ({items.length})</a>
      </nav>
    </header>
    <main>
      <section aria-label="Daydream" className="relative isolate overflow-hidden border-b border-rose bg-ink px-[max(4vw,16px)] text-rose">
        <Grid/>
        <div className="relative flex min-h-[min(650px,calc(100svh-105px))] flex-col justify-between gap-3 pt-4 sm:min-h-[max(660px,calc(100svh-132px))] sm:pt-5">
          <div aria-hidden="true" className="relative z-10 flex items-center justify-between px-3 sm:px-5"><span className="flex items-center gap-2 text-xs"><span></span><span className="block w-8 border-t border-current"/></span><Star className="size-5"/></div>
          <div className="relative isolate flex flex-1 flex-col items-center justify-center sm:justify-start">
            <Wordmark title className="z-0 mt-5 w-full sm:mt-5"/>
            <div className="pointer-events-none absolute top-[14%] right-[-1%] z-10 w-[26%] max-w-57 sm:top-[36%] sm:right-[3%]"><MailSeal/></div>
            <div className="z-20 -mt-[2.5%] w-[min(112%,700px)] sm:absolute sm:top-[15%] sm:mt-0 lg:top-[14%]"><Cake interactive/></div>
            <Star className="pointer-events-none absolute bottom-[18%] left-[9%] z-10 size-7 sm:bottom-[26%] sm:left-[14%] sm:size-11"/>
            <span aria-hidden="true" className="absolute right-[17%] bottom-[11%] text-xl sm:bottom-[15%]">+</span>
          </div>
          <div className="relative z-20 grid grid-cols-12 items-stretch border-t border-rose/60">
            <p className="col-span-12 flex min-h-13 items-center px-3 py-2 leading-relaxed sm:col-span-6 sm:min-h-18 sm:px-5 lg:col-span-4">Торти зі снів. Печемо на замовлення</p>
            <span aria-hidden="true" className="hidden items-center border-l border-rose/50 px-5 sm:col-span-2 sm:flex lg:col-span-5">↓</span>
            <a href="#builder" className={`${button} col-span-12 border-0 bg-rose text-ink hover:bg-mist sm:col-span-4 lg:col-span-3`}>Зібрати свій торт <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section id="builder" className="relative isolate border-b border-ink bg-mist px-[max(4vw,16px)] pt-8 pb-10 text-ink sm:pt-11 sm:pb-15">
        <Grid/>
        <div className="relative flex justify-between gap-4 border-b border-ink px-3 pb-6 sm:px-5 sm:pb-8"><h2 className={heading}>Two Halves of One Dream</h2><span className="shrink-0 self-start text-xs" aria-hidden="true"></span></div>
        <div className="relative grid grid-cols-2 sm:grid-cols-12 sm:items-stretch">
          {[[left, setLeft], [right, setRight]].map(([value, update], side) => <div key={side} role="group" aria-label={side ? 'Права половина' : 'Ліва половина'} className={`row-start-2 flex flex-col justify-center pt-4 sm:row-start-1 sm:col-span-3 lg:col-span-2 ${side ? 'col-start-2 border-l border-ink/45 sm:col-start-10 lg:col-start-11' : 'col-start-1 border-r border-ink/45 sm:col-start-1'}`}>
            <div className="px-3 pb-4 text-xs sm:px-5" aria-hidden="true">{side ? '02 →' : '← 01'}</div>
            {flavors.map((f, index) => <button type="button" key={f.name} aria-pressed={value === index} onClick={() => typeof update === 'function' && update(index)} className={`flex min-h-14 items-center gap-2 border-t border-ink px-2 text-left sm:min-h-17 sm:px-3 xl:gap-3 xl:px-5 ${value === index ? 'bg-ink text-mist' : 'hover:bg-rose'}`}><FlavorIcon index={index}/><span>{f.name}</span></button>)}
          </div>)}
          <div className="relative col-span-2 col-start-1 row-start-1 grid min-w-0 place-items-center border-b border-ink/45 sm:col-span-6 sm:col-start-4 sm:border-b-0 lg:col-span-8 lg:col-start-3"><Star className="absolute top-7 left-[12%] size-6"/><Star className="absolute right-[10%] bottom-[15%] size-4"/><div className="w-full max-w-[600px] px-3 sm:px-0"><Cake left={left} right={right}/></div></div>
        </div>
        <div className="relative grid items-center gap-4 border-t border-ink pt-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-3">
          <h3 className="px-2 text-[clamp(2rem,3.8vw,4rem)] leading-none sm:col-span-2 lg:col-span-5" aria-live="polite">{cakeName}</h3>
          <div role="group" aria-label="Вага" className="flex justify-self-start border border-ink lg:col-span-3">{[1, 2, 3].map(kg => <button key={kg} aria-pressed={kg === size} type="button" onClick={() => setSize(kg)} className={`min-h-11 px-2 whitespace-nowrap not-first:border-l not-first:border-ink lg:px-3 ${kg === size ? 'bg-ink text-mist' : 'hover:bg-rose'}`}>{kg} кг</button>)}</div>
          <output className="px-2 text-base whitespace-nowrap lg:col-span-1">{money(price)}</output>
          <button type="button" className={`${button} bg-ink text-mist hover:bg-rose hover:text-ink sm:col-span-2 lg:col-span-3`} onClick={() => add({name: cakeName, weight: `${size} кг`, price})}>Замовити цей торт <span aria-hidden="true">↗</span></button>
        </div>
      </section>

      <section id="cakes" className="relative isolate border-b border-ink bg-rose px-[max(4vw,16px)] pt-9 text-ink sm:pt-12">
        <Grid/>
        <div className="relative flex items-start justify-between gap-3 border-b border-ink px-3 pb-6 sm:px-5 sm:pb-8"><h2 className={heading}>What We Dreamed Up</h2><span aria-hidden="true" className="shrink-0 text-xs"></span></div>
        <div className="relative grid grid-cols-1 gap-5 px-2 py-8 sm:grid-cols-2 sm:gap-6 sm:px-5 md:grid-cols-12 md:gap-3 md:px-8 md:py-12" aria-live="polite">
          {desserts.map((item, i) => (filter === null || item.tags.includes(filter)) && <Cutout key={`${filter}-${item.name}`} item={item} index={i} filtered={filter !== null} add={add}/>)}
        </div>
        <div className="relative grid grid-cols-2 gap-2 border-t border-ink bg-ink px-3 py-5 sm:grid-cols-4 sm:gap-5 sm:p-7" role="group" aria-label="Приводи">
          {occasions.map((value, index) => <Stamp key={value} index={index} active={filter === index} onClick={() => setFilter(filter === index ? null : index)}/>)}
        </div>
      </section>

      <section id="about" className="relative isolate z-10 border-b border-rose bg-ink px-[max(4vw,16px)] pt-9 pb-19 text-rose sm:pt-13 sm:pb-24">
        <Grid/><div className="relative flex justify-between border-b border-current px-3 pb-4 sm:px-5"><h2 className="font-display text-4xl sm:text-5xl">About Us</h2><span aria-hidden="true" className="text-xs"></span></div>
        <div className="relative grid items-center gap-11 px-4 pt-10 sm:grid-cols-12 sm:gap-6 sm:px-7 sm:pt-14">
          <div className="relative max-w-[500px] rotate-[-5deg] border border-ink bg-rose p-3 pb-8 sm:col-span-6 sm:p-5 sm:pb-12">
            <div className="grid aspect-[1.35] place-items-center overflow-hidden border border-ink bg-mist"><DessertArt index={4}/></div>
            <Star className="absolute bottom-2 left-3 size-4 text-ink"/>
          </div>
          <p className="text-[clamp(2rem,4.5vw,4.4rem)] leading-[1.02] font-display tracking-[-.025em] sm:col-span-5 sm:col-start-8">Small-batch bakes, every flavor dreamed up by us</p>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-[12%] -bottom-8 z-10 flex w-[34%] max-w-67 items-end sm:right-[14%] sm:-bottom-13">
          <div className="w-1/2 rotate-[-12deg] border border-ink bg-mist p-1.5 pb-4 sm:p-2 sm:pb-6"><div className="bg-ink"><DessertArt index={2}/></div></div><div className="-ml-3 w-1/2 rotate-[9deg] border border-ink bg-rose p-1.5 pb-4 sm:p-2 sm:pb-6"><div className="bg-mist"><DessertArt index={0}/></div></div>
        </div>
      </section>

      <Order items={items} revision={revision} remove={index => setItems(old => old.filter((_, i) => i !== index))} clear={() => setItems([])}/>
    </main>
    <footer className="relative isolate overflow-hidden bg-rose px-[max(4vw,16px)] text-ink">
      <Grid/>
      <div className="relative grid grid-cols-3 border-b border-ink"><span className="border-r border-ink px-3 py-4 sm:px-5">Адреса</span><span className="border-r border-ink px-3 py-4 sm:px-5">Графік роботи</span><span lang="en" className="px-3 py-4 sm:px-5">Instagram</span></div>
      <Wordmark className="relative mt-6 -mb-[5%] w-full"/>
    </footer>
  </>
}
