import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { NEWS, type News as Article } from '../data/content'
import { summarizeNews } from '../lib/ai'
import { spend, useAllowance } from '../lib/access'
import { store, today, useStore } from '../lib/store'

const SUBJECTS = ['All Subjects', ...Array.from(new Set(NEWS.map((n) => n.subject)))]

function Calendar() {
  const active = useStore((s) => s.activeDays)
  const now = new Date()
  const [m, setM] = useState({ y: now.getFullYear(), mo: now.getMonth() })
  const first = new Date(m.y, m.mo, 1).getDay()
  const dim = new Date(m.y, m.mo + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)]
  const iso = (d: number) => `${m.y}-${String(m.mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  const shift = (n: number) => setM(({ y, mo }) => { const d = new Date(y, mo + n, 1); return { y: d.getFullYear(), mo: d.getMonth() } })

  return (
    <Card>
      <div className="row between"><button className="btn btn-ghost btn-sm" onClick={() => shift(-1)} aria-label="Previous month"><ChevronLeft size={16} /></button>
        <b>{new Date(m.y, m.mo, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' })}</b>
        <button className="btn btn-ghost btn-sm" onClick={() => shift(1)} aria-label="Next month"><ChevronRight size={16} /></button></div>
      <div className="cal">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i} className="cal-h">{d}</span>)}
        {cells.map((d, i) => d === null ? <span key={i} /> : (
          <span key={i} className={`cal-d ${active.includes(iso(d)) ? 'on' : ''} ${iso(d) === today() ? 'today' : ''}`}>{d}</span>
        ))}
      </div>
      <div className="row muted" style={{ fontSize: 11, gap: 14, marginTop: 8 }}>
        <span className="row" style={{ gap: 4 }}><i className="dot on" /> Active day</span><span className="row" style={{ gap: 4 }}><i className="dot" /> Not active</span>
      </div>
    </Card>
  )
}

function Detail({ a, onBack }: { a: Article; onBack: () => void }) {
  const [sum, setSum] = useState('')
  const allowSum = useAllowance('summary')
  const [busy, setBusy] = useState(false)
  async function summarize() {
    if (!spend('summary', 'AI news summary')) return
    setBusy(true); setSum(await summarizeNews(a.title, a.body)); setBusy(false)
  }
  return (
    <div className="page" style={{ maxWidth: 760 }}>
      <Button variant="ghost" size="sm" onClick={onBack} style={{ alignSelf: 'flex-start' }}><ArrowLeft size={16} /> Back to today’s news</Button>
      <Card className="col prose" style={{ padding: 28 }}>
        <div className="row wrap" style={{ gap: 6 }}>{a.editorial && <Badge tone="danger">Editorial</Badge>}{a.tags.map((t) => <Badge key={t} tone="navy">{t}</Badge>)}{a.prelims && <Badge tone="gold">Prelims</Badge>}</div>
        <h2>{a.title}</h2>
        <p>{a.body}</p>
        <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Source: {a.source}</div>
        {sum && <div className="callout callout-hook" style={{ whiteSpace: 'pre-wrap' }}><b>AI summary</b>{sum}</div>}
        <div className="row"><Button variant="secondary" cost={allowSum} disabled={busy || !!sum} onClick={summarize}><Sparkles size={16} /> {busy ? 'Summarizing…' : 'AI summary'}</Button></div>
      </Card>
    </div>
  )
}

export default function News() {
  const [tab, setTab] = useState<'news' | 'practice'>('news')
  const [subject, setSubject] = useState('All Subjects')
  const [kind, setKind] = useState('All Sources')
  const [open, setOpen] = useState<Article | null>(null)
  const [read, setRead] = useState<string[]>([])
  const mcqs = useStore((s) => s.mcqAnswered)

  const list = useMemo(() => NEWS.filter((n) => (subject === 'All Subjects' || n.subject === subject) && (kind === 'All Sources' || (kind === 'Editorials' ? n.editorial : !n.editorial))), [subject, kind])

  function show(a: Article) {
    const next = Array.from(new Set([...read, a.id])); setRead(next)
    if (next.length >= 4) store.completeTarget('t-news')
    store.markActive(); setOpen(a)
  }

  if (open) return <Detail a={open} onBack={() => setOpen(null)} />

  return (
    <div className="page ca">
      <div className="ca-main">
        <div className="ca-tabs">
          <button className={tab === 'news' ? 'on' : ''} onClick={() => setTab('news')}>Daily News Analysis</button>
          <button className={tab === 'practice' ? 'on' : ''} onClick={() => setTab('practice')}>Practice</button>
        </div>

        {tab === 'practice' ? (
          <Card className="col" style={{ alignItems: 'flex-start' }}>
            <h3>Practice Prelims MCQs</h3>
            <p className="muted">Test yourself with questions that come with a trap and a memory hook.</p>
            <Link to="/practice/mcq" className="btn btn-accent">Practice now</Link>
          </Card>
        ) : (
          <>
            <div className="row between wrap">
              <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>Today’s News <span className="muted" style={{ fontSize: 'var(--fs-sm)', fontWeight: 400 }}>· {new Date().toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' })}</span></h3>
            </div>
            <div className="row wrap">
              <select className="select" style={{ width: 200 }} value={subject} onChange={(e) => setSubject(e.target.value)}>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
              <select className="select" style={{ width: 200 }} value={kind} onChange={(e) => setKind(e.target.value)}>{['All Sources', 'Editorials', 'News'].map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <div className="col" style={{ gap: 0 }}>
              {list.map((n) => (
                <button key={n.id} className="ca-item" onClick={() => show(n)}>
                  <span className="ca-thumb" data-s={n.subject}>{n.subject[0]}</span>
                  <span className="grow">
                    <span className="row wrap" style={{ gap: 6, marginBottom: 6 }}>
                      {n.editorial && <Badge tone="danger">★ Editorial</Badge>}
                      {n.tags.map((t) => <Badge key={t} tone="navy">{t}</Badge>)}
                      {n.prelims && <Badge tone="gold">Prelims</Badge>}
                    </span>
                    <b className="ca-title">{n.title}</b>
                    <span className="ca-sum">{n.summary}</span>
                    <span className="muted" style={{ fontSize: 11 }}>Source: {n.source}{read.includes(n.id) ? ' · ✓ Read' : ''}</span>
                  </span>
                  <ChevronRight size={16} className="muted" />
                </button>
              ))}
              {list.length === 0 && <p className="muted">No articles match these filters.</p>}
            </div>
            <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Sample articles for the demo. A live news feed can be connected later.</p>
          </>
        )}
      </div>

      <aside className="ca-rail">
        <Card tone="navy" className="col" style={{ gap: 10 }}>
          <b style={{ color: '#fff' }}>Attempt Today’s MCQs</b>
          <span style={{ color: '#b4c2d8', fontSize: 'var(--fs-xs)' }}>{mcqs} questions attempted so far</span>
          <Link to="/practice/mcq" className="btn btn-accent btn-sm" style={{ alignSelf: 'flex-start' }}>Practice Now</Link>
        </Card>
        <div><b style={{ fontSize: 'var(--fs-sm)' }}>Daily Progress</b></div>
        <Calendar />
      </aside>
    </div>
  )
}
