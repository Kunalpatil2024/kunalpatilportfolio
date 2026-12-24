import { useEffect, useMemo, useState } from 'react'
import { Play, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { loadProjects, thumbFor } from '../lib'
import { categories } from '../data/site'
import Modal from './Modal'
import VideoPlayer from './VideoPlayer'

export default function Projects() {
  const [list, setList] = useState([]); const [cat, setCat] = useState('All'); const [open, setOpen] = useState(null)
  useEffect(() => { loadProjects().then(setList).catch(() => setList([])) }, [])
  const shown = useMemo(() => list.filter(p => cat === 'All' || p.category === cat), [list, cat])
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-hand text-4xl md:text-5xl">Featured <span className="scribble">projects</span></h2>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
        {['All', ...categories].map(c => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? 'border-neon bg-neon text-ink font-semibold' : 'border-white/15 text-white/75 hover:border-violet hover:text-white'}`}>{c}</button>
        ))}
      </div>
      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map(p => {
            const t = thumbFor(p)
            return (
              <motion.article layout key={p.title} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .95 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-panel transition hover:-translate-y-1 hover:border-violet hover:shadow-[0_0_40px_#7c3aed55]">
                <button onClick={() => setOpen(p)} className="relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-violet to-navy text-left" aria-label={`Play ${p.title}`}>
                  {t && <img src={t} alt={p.thumbnailAlt || `Thumbnail for ${p.title}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
                  <span className="absolute inset-0 grid place-items-center bg-black/20"><span className="grid h-14 w-14 place-items-center rounded-full bg-neon text-ink transition group-hover:scale-110"><Play fill="currentColor" size={22} /></span></span>
                  {p.featured && <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-neon">Featured</span>}
                </button>
                <div className="p-5">
                  <p className="text-sm text-neon">{p.category}</p>
                  <h3 className="mt-1 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{p.description}</p>
                  {p.pipeline?.length > 0 && <div className="mt-3 space-y-1 border-l-2 border-neon/60 pl-3 text-xs text-white/55">{p.pipeline.map(note => <p key={note}>{note}</p>)}</div>}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-white/45">{(p.software || []).join(', ')}</span>
                    <button onClick={() => setOpen(p)} className="inline-flex items-center gap-1 text-sm font-medium text-neon hover:underline">Watch project <ArrowUpRight size={16} /></button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="mt-10 text-white/60">No projects in this category yet. Add one in public/projects.json.</p>}
      {open && <Modal label={open.title} onClose={() => setOpen(null)}><VideoPlayer url={open.videoUrl} poster={thumbFor(open)} />
        <h3 className="mt-4 text-xl font-semibold">{open.title}</h3><p className="mt-1 text-sm text-white/70">{open.description}</p></Modal>}
    </section>
  )
}
