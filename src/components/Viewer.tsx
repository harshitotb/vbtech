import type { Hero } from '../data/categories'
import { HeroCut } from './Img'

/** Large studio render of the chosen finish. */
export const Viewer = ({ hero, name }: { hero: Hero; name: string }) => (
  <div className="viewer" data-drift="4"><div className="viewer-still" key={hero.image}><HeroCut image={hero.image} alt={`${name}, ${hero.label}, illustrative render`} eager /></div></div>
)
