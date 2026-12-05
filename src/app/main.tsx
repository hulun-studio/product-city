import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { App } from './App'
import './styles.css'
import './island.css'

const root=document.getElementById('root')!
const entry=root.dataset.entry
if(entry && entry!=='/' && !window.location.hash) {
  // Static entries have their own metadata. Keep compatibility with bookmarked hash links.
  history.replaceState(history.state,'',`${location.pathname}${location.search}#${entry}`)
}
createRoot(root).render(<HashRouter><App /></HashRouter>)
