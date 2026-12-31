import { useEffect, useRef } from 'react'
import { Img } from '../components/Img'

/** Muted loop that only downloads and plays when visible, and never under reduced motion. */
export function Film({ name, label }: { name: 'bag' | 'card'; label: string }) {
  const v = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = v.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!el.src) el.src = `/video/${name}.mp4`; el.play().catch(() => {}) } else el.pause() }, { threshold: 0.25 })
    io.observe(el); return () => io.disconnect()
  }, [name])
  return <video ref={v} muted loop playsInline preload="none" poster={`/media/store-${name}-576.webp`} width={576} height={1024} aria-label={label} />
}
export function Gallery() {
  return (
    <div className="reel">
      <figure className="r-front" data-mask=""><Img name="store-front" widths={[976, 560]} w={976} h={1128} alt="VB Access The Tech storefront at night with its lit sign" sizes="(max-width: 900px) 92vw, 46vw" /><figcaption>The storefront, lit for the evening</figcaption></figure>
      <figure className="r-in" data-reveal=""><Img name="store-inside" widths={[560]} w={560} h={696} alt="Marble counter and seating inside the store, seen through the glass door" sizes="(max-width: 900px) 60vw, 24vw" /><figcaption>Through the front door</figcaption></figure>
      <figure className="r-s" data-reveal=""><Img name="store-galaxy" widths={[700]} w={700} h={922} alt="A boxed Samsung Galaxy Ultra held up in front of the VB sign" sizes="(max-width: 900px) 60vw, 28vw" /><figcaption>Fresh out of the box, by our counter</figcaption></figure>
      <figure className="r-fold" data-reveal=""><Img name="store-fold" widths={[700]} w={700} h={654} alt="Four boxed Samsung Galaxy Z Fold4 phones on a glass display counter" sizes="(max-width: 900px) 92vw, 34vw" /><figcaption>Galaxy Z Fold4 on the display counter</figcaption></figure>
      <figure className="r-bag" data-reveal=""><Film name="bag" label="A white and gold VB Access The Tech shopping bag" /><figcaption>The bag you leave with</figcaption></figure>
      <figure className="r-card" data-reveal=""><Film name="card" label="VB Access The Tech business card shaped like a phone" /><figcaption>Even our card looks like a phone</figcaption></figure>
    </div>
  )
}
