import { useEffect, useState } from 'react'
import { loadProjects, saveOverride, clearOverride } from '../lib'
import { categories } from '../data/site'
const blank = { title: '', category: categories[0], description: '', thumbnail: '', videoUrl: '', software: '', featured: false }
const PW = import.meta.env.VITE_ADMIN_PASSWORD
export default function Admin() {
  const [ok, setOk] = useState(sessionStorage.getItem('kp_admin') === '1'); const [pw, setPw] = useState('')
  const [list, setList] = useState([]); const [f, setF] = useState(blank); const [edit, setEdit] = useState(-1)
  useEffect(() => { if (ok) loadProjects().then(setList) }, [ok])
  const field = 'w-full rounded-xl border border-white/15 bg-ink px-4 py-3 text-sm'
  if (!PW) return <Shell><p>Set <code>VITE_ADMIN_PASSWORD</code> in a .env file (see README) to enable the dashboard.</p></Shell>
  if (!ok) return <Shell><form onSubmit={(e) => { e.preventDefault(); if (pw === PW) { sessionStorage.setItem('kp_admin', '1'); setOk(true) } else alert('Wrong password') }} className="space-y-3">
    <label htmlFor="pw" className="block font-semibold">Admin password</label><input id="pw" type="password" value={pw} onChange={e => setPw(e.target.value)} className={field} />
    <button className="btn btn-neon">Sign in</button></form></Shell>
  const commit = (next) => { setList(next); saveOverride(next) }
  const submit = (e) => { e.preventDefault()
    const p = { ...f, software: typeof f.software === 'string' ? f.software.split(',').map(s => s.trim()).filter(Boolean) : f.software }
    commit(edit >= 0 ? list.map((x, i) => i === edit ? p : x) : [p, ...list]); setF(blank); setEdit(-1) }
  const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' })); a.download = 'projects.json'; a.click() }
  return (
    <Shell wide>
      <div className="flex flex-wrap gap-3"><button onClick={download} className="btn btn-neon">Download projects.json</button>
        <button onClick={() => { clearOverride(); loadProjects().then(setList) }} className="btn btn-line">Reset to file</button><a href="#/" className="btn btn-line">Back to site</a></div>
      <p className="mt-3 text-sm text-white/60">Changes preview in this browser only. To publish them, download projects.json, replace <code>public/projects.json</code> and redeploy.</p>
      <form onSubmit={submit} className="mt-6 grid gap-3 md:grid-cols-2">
        <input required placeholder="Title" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} className={field} aria-label="Title" />
        <select value={f.category} onChange={e => setF({ ...f, category: e.target.value })} className={field} aria-label="Category">{categories.map(c => <option key={c}>{c}</option>)}</select>
        <input required placeholder="Video URL (YouTube, Vimeo, .mp4)" value={f.videoUrl} onChange={e => setF({ ...f, videoUrl: e.target.value })} className={field} aria-label="Video URL" />
        <input placeholder="Thumbnail path or URL (optional for YouTube)" value={f.thumbnail} onChange={e => setF({ ...f, thumbnail: e.target.value })} className={field} aria-label="Thumbnail" />
        <input placeholder="Software, comma separated" value={Array.isArray(f.software) ? f.software.join(', ') : f.software} onChange={e => setF({ ...f, software: e.target.value })} className={field} aria-label="Software" />
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.featured} onChange={e => setF({ ...f, featured: e.target.checked })} /> Featured</label>
        <textarea required placeholder="Short description" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} className={`${field} md:col-span-2`} aria-label="Description" />
        <button className="btn btn-neon md:col-span-2 justify-center">{edit >= 0 ? 'Save changes' : 'Add project'}</button>
      </form>
      <ul className="mt-8 space-y-2">{list.map((p, i) => (
        <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-ink p-3 text-sm"><span>{p.title} <span className="text-white/45">({p.category})</span></span>
          <span className="flex gap-3"><button onClick={() => { setF(p); setEdit(i); window.scrollTo(0, 0) }} className="text-neon">Edit</button>
            <button onClick={() => confirm(`Delete "${p.title}"?`) && commit(list.filter((_, j) => j !== i))} className="text-red-400">Delete</button></span></li>))}</ul>
    </Shell>)
}
const Shell = ({ children, wide }) => (<main className="mx-auto min-h-screen px-5 py-16" style={{ maxWidth: wide ? '56rem' : '28rem' }}><h1 className="mb-6 font-hand text-3xl">Project dashboard</h1><div className="rounded-3xl border border-white/10 bg-panel p-6">{children}</div></main>)
