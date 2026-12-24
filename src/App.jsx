import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, ArrowDownRight, Mail, MapPin, Phone, Instagram, Youtube, Linkedin, Menu, X, Clapperboard, Lightbulb, Eye, Target, Copy } from 'lucide-react'
import { site } from './data/site'
import Projects from './components/Projects'
import Admin from './components/Admin'
import VideoPlayer from './components/VideoPlayer'
import { thumbFor } from './lib'

const links = [['Home', '#home'], ['Showreel', '#showreel'], ['Work', '#work'], ['About', '#about'], ['Contact', '#contact']]
const rise = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } }

function Nav() {
  const [o, setO] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Main">
        <a href="#home" className="font-hand text-2xl">Kunal<span className="text-neon">.</span></a>
        <ul className="hidden gap-8 md:flex">{links.map(([l, h]) => <li key={h}><a href={h} className="text-sm text-white/75 transition hover:text-neon">{l}</a></li>)}</ul>
        <button className="grid h-11 w-11 place-items-center rounded-full bg-violet md:hidden" onClick={() => setO(!o)} aria-label="Menu" aria-expanded={o}>{o ? <X /> : <Menu />}</button>
      </nav>
      {o && <ul className="border-t border-white/5 bg-ink px-5 pb-4 md:hidden">{links.map(([l, h]) => <li key={h}><a onClick={() => setO(false)} href={h} className="block py-3 text-lg">{l}</a></li>)}</ul>}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pt-32 pb-24">
      <div aria-hidden className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet/50 blur-3xl" />
      <div aria-hidden className="absolute -right-20 top-40 h-72 w-72 rounded-full bg-neon/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.p {...rise} className="font-hand text-2xl text-white/80">Hey, I'm</motion.p>
          <motion.h1 {...rise} transition={{ delay: .1 }} className="font-hand text-6xl leading-none sm:text-7xl md:text-8xl">KUNAL <span className="scribble">PATIL</span></motion.h1>
          <motion.p {...rise} transition={{ delay: .2 }} className="mt-5 font-semibold tracking-wide text-neon">VIDEO EDITOR | CREATIVE STORYTELLER</motion.p>
          <motion.h2 {...rise} transition={{ delay: .3 }} className="mt-6 max-w-xl text-2xl font-bold leading-snug md:text-3xl">I turn raw footage into content people love to watch.</motion.h2>
          <motion.p {...rise} transition={{ delay: .4 }} className="mt-4 max-w-lg text-white/70">I edit engaging videos for creators and brands through storytelling, cinematic visuals and creative editing.</motion.p>
          <motion.div {...rise} transition={{ delay: .5 }} className="mt-8 flex flex-wrap gap-4">
            <a href="#showreel" className="btn btn-neon"><Play size={18} fill="currentColor" /> Watch showreel</a>
            <a href="#work" className="btn btn-line">View my work <ArrowDownRight size={18} /></a>
          </motion.div>
        </div>
        <Timeline />
      </div>
    </section>
  )
}

// Decorative editing-timeline illustration
function Timeline() {
  const tracks = [['bg-violet', [[0, 30], [34, 22], [60, 38]]], ['bg-neon', [[6, 20], [30, 40], [74, 24]]], ['bg-sky-400', [[0, 46], [50, 48]]]]
  return (
    <motion.div initial={{ opacity: 0, scale: .92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: -2 }} transition={{ delay: .3, duration: .7 }}
      className="relative rounded-3xl border border-white/10 bg-panel/90 p-5 shadow-[0_0_60px_#7c3aed55]" aria-hidden>
      <div className="mb-4 grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-violet via-navy to-ink"><div className="grid h-16 w-16 place-items-center rounded-full bg-neon text-ink"><Play fill="currentColor" /></div></div>
      <div className="relative space-y-2">
        {tracks.map(([c, clips], i) => <div key={i} className="relative h-7 rounded-md bg-white/5">{clips.map(([l, w], j) => <span key={j} className={`absolute top-0 h-full rounded-md ${c} opacity-90`} style={{ left: `${l}%`, width: `${w}%` }} />)}</div>)}
        <motion.span className="absolute -top-2 bottom-[-8px] w-0.5 bg-white" animate={{ left: ['5%', '95%'] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}><span className="absolute -top-1 -left-1.5 h-3 w-3 rounded-sm bg-white" /></motion.span>
      </div>
      <span className="absolute -right-4 -top-5 rotate-6 rounded-2xl bg-violet px-4 py-2 font-hand text-sm">Make every second count!</span>
    </motion.div>
  )
}

function Showreel() {
  const [play, setPlay] = useState(false); const t = thumbFor({ thumbnail: site.showreel.thumbnail, videoUrl: site.showreel.url })
  return (
    <section id="showreel" className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-panel/70 p-6 md:grid-cols-[1fr_2fr] md:p-10">
        <div><h2 className="font-hand text-4xl">{site.showreel.title}</h2><p className="mt-3 text-white/70">{site.showreel.description}</p></div>
        {play ? <VideoPlayer url={site.showreel.url} poster={t} /> : (
          <button onClick={() => setPlay(true)} aria-label="Play showreel" className="group relative aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-violet via-navy to-ink">
            {t && <img src={t} alt="Before-and-after layout showing an edited talking-head short with motion graphics and captions" loading="eager" fetchPriority="high" className="h-full w-full object-contain" />}
            <span className="absolute inset-0 grid place-items-center"><span className="grid h-20 w-20 place-items-center rounded-full bg-neon text-ink transition group-hover:scale-110 group-hover:shadow-[0_0_40px_#c6ff1a99]"><Play size={30} fill="currentColor" /></span></span>
          </button>)}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm -rotate-3 overflow-hidden rounded-3xl border-4 border-neon shadow-[0_0_40px_#7c3aed55]">
          <img src="/profile.jpg" alt="Portrait of Kunal Patil" className="h-full w-full object-cover" />
        </div>
        <div>
          <h2 className="font-hand text-4xl">A little about me</h2>
          <p className="mt-5 max-w-xl text-white/80">Hey! I'm Kunal, a creative video editor passionate about transforming ordinary footage into engaging visual stories.</p>
          <p className="mt-4 max-w-xl text-white/80">I love combining storytelling, sound design, motion graphics and cinematic editing to create content that captures attention.</p>
          <p className="mt-4 font-hand text-2xl text-neon">My goal is simple: make every second count.</p>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="sk">
      <h2 id="sk" className="font-hand text-4xl">My skills</h2>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {site.skills.map(s => (
          <li key={s.name} className="rounded-2xl border border-white/10 bg-panel p-5 text-center transition hover:-translate-y-1 hover:border-violet">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl border-2 text-xl font-bold" style={{ color: s.color, borderColor: s.color }}>{s.short}</span>
            <p className="mt-3 text-sm">{s.name}</p>
          </li>))}
      </ul>
    </section>
  )
}

const why = [[Clapperboard, 'Storytelling', 'Editing that keeps viewers interested.'], [Lightbulb, 'Creative thinking', 'Turning ordinary footage into engaging content.'], [Eye, 'Attention to detail', 'Professional sound, colours and transitions.'], [Target, 'Brand-focused editing', 'Content designed for creators and businesses.']]
function Why() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="font-hand text-4xl">Why work with me</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {why.map(([I, t, d], i) => (
          <div key={t} className={`rounded-3xl border border-white/10 bg-panel p-6 ${i % 2 ? 'lg:translate-y-4' : ''}`}>
            <I className="text-neon" size={30} /><h3 className="mt-4 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-white/65">{d}</p>
          </div>))}
      </div>
    </section>
  )
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const soc = [['Instagram', Instagram], ['YouTube', Youtube], ['LinkedIn', Linkedin]].filter(([n]) => site.socials[n])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopyStatus('Email copied.')
    } catch {
      setCopyStatus('Could not copy automatically. Copy the email shown above.')
    }
  }
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <div className="rounded-3xl bg-gradient-to-br from-violet/40 to-panel p-8 md:p-14">
        <h2 className="font-hand text-4xl md:text-5xl">Let's create something <span className="scribble">awesome!</span></h2>
        <div className="mt-8 grid gap-4 text-white/85 md:grid-cols-2">
          <p className="font-semibold text-xl md:col-span-2">Kunal Patil</p>
          <p className="flex items-center gap-2"><MapPin className="text-neon" size={18} /> {site.location}</p>
          {site.email && <p className="flex items-center gap-2"><Mail className="text-neon" size={18} /> {site.email}</p>}
          {site.phone && <p className="flex items-center gap-2"><Phone className="text-neon" size={18} /> {site.phone}</p>}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {site.email && <a href={`mailto:${site.email}?subject=Video%20editing%20project`} className="btn btn-neon"><Mail size={18} /> Contact me</a>}
          {site.phone && <a href={`tel:${site.phone}`} className="btn btn-line"><Phone size={18} /> Call now</a>}
          {site.email && <button type="button" onClick={copyEmail} className="btn btn-line"><Copy size={18} /> Copy email</button>}
          {soc.map(([n, I]) => <a key={n} href={site.socials[n]} target="_blank" rel="noopener noreferrer" aria-label={n} className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition hover:border-neon hover:text-neon"><I size={20} /></a>)}
          {!site.email && <p className="text-sm text-white/60">Add your email in src/data/site.js to show the contact button.</p>}
        </div>
        {copyStatus && <p role="status" className="mt-3 text-sm text-neon">{copyStatus}</p>}
      </div>
      <p className="mt-10 text-center text-sm text-white/40">© {new Date().getFullYear()} Kunal Patil</p>
    </section>
  )
}

export default function App() {
  const [route, setRoute] = useState(location.hash)
  useEffect(() => { const h = () => setRoute(location.hash); addEventListener('hashchange', h); return () => removeEventListener('hashchange', h) }, [])
  if (route === '#/admin') return <Admin />
  return (<><Nav /><main><Hero /><Showreel /><Projects /><About /><Skills /><Why /><Contact /></main></>)
}
