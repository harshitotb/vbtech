import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { whatsapp } from '../data/business'

type B = { children: ReactNode; to?: string; href?: string; kind?: 'gold' | 'line' | 'text' | 'wa'; className?: string }
export function Button({ children, to, href, kind = 'gold', className = '' }: B) {
  const c = `btn btn-${kind} ${className}`, inner = <span>{children}</span>
  const m = kind === 'text' ? {} : { 'data-magnetic': '' }
  if (to) return <Link className={c} to={to} {...m}>{inner}</Link>
  return <a className={c} href={href} {...m} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{inner}</a>
}
export const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.05c-1.5 0-2.96-.4-4.23-1.17l-.3-.18-3.06.89.9-2.98-.2-.31a8.1 8.1 0 1 1 6.89 3.75Zm4.46-6.07c-.24-.12-1.44-.71-1.67-.8-.22-.08-.39-.12-.55.13-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06a6.65 6.65 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64 1.53.66 2.13.72 2.9.6.46-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.47-.29Z" /></svg>
)
export const WaButton = ({ message, children = 'Ask price on WhatsApp', className = '' }: { message?: string; children?: ReactNode; className?: string }) => (
  <a className={`btn btn-wa ${className}`} href={whatsapp(message)} target="_blank" rel="noopener" data-magnetic=""><WaIcon /><span>{children}</span></a>
)
/** Heading whose gold upper half and silver lower half slide together, like the VB logo. */
export function Cut({ as: T = 'h2', text, className = '' }: { as?: 'h1' | 'h2' | 'h3'; text: string; className?: string }) {
  return <T className={`cut ${className}`} data-cut="" data-text={text}><span>{text}</span></T>
}
export const Slit = () => <div className="slit" aria-hidden="true"><i /><i /></div>
