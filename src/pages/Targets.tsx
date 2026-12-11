import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card, Progress } from '../ui'
import { DAILY_TARGETS } from '../data/content'
import { streak, today, useStore } from '../lib/store'

export default function Targets() {
  const done = useStore((s) => s.targetsDone[today()] ?? [])
  const days = useStore((s) => s.activeDays)
  const last7 = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d.toISOString().slice(0, 10) })

  return (
    <div className="page">
      <div><h2>Your daily targets</h2><p className="muted">A personalised plan that builds your UPSC habit. Completing targets is free.</p></div>
      <Card>
        <div className="row between"><b>{done.length} of {DAILY_TARGETS.length} complete</b><span className="muted">🔥 {streak(days)} day streak</span></div>
        <div style={{ margin: '10px 0 16px' }}><Progress value={(done.length / DAILY_TARGETS.length) * 100} /></div>
        <div className="row" style={{ gap: 8 }}>
          {last7.map((d) => <div key={d} className="grow" style={{ textAlign: 'center' }}><div className="check done" style={{ margin: '0 auto', background: days.includes(d) ? undefined : 'transparent', borderColor: days.includes(d) ? undefined : 'var(--border-strong)' }}>{days.includes(d) && '✓'}</div><div className="muted" style={{ fontSize: 10, marginTop: 4 }}>{new Date(d).toLocaleDateString('en', { weekday: 'short' })}</div></div>)}
        </div>
      </Card>
      <Card>
        {DAILY_TARGETS.map((t) => (
          <Link to={t.to} key={t.id} className="target">
            <span className={`check ${done.includes(t.id) ? 'done' : ''}`}>{done.includes(t.id) && '✓'}</span>
            <div className="grow"><b>{t.title}</b><div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{t.meta}</div></div>
            <ArrowRight size={16} className="muted" />
          </Link>
        ))}
      </Card>
    </div>
  )
}
