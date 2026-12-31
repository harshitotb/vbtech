/**
 * One motion system for the whole site. Sections opt in with data attributes:
 *   data-reveal        rise and fade in            data-reveal-group  same, staggered children
 *   data-cut           gold and silver halves meet (the logo's sliced letterform)
 *   data-drift="n"     parallax, n% of its height  data-mask          image opens from a slit
 *   data-track         horizontal storytelling     data-magnetic      button leans to the cursor
 * Lenis drives the scroll, GSAP's ticker drives Lenis, and ScrollTrigger reads from it.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
let lenis: Lenis | null = null
const fine = () => matchMedia('(hover: hover) and (pointer: fine)').matches

export function startScroll() {
  if (lenis || !fine()) return // phones keep their native scrolling
  lenis = new Lenis({ lerp: 0.075, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
}
export const toTop = () => (lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0))
export const holdScroll = (hold: boolean) => (hold ? lenis?.stop() : lenis?.start())

export function progress(el: Element, onUpdate: (p: number) => void) {
  const st = ScrollTrigger.create({ trigger: el, start: 'top top', end: 'bottom bottom', onUpdate: (s) => onUpdate(s.progress), onRefresh: (s) => onUpdate(s.progress) })
  return () => st.kill()
}

export function mountPage(root: HTMLElement) {
  startScroll()
  const cleanups: (() => void)[] = []
  const ctx = gsap.context(() => {
    const all = (s: string) => gsap.utils.toArray<HTMLElement>(s, root)
    all('[data-reveal]').forEach((el) =>
      gsap.fromTo(el, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }))
    all('[data-reveal-group]').forEach((el) =>
      gsap.fromTo(el.children, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', stagger: 0.07, clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }))
    all('[data-cut]').forEach((el) =>
      ScrollTrigger.create({ trigger: el, start: 'top 84%', once: true, onEnter: () => el.classList.add('cut-in') }))
    all('[data-mask]').forEach((el) =>
      gsap.fromTo(el, { clipPath: 'inset(49.5% 0% 49.5% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 80%', once: true } }))
    all('[data-drift]').forEach((el) => {
      const d = Number(el.dataset.drift)
      gsap.fromTo(el, { yPercent: -d }, { yPercent: d, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
    // Slow push in on every full-bleed scene, so the camera never quite stops.
    all('.scene-img img').forEach((el) =>
      gsap.fromTo(el, { scale: 1.14, transformOrigin: '50% 100%' }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top bottom', end: 'bottom top', scrub: true } }))
    const mm = gsap.matchMedia()
    mm.add('(min-width: 901px) and (pointer: fine)', () => {
      all('[data-track]').forEach((track) => {
        const wrap = track.parentElement!, box = wrap.closest('[data-pin]') ?? wrap, dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth)
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: box, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } })
      })
    })
  }, root)
  if (fine())
    root.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.22); y((e.clientY - r.top - r.height / 2) * 0.3) }
      const leave = () => { x(0); y(0) }
      el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) })
    })
  // Bring keyboard-focused cards into view inside the horizontal track.
  const focus = (e: FocusEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-track] > *'), track = card?.parentElement
    const st = track && ScrollTrigger.getAll().find((s) => s.pin?.contains(track))
    if (card && track && st) { const max = track.scrollWidth - track.parentElement!.clientWidth; const to = st.start + Math.min(max, Math.max(0, card.offsetLeft - 80)); if (lenis) lenis.scrollTo(to); else scrollTo(0, to) }
  }
  root.addEventListener('focusin', focus); cleanups.push(() => root.removeEventListener('focusin', focus))
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  return () => { cleanups.forEach((f) => f()); ctx.revert() }
}
