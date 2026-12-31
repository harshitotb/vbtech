import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { SITE_URL } from './data/business'
import { headFor, routes } from './data/seo'

export { headFor, routes, SITE_URL }
export const render = (path: string) => renderToString(<StaticRouter location={path}><App /></StaticRouter>)
