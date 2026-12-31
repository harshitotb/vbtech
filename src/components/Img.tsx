type P = { name: string; widths: number[]; w: number; h: number; alt: string; sizes?: string; eager?: boolean; className?: string }
const set = (n: string, ws: number[], ext: string) => ws.map((w) => `/media/${n}-${w}.${ext} ${w}w`).join(', ')

export function Img({ name, widths, w, h, alt, sizes = '100vw', eager, className }: P) {
  return (
    <picture>
      <source type="image/avif" srcSet={set(name, widths, 'avif')} sizes={sizes} />
      <img src={`/media/${name}-${widths[widths.length - 1]}.webp`} srcSet={set(name, widths, 'webp')} sizes={sizes} width={w} height={h} alt={alt}
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={className} />
    </picture>
  )
}
/** Transparent product cut-out. */
export const Cutout = (p: { image: string; alt: string; sizes?: string; className?: string }) => <Img name={`c-${p.image}`} widths={[640]} w={640} h={740} {...p} />
/** Larger cut-out used in category heroes. */
export const HeroCut = (p: { image: string; alt: string; eager?: boolean; className?: string }) => <Img name={`h-${p.image}`} widths={[1000, 640]} w={1000} h={1150} sizes="(max-width: 900px) 86vw, 46vw" {...p} />

/** Full-bleed cinematic scene with separate landscape and portrait compositions. */
export function Scene({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  const n = `s-${name}`
  return (
    <picture className="scene-img">
      {(['avif', 'webp'] as const).map((e) => <source key={e} media="(max-width: 900px) and (orientation: portrait)" type={`image/${e}`} srcSet={`/media/${n}-m-900.${e} 900w, /media/${n}-m-600.${e} 600w`} sizes="100vw" />)}
      <source type="image/avif" srcSet={`/media/${n}-d-1920.avif 1920w, /media/${n}-d-1200.avif 1200w`} sizes="100vw" />
      <img src={`/media/${n}-d-1200.webp`} srcSet={`/media/${n}-d-1920.webp 1920w, /media/${n}-d-1200.webp 1200w`} sizes="100vw" width={1920} height={1080} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  )
}
