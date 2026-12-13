import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import { Howl } from 'howler'
import { ArrowDown, ArrowUpRight, AudioLines, Cake, Camera, ChevronDown, Heart, LockKeyhole, Mail, Music2, Pause, Play, RotateCcw, Sparkles, Star, Volume2, VolumeX, X } from 'lucide-react'
import { birthdayData as data } from './data/birthdayData'
import Starfield from './components/Starfield'
import GiftBox from './components/GiftBox'
import Countdown from './components/Countdown'
import { burst } from './components/ConfettiBurst'

const fade = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [.2,.7,.2,1] } } }
const constellationPoints = [
  { x: 500, y: 405 },
  { x: 310, y: 330 },
  { x: 195, y: 220 },
  { x: 285, y: 110 },
  { x: 500, y: 185 },
  { x: 715, y: 110 },
  { x: 805, y: 220 },
  { x: 690, y: 330 }
]

function SectionTitle({ eyebrow, title, text }) {
  return <motion.div className="section-title" variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }}>
    <span className="eyebrow"><span/> {eyebrow} <span/></span><h2>{title}</h2>{text && <p>{text}</p>}
  </motion.div>
}

function App() {
  const [entered, setEntered] = useState(false)
  const [started, setStarted] = useState(false)
  const [giftOpened, setGiftOpened] = useState(false)
  const [activeLetter, setActiveLetter] = useState(null)
  const [activeMemory, setActiveMemory] = useState(null)
  const [activeWish, setActiveWish] = useState(null)
  const [wishDraft, setWishDraft] = useState('')
  const [personalWish, setPersonalWish] = useState('')
  const [openedLetters, setOpenedLetters] = useState([])
  const [candleOut, setCandleOut] = useState(false)
  const [connectedStars, setConnectedStars] = useState([])
  const [musicOn, setMusicOn] = useState(false)
  const [showFinal, setShowFinal] = useState(false)
  const audioRef = useRef(null)
  const [secret, setSecret] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [jarIndex, setJarIndex] = useState(-1)
  const [secretInput, setSecretInput] = useState('')
  const birthDateLabel = new Date(`${data.birthday}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  const constellationComplete = connectedStars.length === data.memories.length
  const constellationPath = connectedStars.map((index, pointIndex) => {
    const point = constellationPoints[index]
    return `${pointIndex === 0 ? 'M' : 'L'}${point.x},${point.y}`
  }).join(' ') + (constellationComplete ? ' Z' : '')

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: .85 })
    let raf
    const tick = (time) => { lenis.raf(time); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); lenis.destroy() }
  }, [])

  useEffect(() => {
    const onMove = (e) => document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const toggleMusic = () => {
    if (!audioRef.current) {
      // A gentle synthesized ambient bed, started only after the visitor opts in.
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext
        const ctx = new Ctx()
        const master = ctx.createGain(); master.gain.value = .035; master.connect(ctx.destination)
        const notes = [220, 261.63, 329.63, 392]
        const nodes = notes.map((freq, i) => { const osc = ctx.createOscillator(); const gain = ctx.createGain(); osc.type = 'sine'; osc.frequency.value = freq; gain.gain.value = i === 0 ? .28 : .12; osc.connect(gain); gain.connect(master); osc.start(); return osc })
        audioRef.current = { ctx, nodes, master }
      } catch { return }
    }
    const next = !musicOn
    setMusicOn(next)
    if (audioRef.current) {
      audioRef.current.ctx.resume()
      audioRef.current.master.gain.setTargetAtTime(next ? .035 : 0, audioRef.current.ctx.currentTime, .25)
    }
  }

  const begin = () => { setStarted(true); window.setTimeout(() => document.getElementById('gift')?.scrollIntoView({ behavior: 'smooth' }), 150) }
  const enterUniverse = () => setEntered(true)
  const openGift = () => { setGiftOpened(true); burst(); window.setTimeout(() => document.getElementById('birthday-reveal')?.scrollIntoView({ behavior: 'smooth' }), 500) }
  const replay = () => { setGiftOpened(false); setStarted(false); setCandleOut(false); setShowFinal(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const openLetter = (i) => { setActiveLetter(i); setOpenedLetters((old) => old.includes(i) ? old : [...old, i]) }
  const blowCandles = () => { if (!candleOut) { setCandleOut(true); burst() } }
  const connectStar = (index, memory) => {
    if (constellationComplete) {
      setActiveMemory(memory)
      return
    }
    if (index !== connectedStars.length) return
    const next = [...connectedStars, index]
    setConnectedStars(next)
    if (next.length === data.memories.length) burst()
  }

  return <div className="app-shell">
    <div className="cursor-glow" aria-hidden="true" />
    <Starfield />
    <AnimatePresence>{!entered && <motion.section className="entry-screen" role="dialog" aria-modal="true" aria-labelledby="entry-title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7 }}>
      <motion.div className="entry-card" initial={{ opacity: 0, y: 25, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
        <div className="entry-orbit entry-orbit-one"/><div className="entry-orbit entry-orbit-two"/>
        <span className="entry-heart">♡</span>
        <span className="eyebrow"><span/> SEALED WITH LOVE <span/></span>
        <p className="entry-kicker">A little birthday surprise</p>
        <h1 id="entry-title">A letter from<br/><em>your universe.</em></h1>
        <p className="entry-copy">For the day the world became more beautiful — and for my Home Minister, the Madam who makes my world feel like home.</p>
        <p className="entry-date"><Sparkles size={14}/> Born {birthDateLabel}</p>
        <button className="primary-button entry-button" onClick={enterUniverse}>Open your little universe <Heart size={16}/></button>
        <span className="entry-footnote">A birthday wish, written only for you Medam♡</span>
      </motion.div>
    </motion.section>}</AnimatePresence>
    <header className="topbar" inert={!entered ? '' : undefined}><a className="brand" href="#top"><span className="brand-mark">♡</span><span>little universe<small>MADE JUST FOR YOU</small></span></a><nav><a href="#memories">Memories</a><a href="#letters">Letters</a><a href="#wishes">Wishes</a></nav><button className="sound-button" onClick={toggleMusic} aria-label="Toggle ambient music">{musicOn ? <Volume2 size={16}/> : <VolumeX size={16}/>}<span>{musicOn ? 'Sound on' : 'Sound off'}</span></button></header>

    <main id="top" inert={!entered ? '' : undefined}>
      <section className="hero section-wrap">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-heart">♡</div>
        <motion.div className="hero-content" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .16, delayChildren: .2 } } }}>
          <motion.span className="eyebrow" variants={fade}><span/> A LITTLE SOMETHING FOR YOU <span/></motion.span>
          <motion.h1 variants={fade}>A universe<br/><em>made for you.</em></motion.h1>
          <motion.p variants={fade}>{data.welcomeLine} Take a breath, make yourself comfortable, and let the little surprises begin.</motion.p>
          <motion.div variants={fade} className="hero-actions"><button className="primary-button" onClick={begin}>Enter your little world <ArrowUpRight size={17}/></button><span className="tiny-note"><Sparkles size={14}/> made with a little extra love</span></motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .86, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.2, delay: .45 }}>
          <div className="moon-halo"/><div className="hero-orb"><span>♡</span></div><div className="orbit-label label-a">YOU ARE A RARE KIND OF MAGIC</div><div className="orbit-label label-b">ONE IN A MILLION</div><div className="floating-star star-a">✦</div><div className="floating-star star-b">✧</div><div className="floating-star star-c">✦</div>
        </motion.div>
        <button className="scroll-cue" onClick={begin}><span>SCROLL TO DISCOVER</span><ChevronDown size={16}/></button>
      </section>

      <section id="gift" className="gift-section section-wrap">
        <SectionTitle eyebrow="CHAPTER 01 · A LITTLE MYSTERY" title="Something is waiting for you" text="Every lovely surprise deserves a beautiful beginning. This one has your name written all over it." />
        <div className="gift-stage"><div className="stage-ring ring-a"/><div className="stage-ring ring-b"/><div className="stage-spark spark-1">✧</div><div className="stage-spark spark-2">✦</div><GiftBox onOpen={openGift}/></div>
        <p className="tap-hint">{giftOpened ? 'Your surprise is on its way ♡' : 'TAP THE GIFT TO OPEN YOUR SURPRISE'} <span>✧</span></p>
        <AnimatePresence>{giftOpened && <motion.div className="gift-open-note" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}><Sparkles size={16}/> A little magic, just for you.</motion.div>}</AnimatePresence>
      </section>

      <section id="birthday-reveal" className="birthday-reveal section-wrap">
        <div className="reveal-glow"/><span className="eyebrow"><span/> TODAY, THE STARS CELEBRATE YOU <span/></span>
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <p className="script-line">A day as lovely as you</p><h2>Happy Birthday<span className="pink-dot">.</span></h2><div className="name-line">{data.nickname} <span>♡</span></div>
          <p className="reveal-copy">{data.birthdayLine}</p>
          <p className="birth-date">Born on {birthDateLabel} <span>♡</span></p>
        </motion.div>
        <Countdown date={data.birthday}/>
        <div className="reveal-bottom"><span>WISHING YOU ALL THE BEAUTIFUL THINGS</span><Heart size={14} fill="currentColor"/></div>
      </section>

      <section id="memories" className="memories-section section-wrap">
        <SectionTitle eyebrow="CHAPTER 02 · THE LITTLE THINGS" title="A little memory lane" text="Some moments are small in the moment, but they stay with us in the loveliest ways." />
        <div className="memory-grid">{data.memories.map((memory, i) => <motion.button className={`memory-card memory-${i+1}`} key={memory.title} onClick={() => setActiveMemory(memory)} initial={{ opacity: 0, y: 35, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 2 : -2 }} viewport={{ once: true }} transition={{ delay: i * .12 }} whileHover={{ y: -10, rotate: 0 }}><div className="memory-image"><img src={memory.image} alt={memory.title} loading="lazy"/><span className="image-number">0{i+1}</span></div><div className="memory-meta"><span>{memory.date}</span><h3>{memory.title}</h3><p>{memory.description}</p><span className="view-memory">VIEW MEMORY <ArrowUpRight size={13}/></span></div></motion.button>)}</div>
        <p className="memory-footnote"><Camera size={14}/> Eight little moments, saved just for you. <span>♡</span></p>
      </section>

      <section className="photo-booth-section section-wrap">
        <SectionTitle eyebrow="A LITTLE PHOTO BOOTH" title="A snapshot from our little world" text="A tiny polaroid moment. Tap the camera and let a memory find its way to you." />
        <div className="photo-booth">
          <div className="polaroid-frame"><img src={data.memories[photoIndex % data.memories.length].image} alt={data.memories[photoIndex % data.memories.length].title} loading="lazy"/><span>{data.memories[photoIndex % data.memories.length].title}</span></div>
          <button className="primary-button" onClick={() => { setPhotoIndex((v) => (v + 1) % data.memories.length); burst() }}><Camera size={16}/> Take another snapshot</button>
        </div>
      </section>

      <section id="letters" className="letters-section section-wrap">
        <SectionTitle eyebrow="CHAPTER 03 · WORDS FROM THE HEART" title="A few letters, just for you" text="For the days when you need a little reminder of how wonderful you are." />
        <div className="letters-grid">{data.letters.map((letter, i) => <motion.button className={`letter-card ${openedLetters.includes(i) ? 'letter-opened' : ''}`} key={letter.title} onClick={() => openLetter(i)} whileHover={{ y: -7, rotate: i % 2 ? 1 : -1 }}><div className="envelope-art"><div className="envelope-back"/><div className="envelope-flap"/><div className="envelope-heart">♡</div><span className="seal">{openedLetters.includes(i) ? '✓' : '✦'}</span></div><span className="letter-subtitle">{letter.subtitle}</span><h3>{letter.title}</h3><span className="open-letter">{openedLetters.includes(i) ? 'READ AGAIN' : 'OPEN LETTER'} <ArrowUpRight size={13}/></span></motion.button>)}</div>
      </section>

      <section id="wishes" className="wishes-section section-wrap">
        <SectionTitle eyebrow="CHAPTER 04 · A SKY FULL OF WISHES" title="Pick a little star" text="There are wishes scattered across this tiny sky. Choose one and see what the universe has to say." />
        <div className="wish-universe"><div className="wish-orbit wish-orbit-1"/><div className="wish-orbit wish-orbit-2"/><div className="wish-center">♡<small>FOR YOU</small></div>{data.wishes.map((wish, i) => { const positions = [{left:'17%',top:'18%'},{left:'72%',top:'12%'},{left:'83%',top:'48%'},{left:'68%',top:'78%'},{left:'28%',top:'76%'},{left:'9%',top:'52%'},{left:'48%',top:'7%'}]; return <button className={`wish-star wish-star-${i}`} style={positions[i]} key={i} onClick={() => setActiveWish({ wish, i })} aria-label={`Reveal wish ${i+1}`}><span>✦</span><small>0{i+1}</small></button> })}{personalWish && <motion.button className="wish-star wish-star-personal" style={{left:'52%',top:'88%'}} onClick={() => setActiveWish({ wish: personalWish, i: data.wishes.length })} aria-label="Reveal your birthday wish" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}><span>✦</span><small>0{data.wishes.length + 1}</small></motion.button>}</div>
        <p className="wish-hint"><Sparkles size={14}/> Each little star holds a wish for you</p>
        <form className="wish-form" onSubmit={(event) => { event.preventDefault(); const wish = wishDraft.trim(); if (wish) { setPersonalWish(wish); setWishDraft(''); burst() } }}>
          <input value={wishDraft} onChange={(event) => setWishDraft(event.target.value)} maxLength={120} placeholder="Write one wish for your year ahead..." aria-label="Your birthday wish" required/>
          <button className="primary-button" type="submit">Send it to the stars <Sparkles size={15}/></button>
        </form>
        <AnimatePresence>{personalWish && <motion.p className="wish-confirmation" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><Sparkles size={14}/> Your wish is glowing in the sky. Tap your new star to read it again. ♡</motion.p>}</AnimatePresence>
      </section>

      <section className="reasons-section section-wrap">
        <SectionTitle eyebrow="A LITTLE EXTRA LOVE" title="Five little things I adore" text="A few reminders, because one birthday message could never be enough." />
        <div className="reasons-list">{data.reasons.map((reason, i) => <motion.div className="reason-row" key={reason} initial={{ opacity: 0, x: i % 2 ? 25 : -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><span>0{i+1}</span><p>{reason}</p><Heart size={15}/></motion.div>)}</div>
      </section>

      <section className="happiness-jar-section section-wrap">
        <SectionTitle eyebrow="CHAPTER 05 · A JAR FULL OF JOY" title="A little jar of happiness" text="Whenever you need a smile, take one tiny reminder from this jar." />
        <div className="happiness-jar-wrap"><div className="happiness-jar"><div className="jar-lid"/><div className="jar-glass"><span>✦</span><span>♡</span><span>✧</span><span>✦</span><span>♡</span></div></div><button className="primary-button" onClick={() => setJarIndex((v) => (v + 1) % data.reasons.length)}>Pick a happy thought <Sparkles size={15}/></button>{jarIndex >= 0 && <motion.p className="jar-message" key={jarIndex} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{data.reasons[jarIndex]} ♡</motion.p>}</div>
      </section>

      <section className="time-capsule-section section-wrap">
        <div className="capsule-card"><div className="capsule-orb">⌛</div><div><span className="eyebrow">A NOTE FROM THIS MOMENT</span><h2>A little time capsule</h2><p>Some feelings are too lovely to leave in the present. Keep this little note for a day when you want to remember how celebrated you are.</p><button className="text-button" onClick={() => setSecret(true)}>Unlock the time capsule <LockKeyhole size={15}/></button></div></div>
      </section>

      <section className="constellation-section section-wrap">
        <SectionTitle eyebrow="A SKY MADE FROM YOUR MEMORIES" title="Connect the stars of your story" text="Tap each photo-star in order. When all eight memories meet, a little birthday secret will appear." />
        <div className={`constellation-stage ${constellationComplete ? 'constellation-complete' : ''}`}>
          <svg className="constellation-lines" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            {connectedStars.length > 0 && <motion.path key={connectedStars.length} d={constellationPath} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .8, ease: 'easeInOut' }}/>}
          </svg>
          <span className="constellation-shooting-star" aria-hidden="true"/>
          {data.memories.map((memory, index) => {
            const point = constellationPoints[index]
            const connected = connectedStars.includes(index)
            const nextStar = index === connectedStars.length && !constellationComplete
            return <motion.button className={`constellation-star ${connected ? 'star-connected' : ''} ${nextStar ? 'star-next' : ''}`} key={memory.title} style={{ left: `${point.x / 10}%`, top: `${point.y / 5}%`, '--star-delay': `${index * .32}s` }} onClick={() => connectStar(index, memory)} disabled={!constellationComplete && !nextStar} aria-label={constellationComplete ? `View memory: ${memory.title}` : `Connect star 0${index + 1}: ${memory.title}`} initial={{ opacity: 0, scale: .5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .07, type: 'spring', stiffness: 150 }} whileHover={!constellationComplete && !nextStar ? undefined : { scale: 1.12 }}>
              <img src={memory.image} alt="" loading="lazy"/><span>0{index + 1}</span>
            </motion.button>
          })}
        </div>
        <p className="constellation-progress" aria-live="polite">{constellationComplete ? 'Your constellation is complete. Tap any star to revisit its memory. ♡' : `${connectedStars.length} of ${data.memories.length} stars connected · the next one is waiting for you`}</p>
        <AnimatePresence>{constellationComplete && <motion.div className="constellation-reveal" initial={{ opacity: 0, y: 18, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .7 }}><span className="eyebrow"><span/> THE DAY MY UNIVERSE CHANGED <span/></span><p>On {birthDateLabel}, the world welcomed you. I like to think the universe saved a little extra magic just for me.</p><span className="constellation-signature">Happy birthday, my Home Minister. ♡</span></motion.div>}</AnimatePresence>
      </section>

      <section id="finale" className="finale-section section-wrap">
        <div className="finale-stars">✦　✧　✦　✧　✦</div><SectionTitle eyebrow="THE LAST LITTLE SURPRISE" title="Make a wish, birthday star" text="Take a moment. Close your eyes. Think of something beautiful." />
        <div className={`cake-scene ${candleOut ? 'candles-out' : ''}`}><div className="cake-glow"/><div className="flame flame-one"/><div className="flame flame-two"/><div className="flame flame-three"/><div className="candle candle-one"/><div className="candle candle-two"/><div className="candle candle-three"/><div className="cake-top"/><div className="cake-middle"/><div className="cake-bottom"/><div className="cake-plate"/><span className="cake-flower flower-a">✿</span><span className="cake-flower flower-b">✿</span></div>
        <p className="cake-instruction">{candleOut ? 'Your wish is on its way to the universe. ✨' : 'TAP THE BUTTON TO BLOW OUT YOUR CANDLES'}</p>
        <button className="primary-button wish-button" onClick={blowCandles}>{candleOut ? 'Wish made ♡' : 'Make a wish & blow the candles'} <Sparkles size={16}/></button>
        <AnimatePresence>{candleOut && <motion.div className="final-letter" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}><span className="eyebrow"><span/> A LETTER, FROM MY HEART <span/></span><h3>For you, always.</h3><p>{data.finalLetter}</p><div className="signature">With all my love, <span>♡</span></div><button className="text-button" onClick={() => setShowFinal(true)}>One last little thing <ArrowUpRight size={15}/></button></motion.div>}</AnimatePresence>
      </section>

      <footer className="footer"><div className="footer-heart">♡</div><p>Made with love, just for you.</p><span>IN THIS UNIVERSE AND EVERY OTHER ONE.</span><button onClick={replay}><RotateCcw size={13}/> REPLAY YOUR SURPRISE</button></footer>
    </main>

    <AnimatePresence>{activeLetter !== null && <Modal onClose={() => setActiveLetter(null)}><div className="modal-icon"><Mail size={24}/></div><span className="eyebrow">A LITTLE LETTER FOR YOU</span><h2>{data.letters[activeLetter].title}</h2><p>{data.letters[activeLetter].message}</p><div className="modal-sign">Always cheering for you ♡</div></Modal>}</AnimatePresence>
    <AnimatePresence>{activeMemory && <Modal onClose={() => setActiveMemory(null)}><img className="modal-memory-image" src={activeMemory.image} alt={activeMemory.title}/><span className="eyebrow">A MEMORY TO KEEP</span><h2>{activeMemory.title}</h2><p>{activeMemory.description}</p><div className="modal-sign">Some moments stay. ♡</div></Modal>}</AnimatePresence>
    <AnimatePresence>{activeWish && <Modal onClose={() => setActiveWish(null)}><div className="modal-icon star-modal">✦</div><span className="eyebrow">A WISH FROM YOUR UNIVERSE · 0{activeWish.i+1}</span><h2>A little wish for you</h2><p>{activeWish.wish}</p><div className="modal-sign">May it find its way to you. ♡</div></Modal>}</AnimatePresence>
    <AnimatePresence>{secret && <Modal onClose={() => setSecret(false)}><div className="modal-icon"><LockKeyhole size={23}/></div><span className="eyebrow">A LITTLE TIME CAPSULE</span><h2>Keep this moment</h2><p>Type a word that feels like a happy memory. Any word will unlock this note.</p><input className="secret-input" value={secretInput} onChange={e => setSecretInput(e.target.value)} placeholder="A word from your heart..."/><button className="primary-button modal-button" onClick={() => { if (secretInput.trim()) { setSecret(false); setActiveWish({ wish: `Remember this: on this day, someone wanted you to feel truly special. Keep this little moment close. Your word was “${secretInput.trim()}”. ♡`, i: 0 }) } }}>Unlock my note <Heart size={15}/></button></Modal>}</AnimatePresence>
    <AnimatePresence>{showFinal && <Modal onClose={() => setShowFinal(false)}><div className="modal-icon">∞</div><span className="eyebrow">ONE LAST THING</span><h2>In every universe...</h2><p>If I had to choose a thousand times, I would still wish the happiest birthday for you. Thank you for being you.</p><div className="modal-sign">The universe is lucky to have you. ♡</div></Modal>}</AnimatePresence>
    <button className="floating-music" inert={!entered ? '' : undefined} onClick={toggleMusic} aria-label="Toggle ambient music">{musicOn ? <Pause size={17}/> : <Music2 size={17}/>}</button>
  </div>
}

function Modal({ children, onClose }) {
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><motion.div className="modal-card" initial={{ opacity: 0, y: 25, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15, scale: .97 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close"><X size={18}/></button>{children}</motion.div></motion.div>
}

export default App
