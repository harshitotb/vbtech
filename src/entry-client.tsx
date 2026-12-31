import '@fontsource-variable/sora/index.css'
import '@fontsource-variable/manrope/index.css'
import './styles/site.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'

const el = document.getElementById('root')!, app = <BrowserRouter><App /></BrowserRouter>
if (el.firstElementChild) hydrateRoot(el, app)
else createRoot(el).render(app)
