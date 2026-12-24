import { parseVideo } from '../lib'
export default function VideoPlayer({ url, poster, autoPlay = true }) {
  const v = parseVideo(url)
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
      {v.type === 'iframe'
        ? <iframe title="Video player" src={v.src} className="h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        : <video src={v.src} poster={poster || undefined} controls playsInline autoPlay={autoPlay} className="h-full w-full object-contain" />}
    </div>
  )
}
