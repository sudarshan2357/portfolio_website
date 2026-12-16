import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Demo from './components/Demo.jsx'
import Repos from './components/Repos.jsx'
import Contact from './components/Contact.jsx'
import { CONTACT as C, PROJECTS, SKILLS, CREDENTIALS } from './data.js'

const NAV = [['Proof', '#proof'], ['Work', '#work'], ['Skills', '#skills'], ['Code', '#code'], ['Background', '#background'], ['Contact', '#contact']]

function Word({ text, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <span className="word" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span className="mask" key={i}>
          <motion.span
            className="glyph"
            initial={reduce ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: delay + i * 0.045, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="site-header">
      <a className="mark" href="#top" aria-label="Sudarshan Singh, back to top">SS</a>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
        <ul>
          {NAV.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <a className="header-cta" href="#contact">Hire me</a>
      <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="name">
      <h1 id="name">
        <span className="sr-only">Sudarshan Singh</span>
        <Word text="SUDARSHAN" />
        <Word text="SINGH" delay={0.35} />
      </h1>
      <div className="hero-bottom">
      <div className="hero-copy">
        <p className="hero-line">I build backends that settle things exactly once.</p>
        <p className="hero-sub">Java and Spring Boot, a 2026 Computer Science graduate, looking for Software Engineer, Java Developer and Backend roles.</p>
        <div className="hero-actions">
          <a className="btn btn-orange" href={`mailto:${C.workEmail}`}>Email me</a>
          <a className="btn btn-light" href={C.whatsapp}>WhatsApp</a>
          <a className="btn btn-ghost-light" href="/Sudarshan_Singh_Resume.pdf" download>Download resume</a>
        </div>
      </div>
      <motion.div
            className="badge"
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -5 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="badge-hole" aria-hidden="true" />
            <div className="badge-photo"><img src="/sudarshan.jpg" width="720" height="857" alt="Sudarshan Singh in a white shirt and grey tie" /></div>
            <p className="badge-name">Sudarshan Singh</p>
            <p className="badge-role">Java backend developer, Delhi</p>
          </motion.div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="proof" id="proof" aria-labelledby="proof-h">
      <div className="wrap">
        <h2 id="proof-h">One payment. Three copies. One debit.</h2>
        <p className="lede">This is the problem behind HopSettle. An offline phone hands an encrypted payment to nearby phones, and several of them reach the internet and upload it. The server has to move the money once. Try it, then try breaking it.</p>
        <Demo />
      </div>
    </section>
  )
}

function Work() {
  const reduce = useReducedMotion()
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <h2 id="work-h">Work</h2>
      </div>
      <div className="cards">
        {PROJECTS.map((p, i) => (
          <article key={p.id} className={`card tone-${p.tone}`} style={{ '--i': i }}>
            <div className="card-main">
              <p className="card-kicker">{p.kicker}</p>
              <h3>{p.title}</h3>
              {p.body.map((t) => (<p key={t}>{t}</p>))}
              <p className="stack">{p.stack}</p>
              <p className="card-links">
                {p.links.map(([label, href]) => (<a key={href} href={href}>{label}</a>))}
              </p>
            </div>
            <div className="card-side">
              <dl className="facts">
                {p.facts.map(([n, label]) => (
                  <div key={label}><dt>{n}</dt><dd>{label}</dd></div>
                ))}
              </dl>
              <ul>{p.points.map((t) => (<li key={t}>{t}</li>))}</ul>
              {p.media && (
                reduce
                  ? <img className="cert" src="/orchestrate-certificate.jpg" width="720" height="490" alt="HackerRank Orchestrate certificate for Sudarshan Singh, final rank 1933" />
                  : <video className="cert" src="/orchestrate-certificate.mp4" poster="/orchestrate-certificate.jpg" width="720" height="490" autoPlay muted loop playsInline aria-label="HackerRank Orchestrate certificate for Sudarshan Singh, final rank 1933" />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-h">
      <div className="wrap">
        <h2 id="skills-h">Skills</h2>
        <dl className="skill-list">
          {SKILLS.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </div>
    </section>
  )
}

function Code() {
  return (
    <section className="code" id="code" aria-labelledby="code-h">
      <div className="wrap">
        <h2 id="code-h">More on GitHub</h2>
        <Repos />
      </div>
    </section>
  )
}

function Background() {
  return (
    <section className="background" id="background" aria-labelledby="bg-h">
      <div className="wrap">
        <h2 id="bg-h">Background</h2>
        <ul className="creds">
          {CREDENTIALS.map(([t, d]) => (<li key={t}><strong>{t}</strong><span>{d}</span></li>))}
        </ul>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h">Hiring for a backend role? Let’s talk.</h2>
        <Contact />
        <p className="foot">Sudarshan Singh, Delhi, India · 2026</p>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#proof">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Work />
        <Skills />
        <Code />
        <Background />
        <ContactSection />
      </main>
    </>
  )
}
