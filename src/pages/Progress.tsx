import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { Badge, Button, Card, Progress as Bar } from '../ui'
import { isPremium, streak, today, useStore } from '../lib/store'
import { totalLessonCount } from '../data/syllabus'
import { weakTopics } from '../lib/mistakes'
import { TESTS } from '../data/tests'

export default function ProgressPage() {
  const nav = useNavigate()
  const s = useStore((x) => x)
  const prem = isPremium(s)
  const [tab, setTab] = useState<'Overall' | 'Prelims' | 'Mains'>(s.user?.stage === 'Mains' ? 'Mains' : 'Overall')
  const acc = s.mcqAnswered ? Math.round((s.mcqCorrect / s.mcqAnswered) * 100) : 0
  const cov = Math.round((s.lessonsDone.length / Math.max(1, totalLessonCount())) * 100)
  const days = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (27 - i)); return d.toISOString().slice(0, 10) })
  const topics = Object.entries(s.topicStats).map(([n, v]) => ({ n, a: v.a, p: Math.round((v.c / v.a) * 100) })).sort((a, b) => a.p - b.p)
  const attempts = TESTS.filter((t) => s.testAttempts[t.id]).map((t) => ({ t, a: s.testAttempts[t.id] }))
  const evals = s.evaluations
  const avgM = evals.length ? Math.round((evals.reduce((a, e) => a + (e.result.marks / e.result.outOf) * 100, 0) / evals.length)) : 0
  const lock = (title: string, body: React.ReactNode) => prem ? body : (
    <Card className="col" style={{ alignItems: 'flex-start' }}><b>{title}</b><div style={{ filter: 'blur(4px)', pointerEvents: 'none', opacity: .6, width: '100%' }}>{body}</div><Button variant="accent" size="sm" onClick={() => nav('/plans')}><Lock size={14} /> Unlock with Premium</Button></Card>
  )

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div><h2>My Progress</h2><p className="muted">Descriptive coverage and accuracy. These are guidance, not rank predictions.</p></div>
      <div className="ca-tabs">{(['Overall', 'Prelims', 'Mains'] as const).map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>

      {tab === 'Overall' && <>
        <div className="grid grid-4">
          {[[streak(s.activeDays), 'Day streak'], [s.activeDays.length, 'Active days'], [`${cov}%`, 'Syllabus covered'], [`${(s.targetsDone[today()] ?? []).length}`, 'Targets done today']].map(([v, l]) => <Card key={l as string}><div className="stat"><span className="v">{v}</span><span className="l">{l}</span></div></Card>)}
        </div>
        <Card className="col"><b>Last 28 days</b><div className="row wrap" style={{ gap: 4 }}>{days.map((d) => <div key={d} title={d} style={{ width: 24, height: 24, borderRadius: 6, background: s.activeDays.includes(d) ? 'var(--gold-500)' : 'var(--surface-2)', border: '1px solid var(--border)' }} />)}</div></Card>
        <div className="grid grid-3">
          <Card><div className="stat"><span className="v">{s.lessonsDone.length}</span><span className="l">Lessons completed</span></div></Card>
          <Card><div className="stat"><span className="v">{s.watchedShorts.length}</span><span className="l">Shorts watched</span></div></Card>
          <Card><div className="stat"><span className="v">{s.mapQuiz.done}</span><span className="l">Map quiz questions</span></div></Card>
          <Card><div className="stat"><span className="v">{s.doubtsAsked}</span><span className="l">AI questions asked</span></div></Card>
          <Card><div className="stat"><span className="v">{s.interviews.length}</span><span className="l">Mock interviews</span></div></Card>
          <Card><div className="stat"><span className="v">{s.mistakes.filter((m) => m.status === 'Mastered').length}/{s.mistakes.length}</span><span className="l">Mistakes mastered</span></div></Card>
        </div>
      </>}

      {tab === 'Prelims' && <>
        <div className="grid grid-4">
          {[[s.mcqAnswered, 'MCQs attempted'], [`${acc}%`, 'Accuracy'], [attempts.length, 'Mock tests'], [s.mistakes.filter((m) => m.status !== 'Mastered' && m.next <= today()).length, 'Revision due']].map(([v, l]) => <Card key={l as string}><div className="stat"><span className="v">{v}</span><span className="l">{l}</span></div></Card>)}
        </div>
        {lock('Topic heatmap', <Card className="col"><b>Topic heatmap</b>{topics.length === 0 && <p className="muted">Practice some MCQs to build your heatmap.</p>}
          {topics.map((t) => <div key={t.n}><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>{t.n} <span className="muted">({t.a} answered)</span></span><b style={{ color: t.p >= 70 ? 'var(--success)' : t.p >= 45 ? 'var(--gold-700)' : 'var(--danger)' }}>{t.p}%</b></div><Bar value={t.p} tone={t.p >= 60 ? 'navy' : 'gold'} /></div>)}</Card>)}
        {lock('Weak-area engine', <Card className="col"><b>Next 3 actions</b>{weakTopics().slice(0, 3).map((w) => <div key={w.name} className="row between"><span>Revise {w.name}</span><Button size="sm" variant="secondary" onClick={() => nav('/daily-practice?mode=mistakes')}>Revise now</Button></div>)}{weakTopics().length === 0 && <p className="muted">No weak areas detected yet.</p>}</Card>)}
        <Card className="col"><b>Mock test scores</b>{attempts.length === 0 && <p className="muted">No mocks attempted yet.</p>}{attempts.map(({ t, a }) => <div key={t.id} className="row between"><span>{t.name}</span><Badge tone="gold">{a.score}/{a.max}</Badge></div>)}</Card>
      </>}

      {tab === 'Mains' && <>
        <div className="grid grid-4">
          {[[evals.length, 'Answers evaluated'], [`${avgM}%`, 'Average score'], [s.writingDays.length, 'Writing days'], [streak(s.writingDays), 'Writing streak']].map(([v, l]) => <Card key={l as string}><div className="stat"><span className="v">{v}</span><span className="l">{l}</span></div></Card>)}
        </div>
        {lock('Rubric trend', <Card className="col"><b>Rubric breakdown (average)</b>{evals.length === 0 && <p className="muted">Evaluate an answer to see your rubric trend.</p>}
          {Object.entries(evals.flatMap((e) => e.result.breakdown).reduce<Record<string, number[]>>((a, b) => { (a[b.label] ||= []).push((b.score / b.max) * 100); return a }, {})).map(([k, v]) => { const p = Math.round(v.reduce((x, y) => x + y, 0) / v.length); return <div key={k}><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>{k}</span><b>{p}%</b></div><Bar value={p} tone="navy" /></div> })}</Card>)}
        <Card className="col"><b>Recent scores</b>{evals.length === 0 && <p className="muted">Nothing yet.</p>}{evals.slice(0, 8).map((e) => <div key={e.id} className="row between"><span style={{ fontSize: 'var(--fs-sm)' }}>{e.paper} · {e.question.slice(0, 60)}…</span><Badge tone="gold">{e.result.marks}/{e.result.outOf}</Badge></div>)}</Card>
      </>}
    </div>
  )
}
