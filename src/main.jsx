import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, CarFront, Clock3, CookingPot, MapPin, Phone, Star, WashingMachine, Wifi, Wind, Accessibility, Menu, X } from 'lucide-react'
import './styles.css'

const attractions = [
  { distance: '0.2 mi', name: 'Moriarty Historical Society & Museum', type: 'Local history' },
  { distance: '0.2 mi', name: 'Moriarty City Park', type: 'Parks & outdoors' },
  { distance: '0.3 mi', name: 'Crossley Park', type: 'Parks & outdoors' },
  { distance: '1.4 mi', name: 'Lewis Antique Auto & Toy Museum', type: 'Classic cars' },
  { distance: '1.5 mi', name: 'U.S. Southwest Soaring Museum', type: 'Aviation history' },
  { distance: '1.6 mi', name: 'Sierra Blanca Brewing Company', type: 'Local brewery' },
]

const reviews = [
  { quote: 'The rooms are clean and I felt very safe.', label: 'Clean & comfortable', date: 'September 2025' },
  { quote: 'If you need or want anything just ask and they take care of ya.', label: 'A warm welcome', date: 'September 2025' },
  { quote: 'CLEAN FRIENDLY AND A SAFE PLACE TO STAY!!', label: 'A good night’s rest', date: 'May 2025' },
  { quote: 'It also has a washer and dryer.', label: 'Made for the long haul', date: 'April 2023' },
]

function RouteMark() {
  return <span className="route-mark" aria-label="Historic Route 66"><span>HISTORIC</span><b>66</b></span>
}

function MotelScene() {
  return <div className="scene-wrap" aria-label="Illustration of a classic roadside motel beneath a New Mexico sunset" role="img">
    <svg className="motel-scene" viewBox="0 0 900 570" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="450" y1="0" x2="450" y2="570" gradientUnits="userSpaceOnUse"><stop stopColor="#D7A47D"/><stop offset=".59" stopColor="#E9B98B"/><stop offset="1" stopColor="#EDD1A7"/></linearGradient>
        <linearGradient id="ground" x1="450" y1="350" x2="450" y2="570" gradientUnits="userSpaceOnUse"><stop stopColor="#BD8A5D"/><stop offset="1" stopColor="#946B4D"/></linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h900v570H0z"/>
      <circle cx="688" cy="157" r="49" fill="#F3D5A2" opacity=".9"/>
      <path d="M0 344 91 308l52 14 75-59 78 52 75-39 70 53 82-73 68 45 74-24 74 51 64-16 77 34v224H0V344Z" fill="#BC8967"/>
      <path d="m0 384 80-25 49 10 96-42 60 30 85-26 63 27 85-40 82 32 86-22 94 39 61-12 59 23v192H0V384Z" fill="#A77A59" opacity=".72"/>
      <path fill="url(#ground)" d="M0 410h900v160H0z"/>
      <path d="M0 455c154-29 274-18 440-1 155 16 284-9 460-31v147H0V455Z" fill="#C69B6E"/>
      <path d="M0 510c211-34 416-9 587 7 103 10 218-14 313-31v84H0v-60Z" fill="#AE805D"/>
      <path d="M38 444h69l-13 10H46l-8-10Zm15-8h40v8H53v-8Zm-7 18h60l8 31H55l-9-31Zm21-39 5-19 5 19h-10Zm-17 10 5-19 6 19H50Zm32 0 5-19 5 19H82Z" fill="#64513F"/>
      <path d="M116 368h670v153H116V368Z" fill="#EEE3CE"/>
      <path d="M106 368 450 279l356 89H106Z" fill="#725648"/>
      <path d="M106 368h700v14H106z" fill="#5B463B"/>
      <path d="M134 392h644v10H134z" fill="#C5A887"/>
      <path d="M142 409h638v112H142V409Z" fill="#D9C9AD"/>
      <path d="M146 415h631v9H146z" fill="#AF8D6C"/>
      <path d="M145 428h633v93H145z" fill="#E9DDC8"/>
      <path d="M179 441h89v80h-89z" fill="#5D5147"/><path d="M187 448h72v58h-72z" fill="#B3A287"/><path d="M195 455h57v45h-57z" fill="#35464A"/><path d="M222 455v45m-27-22h57" stroke="#D6C7AC" strokeWidth="3"/>
      <path d="M294 441h88v80h-88z" fill="#5D5147"/><path d="M302 448h72v58h-72z" fill="#A99170"/><path d="M310 455h56v45h-56z" fill="#4A5958"/><path d="M338 455v45m-28-22h56" stroke="#D4C4A6" strokeWidth="3"/>
      <path d="M407 427h83v94h-83z" fill="#634E40"/><path d="M414 435h69v86h-69z" fill="#9A795A"/><path d="M424 453h49v68h-49z" fill="#C9B99C"/><circle cx="466" cy="490" r="2.5" fill="#5F4D3F"/>
      <path d="M515 441h88v80h-88z" fill="#5D5147"/><path d="M523 448h72v58h-72z" fill="#A99170"/><path d="M531 455h56v45h-56z" fill="#465552"/><path d="M559 455v45m-28-22h56" stroke="#D4C4A6" strokeWidth="3"/>
      <path d="M629 441h89v80h-89z" fill="#5D5147"/><path d="M637 448h73v58h-73z" fill="#B3A287"/><path d="M645 455h57v45h-57z" fill="#35464A"/><path d="M673 455v45m-28-22h57" stroke="#D6C7AC" strokeWidth="3"/>
      <path d="M123 389h652" stroke="#F6EBDC" strokeWidth="5"/>
      <rect x="367" y="306" width="166" height="57" rx="2" fill="#F2E8D5" stroke="#654F41" strokeWidth="4"/>
      <path d="M385 345v-19h12c13 0 18 7 18 16 0 11-7 18-19 18h-11v-15Zm9 7h3c6 0 9-4 9-10 0-5-3-9-9-9h-3v19Zm30-7v-19h25v7h-16v5h14v7h-14v6h17v7h-26v-13Zm48-20h9v32h-9v-32Zm21 20v-19h9v25h16v7h-25v-13Z" fill="#8A604B"/>
      <path d="M349 363h202" stroke="#735444" strokeWidth="4"/>
      <path d="M421 314v-27h59v27" stroke="#735444" strokeWidth="5"/>
      <path d="M164 521h551" stroke="#765C47" strokeWidth="5"/>
      <path d="m714 465 17-39 16 39h-33Zm3 0 3 56m19-56-3 56m-11-34h13" stroke="#6B523F" strokeWidth="4"/>
      <path d="M755 481h50l-6 13h-38l-6-13Zm9-7 4-15 5 15h-9Zm17 0 4-15 5 15h-9Zm-23 24h50v5h-50" fill="#65513F"/>
      <path d="M0 539c124-26 197-24 288-18m364 24c83-9 151-26 248-20" stroke="#D9B98B" strokeWidth="3" strokeDasharray="23 19"/>
    </svg>
    <div className="scene-caption"><span>708 U.S. Route 66</span><span>Moriarty, New Mexico</span></div>
  </div>
}

function useScrollEffects() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target) }
    }), { threshold: 0.16, rootMargin: '0px 0px -30px 0px' })
    document.querySelectorAll('.reveal').forEach(node => reveal.observe(node))
    const onScroll = () => setProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll()
    return () => { reveal.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])
  return progress
}

function App() {
  const progress = useScrollEffects()
  const [activeReview, setActiveReview] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('stay')

  useEffect(() => {
    const sections = ['stay', 'rooms', 'around', 'reviews', 'visit'].map(id => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id) }), { rootMargin: '-35% 0px -55% 0px' })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)
  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Lariat Motel home"><span className="wordmark-icon">L</span><span>Lariat <em>Motel</em></span></a>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {[['stay', 'The stay'], ['rooms', 'Rooms'], ['around', 'Around here'], ['reviews', 'Guest notes']].map(([id, label]) => <a key={id} href={`#${id}`} onClick={closeMenu} className={activeSection === id ? 'active' : ''}>{label}</a>)}
        <a href="tel:+15058863855" className="nav-call">Call to book <ArrowUpRight size={15} /></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="top">
      <section className="hero" id="stay">
        <div className="hero-copy">
          <div className="eyebrow"><RouteMark /><span>Historic Route 66 · Moriarty, NM</span></div>
          <h1>A good place<br />to <span>land.</span></h1>
          <p className="hero-intro">A clean, easygoing stop on the Mother Road. Pull in, settle down, and make yourself at home.</p>
          <div className="hero-actions"><a className="button button-dark" href="tel:+15058863855"><Phone size={16} /> Call to check availability</a><a className="text-link" href="#rooms">Take a look <ArrowDown size={15} /></a></div>
          <div className="hero-rating"><span className="stars" aria-label="4.1 out of 5 stars"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></span><strong>4.1</strong><span>from 58 Google reviews</span></div>
        </div>
        <div className="hero-visual"><MotelScene /><div className="scene-note"><span>Independent since day one</span><span className="note-line" /></div></div>
        <div className="hero-foot"><span>35 miles east of Albuquerque</span><span>Clean rooms · Kind people · No fuss</span></div>
      </section>

      <section className="intro-section section-pad">
        <div className="section-kicker reveal"><span>01 / A simpler kind of stay</span><span className="kicker-line" /></div>
        <div className="intro-grid">
          <h2 className="reveal">The road can<br />wait <span>a little.</span></h2>
          <div className="intro-body reveal"><p>Lariat is a family-run motor lodge right on Route 66. The rooms are straightforward and well kept; the welcome is personal. Everything you need for a quiet night, or a few more.</p><a href="#visit" className="under-link">Find your way here <ArrowRight size={16} /></a></div>
        </div>
        <div className="proof-row reveal"><div><strong>4.1<span>/5</span></strong><small>Guest rating</small></div><div><strong>58</strong><small>Google reviews</small></div><div><strong>24<span>h</span></strong><small>Front desk help</small></div><div><strong>66</strong><small>Right outside</small></div></div>
      </section>

      <section className="rooms-section section-pad" id="rooms">
        <div className="section-kicker reveal"><span>02 / Room to settle in</span><span className="kicker-line" /></div>
        <div className="rooms-head"><div><h2 className="reveal">Made for the<br /><span>miles ahead.</span></h2></div><p className="reveal">Stay the night or stay a while. Select rooms have the essentials to make longer trips feel a bit more like home.</p></div>
        <div className="room-feature reveal">
          <div className="room-illustration" aria-hidden="true"><div className="room-window"><div /></div><div className="room-bed"><span /><span /></div><div className="room-lamp" /><div className="room-counter"><span /><span /><span /></div><div className="room-caption">A place to recharge</div></div>
          <div className="room-details"><div className="detail-top"><span>THE PRACTICAL DETAILS</span><span>01 — 04</span></div><h3>Everything<br />in its place.</h3><p>Cool off, catch a show, or make a simple meal. The useful things are already here.</p>
            <div className="amenity-grid"><div><Wind /><span>Air conditioning</span></div><div><Wifi /><span>Free Wi-Fi</span></div><div><CookingPot /><span>Kitchenettes in select rooms</span></div><div><CarFront /><span>Parking outside your door</span></div><div><WashingMachine /><span>Guest laundry on site</span></div><div><Accessibility /><span>Accessible features</span></div></div>
            <div className="room-foot"><span>Weekly rates available</span><a href="tel:+15058863855" className="circle-link" aria-label="Call Lariat Motel"><ArrowUpRight /></a></div>
          </div>
        </div>
        <p className="dining-note reveal"><span className="dot" /> No restaurant on site. Route 66 diners and everyday eats are close by.</p>
      </section>

      <section className="around-section section-pad" id="around">
        <div className="section-kicker reveal"><span>03 / Get to know Moriarty</span><span className="kicker-line" /></div>
        <div className="around-head"><h2 className="reveal">A little<br /><span>off the map.</span></h2><p className="reveal">A small town with a long Route 66 story. Stretch your legs nearby, or take a short drive to see more.</p></div>
        <div className="around-content">
          <div className="map-card reveal">
            <iframe
              title="Lariat Motel on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3268.0767869988117!2d-106.0526228!3d35.004782899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8718cf50a18cf139%3A0x99b435794725e4f6!2sLariat%20Motel!5e0!3m2!1sen!2sin!4v1798633760161!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="attraction-list reveal">{attractions.map((item, index) => <div className="attraction" key={item.name}><span className="attraction-number">0{index + 1}</span><div><h3>{item.name}</h3><span>{item.type}</span></div><span className="distance">{item.distance}</span></div>)}<div className="map-actions"><a href="https://www.google.com/maps/search/?api=1&query=Lariat+Motel+708+US+Route+66+Moriarty+NM" target="_blank" rel="noreferrer" className="under-link map-link">Open map directions <ArrowUpRight size={16} /></a><a href="https://www.google.com/maps/place/Lariat+Motel/@35.0052935,-106.0526392,1901a,75y,143.31h,90t/data=!3m7!1e1!3m5!1s5omJi_Gz5pdMUHrxSM9Gkw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3D5omJi_Gz5pdMUHrxSM9Gkw%26yaw%3D143.31!7i16384!8i8192!4m12!3m11!1s0x8718cf50a18cf139:0x99b435794725e4f6!5m2!4m1!1i2!8m2!3d35.0047829!4d-106.0526228!10e5!14m1!1BCgIgARICCAI!16s%2Fg%2F11hdb327jv?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer" className="under-link map-link">360° view <ArrowUpRight size={16} /></a></div></div>
        </div>
      </section>

      <section className="review-section section-pad" id="reviews">
        <div className="section-kicker reveal"><span>04 / In their own words</span><span className="kicker-line" /></div>
        <div className="review-layout">
          <div className="review-score reveal"><span className="score-number">4.1</span><div className="score-stars">★★★★★</div><span className="score-label">58 Google reviews</span><span className="score-divider"/><p>Clean, quiet, and the kind of care that makes a difference after a long day on the road.</p></div>
          <div className="quote-panel reveal"><div className="quote-mark">“</div><blockquote key={activeReview}>{reviews[activeReview].quote}</blockquote><div className="quote-meta"><span>{reviews[activeReview].label}</span><span>{reviews[activeReview].date}</span></div><div className="quote-controls"><div className="quote-dots">{reviews.map((review, i) => <button key={review.label} className={activeReview === i ? 'selected' : ''} onClick={() => setActiveReview(i)} aria-label={`Show review ${i + 1}`} />)}</div><span>{String(activeReview + 1).padStart(2, '0')} <i>/</i> {String(reviews.length).padStart(2, '0')}</span></div></div>
        </div>
      </section>

      <section className="visit-section section-pad" id="visit">
        <div className="visit-skyline" aria-hidden="true"><span /><span /><span /><span /><span /><span /></div>
        <div className="section-kicker reveal"><span>05 / We’ll leave the light on</span><span className="kicker-line" /></div>
        <div className="visit-main"><div><h2 className="reveal">Your next stop<br />is <span>right here.</span></h2><p className="reveal">Find us on Historic Route 66 in central Moriarty, just off I-40.</p></div><a href="tel:+15058863855" className="call-card reveal"><span className="call-icon"><Phone /></span><span className="call-caption">For availability & weekly rates</span><strong>(505) 886-3855</strong><span className="call-bottom">Give us a call <ArrowUpRight size={15} /></span></a></div>
        <div className="visit-address reveal"><MapPin size={17} /><span>708 U.S. Route 66, Moriarty, NM 87035</span><a href="https://www.google.com/maps/search/?api=1&query=708+US+Route+66+Moriarty+NM+87035" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></div>
      </section>
    </main>

    <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-icon">L</span><span>Lariat <em>Motel</em></span></a><div className="footer-route"><RouteMark /><span>Somewhere along the<br />Mother Road since always.</span></div><div className="footer-bottom"><span>708 U.S. Route 66 · Moriarty, NM</span><span>© Lariat Motel</span><a href="tel:+15058863855">(505) 886-3855</a><span><Clock3 size={14} /> Front desk available 24 hours</span></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
