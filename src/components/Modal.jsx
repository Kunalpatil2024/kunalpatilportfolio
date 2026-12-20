import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
export default function Modal({ onClose, children, label }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <motion.div role="dialog" aria-modal="true" aria-label={label} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4 backdrop-blur" onClick={onClose}>
      <motion.div initial={{ scale: .94, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-3xl border border-white/10 bg-panel p-4 md:p-6">
        <button onClick={onClose} aria-label="Close" className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-neon text-ink"><X size={20} /></button>
        {children}
      </motion.div>
    </motion.div>
  )
}
