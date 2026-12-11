import { Fragment } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { BookOpen, Calculator, ClipboardCheck, ClipboardList, Crown, FileText, Film, GraduationCap, Grid2x2Check, Home, ListChecks, Map, MessagesSquare, Mic, Newspaper, Notebook, Palette, PenLine, Repeat, Sparkles, Gift, TrendingUp, BarChart3 } from 'lucide-react'
import { Button, Logo, Modal, PlanPill } from '../ui'
import { daysLeft, isPremium, store, useStore } from '../lib/store'

type Item = { to: string; label: string; icon: typeof Home; end?: boolean; free?: boolean }
const GROUPS: { title?: string; items: Item[] }[] = [
  { items: [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/doubts', label: 'Ask YoLearn', icon: Sparkles },
    { to: '/news', label: 'Current Affairs', icon: Newspaper },
    { to: '/learn', label: 'Learn', icon: BookOpen, free: true },
    { to: '/targets', label: 'Daily Targets', icon: ListChecks, free: true },
  ] },
  { title: 'Prelims', items: [
    { to: '/practice', label: 'GS Practice', icon: Grid2x2Check },
    { to: '/csat', label: 'CSAT Practice', icon: Calculator },
    { to: '/tests', label: 'Tests & Ranking', icon: ClipboardCheck },
  ] },
  { title: 'Mains', items: [
    { to: '/mains', label: 'Answer Evaluation', icon: PenLine, end: true },
    { to: '/mains/pyq', label: 'PYQ Practice', icon: FileText },
    { to: '/writing', label: 'Daily Writing', icon: Notebook },
    { to: '/optional', label: 'Optional Subject', icon: GraduationCap },
  ] },
  { title: 'Improve', items: [
    { to: '/mistakes', label: 'Mistake Notebook', icon: Repeat, free: true },
    { to: '/daily-practice', label: 'Daily Practice', icon: ListChecks, free: true },
    { to: '/progress', label: 'My Progress', icon: BarChart3, free: true },
  ] },
  { title: 'Explore', items: [
    { to: '/maps', label: 'AI Maps', icon: Map },
    { to: '/shorts', label: 'Shorts', icon: Film },
    { to: '/interview', label: 'Interview Prep', icon: Mic },
    { to: '/community', label: 'Community', icon: MessagesSquare },
  ] },
]
const MOBILE: Item[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/doubts', label: 'Ask', icon: Sparkles },
  { to: '/practice', label: 'Prelims', icon: ClipboardList },
  { to: '/mains', label: 'Mains', icon: PenLine },
  { to: '/progress', label: 'Progress', icon: TrendingUp },
]

export default function Layout() {
  const user = useStore((s) => s.user)
  const prem = useStore(isPremium)
  const until = useStore((s) => s.premiumUntil)
  const bonusUntil = useStore((s) => s.bonusUntil)
  const reason = useStore((s) => s.paywallReason)
  const paywall = useStore((s) => s.paywallOpen)
  const nav = useNavigate()
  const initials = (user?.name ?? '?').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const cls = ({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><Logo light /></div>
        {GROUPS.map((g, gi) => (
          <Fragment key={gi}>
            {g.title && <div className="nav-section">{g.title}</div>}
            {g.items.map(({ to, label, icon: Icon, end, free }) => (
              <NavLink key={to} to={to} end={end} className={cls}>
                <Icon size={18} /> {label} {free && <span className="free-tag">FREE</span>}
              </NavLink>
            ))}
          </Fragment>
        ))}
        <div className="spacer" />
        <NavLink to="/refer" className={cls}><Gift size={18} /> Refer & Earn</NavLink>
        <NavLink to="/plans" className={cls}><Crown size={18} /> Subscription & Plans</NavLink>
        <NavLink to="/design-system" className={cls}><Palette size={18} /> Design System</NavLink>
      </aside>

      <div className="main">
        <header className="topbar">
          <div className="row"><span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Namaste, <b style={{ color: 'var(--text)' }}>{user?.name}</b></span></div>
          <div className="row">
            <button onClick={() => nav('/plans')} style={{ border: 0, background: 'none', padding: 0 }}><PlanPill premium={prem} label={prem ? `Premium · ${Math.max(daysLeft(until), daysLeft(bonusUntil))}d` : 'Free plan · Upgrade'} /></button>
            <div className="avatar" title={user?.name}>{initials}</div>
          </div>
        </header>
        <Outlet />
      </div>

      <nav className="mobile-nav">
        {MOBILE.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}><Icon size={20} />{label}</NavLink>
        ))}
      </nav>

      {paywall && (
        <Modal onClose={() => store.set({ paywallOpen: false })}>
          <div className="icon-box gold" style={{ margin: '0 auto 16px', width: 56, height: 56 }}><Sparkles size={26} /></div>
          <h3>Go Premium</h3>
          <p className="muted" style={{ margin: '8px 0 6px' }}>{reason || 'This is a Premium feature.'}</p>
          <p className="muted" style={{ margin: '0 0 20px', fontSize: 'var(--fs-sm)' }}>Premium is ₹299 a month or ₹2,499 a year. Or invite friends and earn free Premium days.</p>
          <div className="col">
            <Button variant="accent" block onClick={() => { store.set({ paywallOpen: false }); nav('/plans') }}>See plans</Button>
            <Button variant="secondary" block onClick={() => { store.set({ paywallOpen: false }); nav('/refer') }}>Earn free days</Button>
            <Button variant="ghost" block onClick={() => store.set({ paywallOpen: false })}>Maybe later</Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
