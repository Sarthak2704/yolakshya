import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flame, Loader2, Share2, Snowflake, Timer } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { MAINS_BANK, type MainsQ } from '../data/tests'
import { evaluateMains, type MainsResult } from '../lib/ai'
import { spend, useAllowance } from '../lib/access'
import { store, today, useStore } from '../lib/store'
import { ResultCard } from './Mains'

const ORDER: MainsQ['paper'][] = ['Essay', 'GS 1', 'GS 2', 'GS 3', 'GS 4', 'GS 1', 'GS 2']
const dayStr = (off: number) => { const d = new Date(); d.setDate(d.getDate() + off); return d.toISOString().slice(0, 10) }
function writingStreak(days: string[], freezes: Record<string, number>) {
  const set = new Set(days); let n = 0; let d = 0; let skipped = 0
  if (!set.has(dayStr(0))) d = -1
  for (;;) {
    const ds = dayStr(d)
    if (set.has(ds)) { n++; d-- } else if (freezes[ds] && skipped < 1) { d--; skipped++ } else break
    if (n > 400) break
  }
  return n
}

export default function Writing() {
  const nav = useNavigate()
  const days = useStore((s) => s.writingDays)
  const freezes = useStore((s) => s.freezesUsed)
  const evals = useStore((s) => s.evaluations)
  const shared = useStore((s) => s.sharedEvals)
  const allow = useAllowance('mains')
  const paper = ORDER[new Date().getDay()]
  const pool = MAINS_BANK.filter((m) => m.paper === paper)
  const q = pool[(Math.floor(Date.now() / 86400000)) % Math.max(1, pool.length)] ?? MAINS_BANK[0]
  const mins = q.marks >= 15 ? 12 : q.marks <= 10 ? 7 : 20
  const [text, setText] = useState('')
  const [left, setLeft] = useState(mins * 60)
  const [run, setRun] = useState(false)
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<MainsResult | null>(null)
  const [id, setId] = useState('')
  const doneToday = days.includes(today())
  const wc = text.trim() ? text.trim().split(/\s+/).length : 0
  const ref = useRef(0)
  useEffect(() => { if (!run) return; const t = setInterval(() => setLeft((l) => l - 1), 1000); return () => clearInterval(t) }, [run])
  const st = writingStreak(days, freezes)
  const week = evals.filter((e) => Date.now() - new Date(e.at).getTime() < 7 * 86400000)
  const avg = week.length ? Math.round((week.reduce((a, e) => a + (e.result.marks / e.result.outOf) * 10, 0) / week.length) * 10) / 10 : 0
  const cal = useMemo(() => Array.from({ length: 14 }, (_, i) => dayStr(i - 13)), [])
  const monthKey = today().slice(0, 7)
  const freezesThisMonth = Object.keys(freezes).filter((k) => k.startsWith(monthKey)).length
  void ref

  async function submit() {
    if (wc < 10) return
    const firstToday = !doneToday
    if (!firstToday && !spend('mains')) return
    setBusy(true); setRun(false)
    const r = await evaluateMains(q.q, text, q.marks > 25 ? 25 : q.marks, q.words)
    setRes(r); setBusy(false)
    const eid = crypto.randomUUID(); setId(eid)
    store.set((s) => ({
      mainsEvaluated: s.mainsEvaluated + 1, writingDays: s.writingDays.includes(today()) ? s.writingDays : [...s.writingDays, today()],
      evaluations: [{ id: eid, question: q.q, paper: q.paper, answer: text, at: new Date().toISOString(), result: r }, ...s.evaluations].slice(0, 50),
    }))
    store.completeTarget('t-mains'); store.markActive()
  }
  function freeze() {
    if (freezesThisMonth >= 2) { alert('You have used both streak freezes this month.'); return }
    store.set((s) => ({ freezesUsed: { ...s.freezesUsed, [dayStr(-1)]: 1 } }))
  }

  const mm = String(Math.max(0, Math.floor(left / 60))).padStart(2, '0'), ss = String(Math.max(0, left % 60)).padStart(2, '0')
  return (
    <div className="page ca">
      <div className="ca-main">
        <div className="row between wrap"><div><h2>Daily Answer Writing</h2><p className="muted">One question a day. Your first evaluation each day is free.</p></div><Badge tone="gold"><Flame size={12} /> {st} day streak</Badge></div>
        <Card>
          <div className="row between wrap"><div className="row wrap"><Badge tone="navy">{q.paper}</Badge><Badge>{q.subject}</Badge><Badge>{q.marks} marks · {q.words} words</Badge></div>
            <span className={`badge ${left < 60 && run ? 'badge-danger' : 'badge-navy'}`}><Timer size={12} /> {mm}:{ss}</span></div>
          <h3 style={{ margin: '12px 0', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--fs-lg)' }}>{q.q}</h3>
          <textarea className="textarea" placeholder="Write your answer. The timer starts when you begin typing…" value={text} onChange={(e) => { setText(e.target.value); if (!run && !res) setRun(true) }} />
          <div className="row between" style={{ marginTop: 12 }}>
            <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{wc} / {q.words} words · {doneToday ? `next evaluation: ${allow}` : 'first evaluation today is free'}</span>
            <Button variant="accent" disabled={busy || wc < 10} onClick={submit}>{busy ? <><Loader2 size={16} /> Evaluating…</> : 'Submit for evaluation'}</Button>
          </div>
        </Card>
        {res && <Card className="col"><ResultCard result={res} />
          <div className="row"><Button variant="secondary" size="sm" disabled={shared.includes(id)} onClick={() => { store.set((s) => ({ sharedEvals: [...s.sharedEvals, id] })); alert('Shared anonymously for peer review (demo).') }}><Share2 size={14} /> {shared.includes(id) ? 'Shared for peer review' : 'Share for peer review'}</Button><Button variant="ghost" size="sm" onClick={() => nav('/community')}>See community</Button></div></Card>}
      </div>
      <aside className="ca-rail">
        <Card className="col"><b>Last 14 days</b>
          <div className="row wrap" style={{ gap: 4 }}>{cal.map((d) => <div key={d} title={d} className="check" style={{ width: 22, height: 22, fontSize: 10, background: days.includes(d) ? 'var(--gold-500)' : freezes[d] ? 'var(--navy-100)' : 'transparent', borderColor: 'var(--border-strong)', color: '#fff' }}>{days.includes(d) ? '✓' : freezes[d] ? '❄' : ''}</div>)}</div>
          <Button size="sm" variant="secondary" onClick={freeze} disabled={days.includes(dayStr(-1)) || !!freezes[dayStr(-1)]}><Snowflake size={14} /> Use streak freeze ({2 - freezesThisMonth} left)</Button>
        </Card>
        <Card className="col"><b>Weekly review</b>
          <div className="stat"><span className="v">{week.length}</span><span className="l">answers this week</span></div>
          <div className="stat"><span className="v">{avg}/10</span><span className="l">average score</span></div>
          <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{week.length ? 'Goal for next week: add one real example in every answer and finish with a clear way forward.' : 'Write your first answer to see your weekly review.'}</p>
        </Card>
        <Card className="col"><b>Quick framework</b><p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Intro: define + context. Body: social, economic, political, ethical, environmental dimensions with examples. Conclusion: balanced way forward.</p></Card>
      </aside>
    </div>
  )
}
