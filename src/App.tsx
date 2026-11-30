import { Activity, ArrowRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, CircleUserRound, CreditCard, FlaskConical, GraduationCap, LayoutDashboard, Menu, Moon, Orbit, PanelTop, Sparkles, Sun, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useBilling } from './billing'
import { PageTitle, TestBadge } from './components'
import { CoursePage, LearningHome, useProgress } from './learning'
import { Workshop, workshopPath } from './workshop'
import { Plans } from './plans'
import { ProductDemo } from './product-demo'
import { readLocal, writeLocal } from './storage'

const Analytics = lazy(() => import('./analytics').then(module => ({ default: module.Analytics })))
const ExperimentLab = lazy(() => import('./experiment').then(module => ({ default: module.ExperimentLab })))
const Simulator = lazy(() => import('./simulator').then(module => ({ default: module.Simulator })))

const learnerNavigation = [
  { title: 'LEARNING', links: [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/learn', label: 'Course library', icon: BookOpen },
    { to: '/plans', label: 'My plan', icon: CreditCard },
  ] },
]
const productNavigation = [
  { title: 'REVENUECAT', links: [
    { to: '/demo', label: 'RevenueCat overview', icon: PanelTop },
    { to: '/product/plans', label: 'Checkout preview', icon: CreditCard },
  ] },
  { title: 'PRODUCT LABS', links: [
    { to: '/analytics', label: 'Business intelligence', icon: ChartNoAxesCombined },
    { to: '/experiments', label: 'A/B testing lab', icon: FlaskConical },
    { to: '/simulator', label: 'Revenue simulator', icon: Activity },
  ] },
]

function Brand({ home }: { home: string }) {
  return (
    <Link className="brand" to={home}>
      <span className="brand-icon" aria-hidden="true"><Orbit size={20} strokeWidth={1.7} /></span>
      <span className="brand-text">
        <strong>AI Mastery Lab</strong>
        <small>Editorial Studio</small>
      </span>
    </Link>
  )
}

function AppContent() {
  const billing = useBilling()
  const progress = useProgress(billing.userId)
  return <Suspense fallback={<p className="page-loading" role="status">Loading workspace…</p>}><Routes>
    <Route path="/" element={<LearningHome progress={progress.progress} />} />
    <Route path="/learn" element={<LearningHome progress={progress.progress} library />} />
    <Route path={workshopPath} element={<Workshop />} />
    <Route path="/learn/:courseId" element={<CoursePage {...progress} />} />
    <Route path="/analytics" element={<Analytics />} />
    <Route path="/experiments" element={<ExperimentLab />} />
    <Route path="/simulator" element={<Simulator />} />
    <Route path="/plans" element={<Plans />} />
    <Route path="/product/plans" element={<Plans productDemo />} />
    <Route path="/demo" element={<ProductDemo />} />
    <Route path="*" element={<><PageTitle eyebrow="AI MASTERY LAB" title="Page unavailable" description="Return to the dashboard to continue learning." /><Link className="button primary" to="/">Dashboard <ArrowRight size={16} /></Link></>} />
  </Routes></Suspense>
}

export function App() {
  const billing = useBilling()
  const location = useLocation()
  const [menu, setMenu] = useState(false)
  const [dark, setDark] = useState(() => readLocal('aml:dark:v1', window.matchMedia('(prefers-color-scheme: dark)').matches))
  const menuButton = useRef<HTMLButtonElement>(null)
  const main = useRef<HTMLElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    writeLocal('aml:dark:v1', dark)
  }, [dark])

  useEffect(() => {
    setMenu(false)
    if (location.hash === '#setup' || location.hash === '#customer') document.getElementById(location.hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0 })
    if (!firstRender.current) main.current?.focus({ preventScroll: true })
    firstRender.current = false
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!menu) return
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenu(false); menuButton.current?.focus() }
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [menu])

  const routePath = location.pathname.toLowerCase().replace(/\/+$/, '') || '/'
  const productView = productNavigation.some(group => group.links.some(link => link.to === routePath))
  const groups = productView ? productNavigation : learnerNavigation
  const allLinks = groups.flatMap(group => group.links)
  const inWorkshop = routePath === workshopPath
  const home = productView ? '/demo' : '/'

  return <div className="app-shell">
    <a href="#main-content" className="skip-link" onClick={event => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>
    {menu && <button className="nav-overlay" aria-label="Close navigation" tabIndex={-1} onClick={() => { setMenu(false); menuButton.current?.focus() }} />}

    <header className={'masthead' + (productView ? ' is-product' : '')}>
      <div className="masthead-inner">
        <div className="masthead-left">
          <button
            ref={menuButton}
            className="icon-button menu-button"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="site-nav-panel"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
          <Brand home={home} />
        </div>

        <div className={'masthead-nav-panel' + (menu ? ' open' : '')} id="site-nav-panel">
          <nav className="main-nav" aria-label="Main navigation">
            {allLinks.map(({ to, label, icon: Icon }) => (
              <NavLink end={to === '/'} to={to} className="nav-link" key={to}>
                <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <nav className="workspace-switch" aria-label="Switch workspace">
            <Link to="/" aria-current={!productView ? 'true' : undefined}><GraduationCap size={14} aria-hidden="true" /> Learner</Link>
            <Link to="/demo" aria-current={productView ? 'true' : undefined}><PanelTop size={14} aria-hidden="true" /> Product demo</Link>
          </nav>
        </div>

        <div className="masthead-right">
          {!inWorkshop && <TestBadge />}
          <button className="icon-button" aria-label={dark ? 'Use light mode' : 'Use dark mode'} onClick={() => setDark(!dark)}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          {productView && (
            <Link to="/demo#customer" className="account-button" aria-label="Customer inspector">
              <CircleUserRound size={17} />
              <span>Customer inspector</span>
            </Link>
          )}
        </div>
      </div>
    </header>

    <main className="main-content" id="main-content" ref={main} tabIndex={-1}>
      <AppContent key={billing.userId} />
    </main>

    <footer className="workspace-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>AI Mastery Lab</strong>
          <p>AI Education · Quantitative Research · Product Analytics</p>
        </div>
        {!productView && !inWorkshop && (
          <div className="footer-cta">
            <Sparkles size={15} aria-hidden="true" />
            <span>{billing.active ? 'Pro is active — all six modules unlocked.' : 'Ready to go deeper? Unlock all six modules with Pro.'}</span>
            <Link to={billing.active ? '/learn' : '/plans'}>{billing.active ? 'Browse modules' : 'Explore Pro'} <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        )}
        <p className="footer-author">
          Independent portfolio by{' '}
          <a href="https://dimgouso.github.io/" target="_blank" rel="noreferrer">
            Dimitrios Gousopoulos, PhD <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  </div>
}
