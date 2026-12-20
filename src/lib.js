// Turns any supported URL into { type: 'iframe' | 'video', src }
export function parseVideo(url = '') {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/)
  if (yt) return { type: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}?rel=0&autoplay=1`, id: yt[1], host: 'youtube' }
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vm) return { type: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1`, host: 'vimeo' }
  return { type: 'video', src: url }
}
export function thumbFor(p) {
  if (p.thumbnail) return p.thumbnail
  const v = parseVideo(p.videoUrl || p.url)
  return v.host === 'youtube' ? `https://img.youtube.com/vi/${v.id}/hqdefault.jpg` : ''
}
const KEY = 'kp_projects_override'
export async function loadProjects() {
  try { const o = localStorage.getItem(KEY); if (o) return JSON.parse(o) } catch {}
  const r = await fetch('/projects.json'); return r.json()
}
export const saveOverride = (list) => localStorage.setItem(KEY, JSON.stringify(list))
export const clearOverride = () => localStorage.removeItem(KEY)
