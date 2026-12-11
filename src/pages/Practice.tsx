import { Link, useNavigate } from 'react-router-dom'
import { BookMarked, ChevronRight, Grid2x2Check, Landmark, Lock, Newspaper, ScrollText, TrendingUp, Globe, Trees, Hourglass, Sparkles } from 'lucide-react'
import { Card, Progress } from '../ui'
import { MCQS } from '../data/content'
import { useStore } from '../lib/store'

const SETS = [
  { set: 'pyq', title: 'PYQs', sub: 'Past Papers', icon: ScrollText, tone: 'mint' },
  { set: 'mcq', title: 'MCQs', sub: 'Topic-Wise Practice', icon: Grid2x2Check, tone: 'rose' },
  { set: 'news', title: 'NEWS', sub: 'Current Affairs Questions', icon: Newspaper, tone: 'blush' },
  { set: 'ncert', title: 'NCERT', sub: 'Textbook Questions', icon: BookMarked, tone: 'sand' },
] as const

const TOPIC_ICON: Record<string, typeof Landmark> = { 'Indian Polity': Landmark, Economy: TrendingUp, Geography: Globe, History: Hourglass, Environment: Trees }

export default function Practice() {
  const nav = useNavigate()
  const answered = useStore((s) => s.mcqAnswered)
  const correct = useStore((s) => s.mcqCorrect)
  const topics = Array.from(new Set(MCQS.map((m) => m.subject))).map((s) => ({ name: s, count: MCQS.filter((m) => m.subject === s).length }))
  const acc = answered ? Math.round((correct / answered) * 100) : 0

  return (
    <div className="page ca">
      <div className="ca-main">
        <div><h2>GS Practice</h2><p className="muted">Pick a question set. Each answer shows the trap and a memory hook.</p></div>

        <div className="grid grid-4 sets">
          {SETS.map(({ set, title, sub, icon: Icon, tone }) => (
            <Link key={set} to={`/practice/mcq?set=${set}`} className={`set-card ${tone}`}>
              <span className="set-top"><span className="set-ico"><Icon size={22} /></span><ChevronRight size={18} /></span>
              <b>{title}</b><span>{sub}</span>
            </Link>
          ))}
        </div>

        <div className="row between wrap" style={{ marginTop: 8 }}>
          <div><h3>Important Topics</h3><p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Subjects with practice questions available</p></div>
          <button className="btn btn-secondary" onClick={() => nav('/practice/mcq?set=pyq')}>Past Trends <ChevronRight size={16} /></button>
        </div>
        <div className="grid grid-2">
          {topics.map((t) => {
            const Icon = TOPIC_ICON[t.name] ?? Landmark
            return (
              <button key={t.name} className="topic-row" onClick={() => nav(`/practice/mcq?subject=${encodeURIComponent(t.name)}`)}>
                <span className="icon-box"><Icon size={20} /></span>
                <span className="grow" style={{ textAlign: 'left' }}><b>{t.name}</b><small>{t.count} questions</small></span>
              </button>
            )
          })}
          <button className="topic-row see-all" onClick={() => nav('/practice/mcq')}>
            <span className="icon-box"><Sparkles size={20} /></span><b style={{ color: 'var(--navy-700)' }}>See All</b>
          </button>
        </div>
      </div>

      <aside className="ca-rail">
        <Link to="/tests" className="promo">
          <span className="badge badge-gold">NEW</span>
          <b>Daily Prelims Revision</b>
          <span>Attempt a mock test →</span>
        </Link>
        <Card className="col">
          <b style={{ textAlign: 'center' }}>Revision Areas</b>
          <div className="callout callout-trap" style={{ fontSize: 12 }}>Practice units as per your past MCQ attempts</div>
          <Progress value={acc} />
          <div className="muted" style={{ textAlign: 'center', fontSize: 'var(--fs-sm)' }}>{answered ? `${answered} MCQs practiced · ${acc}% accuracy` : 'No MCQs practiced yet'}</div>
          <button className="btn btn-secondary btn-block" disabled><Lock size={14} /> Smart revision — coming soon</button>
        </Card>
      </aside>
    </div>
  )
}
