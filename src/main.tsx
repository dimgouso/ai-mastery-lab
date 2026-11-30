import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import './styles.css'
import { App } from './App'
import { BillingProvider } from './billing'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter><BillingProvider><App /></BillingProvider></BrowserRouter>,
)
