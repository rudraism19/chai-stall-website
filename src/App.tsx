import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChaiShader, UnicornBackdrop, RiveChai } from './components/VisualLayers'
import { ArrowDown, ArrowRight, Clock3, Coffee, Instagram, MapPin, Menu as MenuIcon, Phone, X, Flame, Heart, Star } from 'lucide-react'
import { menu, bites } from './data/menu'

const photo = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const teaPhoto = photo('photo-1571934811356-5cc061b6821f', 1500)
const snackPhoto = photo('photo-1601050690597-df0568f70950', 900)

function App() {
  const mainRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: mainRef, offset: ['start start', 'end end'] })
  const teaX = useTransform(scrollYProgress, [0, 0.28, 0.55, 0.82, 1], [0, -72, 38, -48, 0])
  const teaY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 95, -35, 85, 0])
  const teaRotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-9, 7, -5, 11, 0])
  const teaScale = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [1, 1.12, 0.94, 1.04])
  const { scrollYProgress } = useScroll()
  const glassY = useTransform(scrollYProgress, [0, 1], [-34, 54])
  const glassX = useTransform(scrollYProgress, [0, 0.5, 1], [0, -28, 12])
  const glassRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 7, -4])
  const glassScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.08, 0.96])
  useEffect(() => {
    const lenis = new Lenis({ anchors: true, lerp: 0.085, smoothWheel: true })
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('chai')
  const whatsappNumber = '919876543210' // Replace with the stall's WhatsApp number, digits only.
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi! I would like to know more about your chai and menu.')}`
  const nav = [{ label: 'The menu', href: '#menu' }, { label: 'Our story', href: '#story' }, { label: 'Gallery', href: '#gallery' }, { label: 'Find us', href: '#visit' }]
  const closeNav = () => setMobileOpen(false)

  return <div className="site-shell">
    <div className="top-strip"><span>☼ &nbsp; BREWED FRESH. SERVED WITH LOVE.</span><span className="top-right">YOUR EVERYDAY CHAI BREAK <span>✳</span></span></div>
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Chai Adda home">
        <span className="brand-mark"><Coffee size={22} strokeWidth={1.8}/></span>
        <span><strong>chai adda<span className="brand-dot">.</span></strong><small>THE NEIGHBOURHOOD TAPRI</small></span>
      </a>
      <nav className="desktop-nav">{nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Let's have chai <ArrowRight size={16}/></a>
      <button className="mobile-toggle" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <MenuIcon/>}</button>
      {mobileOpen && <nav className="mobile-nav">{nav.map(item => <a key={item.href} href={item.href} onClick={closeNav}>{item.label}</a>)}<a href={whatsappUrl}>Let's have chai ↗</a></nav>}
    </header>

    <motion.div className="global-chai-parallax" style={{ y: glassY, x: glassX, rotate: glassRotate, scale: glassScale }} aria-hidden="true">
      <img src="/images/chai-glass.webp" alt="" />
      <span className="global-chai-steam steam-a"/><span className="global-chai-steam steam-b"/><span className="global-chai-steam steam-c"/>
    </motion.div>
    <main ref={mainRef}>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> NOT JUST TEA. IT'S A FEELING.</div>
          <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: 'easeOut' }}>Thodi chai.<br/><em>Bahut saari</em><br/>baatein<span className="orange-dot">.</span></motion.h1>
          <p className="hero-description">Some days need a little pause. Some conversations need one more cup. Pull up a stool — your chai is waiting.</p>
          <div className="hero-actions"><a href="#menu" className="button button-dark">Explore the menu <ArrowRight size={17}/></a><a className="text-link" href="#story">Our little story <ArrowDown size={15}/></a></div>
          <div className="hero-note"><span className="scribble">“Ek cup ho jaaye?”</span><span className="note-rule"/> <span>ALWAYS A GOOD IDEA</span></div>
        </div>
        <div className="hero-art"><ChaiShader /><UnicornBackdrop />
          
          <div className="hero-photo-frame"><img src={teaPhoto} alt="Freshly poured Indian chai in a glass" /><div className="photo-stamp"><span>100%</span><small>MOOD<br/>FRESH</small></div></div>
          <div className="round-stamp"><span>GOOD CHAI</span><strong>GOOD<br/>VIBES</strong><span>ALL DAY LONG ✳</span></div>
          <div className="floating-note"><span>☕</span><div><strong>Made with pyaar</strong><small>and a pinch of adrak</small></div></div>
        </div>
        <div className="hero-bottom"><span>EST. WITH LOVE · EVERY SINGLE DAY</span><a href="#menu">SCROLL TO GET A SIP <ArrowDown size={14}/></a><span>01 — 04</span></div>
      </section>

      <section className="hindi-manifesto" aria-label="Chai is an emotion">
        <div className="manifesto-top"><span>०१ / चाय का फलसफ़ा</span><span>MADE OF MOMENTS · NOT JUST MILK & TEA</span></div>
        <div className="manifesto-word" aria-hidden="true">सुकून</div>
        <div className="manifesto-bottom"><h2>चाय नहीं,<br/><em>एक एहसास है।</em></h2><p>किसी की सुबह, किसी की शाम।<br/>किसी की कहानी, किसी के नाम।</p><span className="manifesto-seal">गरम प्याली<br/>नरम बातें ✳</span></div>
        <RiveChai />
      </section>

      <div className="ticker" aria-label="Chai, conversations and good times"><div className="ticker-track">{Array.from({length: 4}).map((_,i)=><span key={i}>CHAI PE CHARCHA <b>✳</b> GARMA GARAM <b>✳</b> GOOD MOOD ONLY <b>✳</b> EK AUR CUP? <b>✳</b></span>)}</div></div>

      <section className="menu-section section-wrap" id="menu">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line"/> THE GOOD STUFF</div><h2>Fresh from the <em>kettle.</em></h2></div>
          <p>Simple ingredients. Proper brewing. A whole lot of comfort in every cup.</p>
        </div>
        <div className="menu-layout">
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            <button className={active === 'chai' ? 'selected' : ''} onClick={() => setActive('chai')} role="tab" aria-selected={active === 'chai'}>01 <span>Chai & more</span></button>
            <button className={active === 'bites' ? 'selected' : ''} onClick={() => setActive('bites')} role="tab" aria-selected={active === 'bites'}>02 <span>Quick bites</span></button>
            <div className="menu-tabs-note"><span className="scribble">Dil se bana hai.</span><span>FRESHLY PREPARED<br/>WHEN YOU ORDER</span></div>
          </div>
          <div className="menu-paper">
            <div className="paper-top"><span>CHAI ADDA / MENU</span><span>GOODNESS, BY THE CUP</span></div>
            {(active === 'chai' ? menu : bites).map((item,i)=><div className="menu-item" key={item.name}><div className="menu-number">0{i+1}</div><div className="menu-item-copy"><div className="menu-item-title">{item.name} {item.tag && <span>{item.tag}</span>}</div><p>{item.detail}</p></div><div className="menu-dots"/><strong className="menu-price">{item.price}</strong></div>)}
            <div className="paper-bottom"><span>✳ MADE FRESH, SERVED HOT</span><span>ASK US FOR TODAY'S SPECIAL</span></div>
          </div>
        </div>
        <div className="menu-footnote"><span>* Menu & prices are sample placeholders. Please confirm before publishing.</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Ask about today's menu <ArrowRight size={15}/></a></div>
      </section>

      <section className="story-section" id="story">
        <div className="story-inner section-wrap">
          <div className="story-image"><img src={snackPhoto} alt="Fresh Indian street snack served with chai"/><div className="image-caption">A LITTLE BREAK, A BIG SMILE.</div></div>
          <div className="story-copy"><div className="eyebrow light"><span className="eyebrow-line"/> OUR KIND OF PLACE</div><h2>हर घूँट में<br/><em>थोड़ा सा सुकून।</em></h2><p>We're the kind of place where the kettle is always on, strangers become regulars, and “bas five minutes” somehow turns into an hour.</p><p>No fancy rules. No big fuss. Just honest chai, familiar faces and conversations that make the day a little better.</p><a className="button button-cream" href="#visit">Come say hello <ArrowRight size={17}/></a><span className="story-scribble">baitho na, chai peete hain!</span></div>
        </div>
      </section>

      <section className="values-section section-wrap">
        <div className="values-intro"><div className="eyebrow"><span className="eyebrow-line"/> THE TAPRI PROMISE</div><h2>छोटी-छोटी<br/><em>खुशियाँ।</em></h2></div>
        <div className="value-card"><span className="value-icon"><Flame/></span><h3>Always fresh</h3><p>Every cup brewed fresh, never a compromise on the good stuff.</p></div>
        <div className="value-card"><span className="value-icon"><Heart/></span><h3>Made with pyaar</h3><p>A little extra care goes into every pour, every single time.</p></div>
        <div className="value-card"><span className="value-icon"><Star/></span><h3>Full of adda</h3><p>Come for the chai, stay for the stories. There's room for everyone.</p></div>
      </section>

      <section className="gallery-section section-wrap" id="gallery">
        <div className="section-heading gallery-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> LITTLE MOMENTS, BIG FEELINGS</div><h2>किस्से भी <em>चाय जैसे।</em></h2></div><span className="scribble">Catch you at the tapri ↗</span></div>
        <div className="gallery-grid">
          <figure className="gallery-large"><img src={photo('photo-1576092768241-dec231879fc3')} alt="A cup of steaming tea"/><figcaption>01 / THE PERFECT POUR</figcaption></figure>
          <figure><img src={photo('photo-1544787219-7f47	ccd690ad'.replace(/\s/g,''))} alt="Warm cup of tea"/><figcaption>02 / SLOW DOWN</figcaption></figure>
          <figure><img src={photo('photo-1556679343-c7306c1976bc')} alt="Tea leaves and a fresh brew"/><figcaption>03 / BREWED WITH LOVE</figcaption></figure>
        </div>
      </section>

      <section className="visit-section" id="visit">
        <div className="visit-inner section-wrap">
          <div className="visit-copy"><div className="eyebrow light"><span className="eyebrow-line"/> YOUR STOOL IS WAITING</div><h2>चाय ठंडी हो रही है।<br/><em>आ जाओ!</em></h2><p>Find your corner, grab your favourite cup, and let's make an ordinary day feel a little special.</p><div className="visit-details"><div><MapPin/><span><small>FIND OUR TAPRI</small><strong>ADD YOUR STALL ADDRESS</strong></span></div><div><Clock3/><span><small>WHEN THE KETTLE'S ON</small><strong>ADD OPENING HOURS</strong></span></div><div><Phone/><span><small>JUST A CALL AWAY</small><strong>ADD PHONE NUMBER</strong></span></div></div><div className="visit-actions"><a className="button button-cream" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp us <ArrowRight size={16}/></a><a className="visit-link" href="https://maps.google.com/?q=chai+stall+near+me" target="_blank" rel="noreferrer">Get directions ↗</a></div></div>
          <div className="visit-graphic"><div className="cup-illustration"><span>☕</span><i/><i/><i/></div><div className="visit-circle">GOOD CHAI<br/><strong>GOOD DAYS</strong><br/>✳ SINCE ALWAYS ✳</div><span className="visit-hand">ek cup aur?</span></div>
        </div>
      </section>
    </main>

    <motion.img
      className="global-chai-glass"
      src="/images/chai-glass.webp"
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ x: teaX, y: teaY, rotate: teaRotate, scale: teaScale }}
    />

    <footer className="footer"><div className="footer-main section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Coffee size={22}/></span><span><strong>chai adda<span className="brand-dot">.</span></strong><small>THE NEIGHBOURHOOD TAPRI</small></span></a><p>Good chai. Better conversations.<br/>See you at the tapri.</p><div className="footer-social"><a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a><a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone/></a></div></div><div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} CHAI ADDA. MADE WITH ☕ & PYAAR.</span><a href="#home">BACK TO TOP ↑</a><span>DESIGNED FOR GOOD TIMES.</span></div></footer>
  </div>
}
export default App