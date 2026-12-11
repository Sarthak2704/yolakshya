import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, Lightbulb, TriangleAlert } from 'lucide-react'
import { Badge, Button, Card, Progress } from '../ui'
import { bankFor, type McqSet } from '../data/tests'
import { spend } from '../lib/access'
import { recordMistake, reviewMistake, trackAnswer } from '../lib/mistakes'
import { store, useStore } from '../lib/store'

const TITLES: Record<McqSet, string> = { mcq: 'Topic-wise MCQs', pyq: 'Past Papers (PYQs)', news: 'Current Affairs Questions', ncert: 'NCERT Questions', csat: 'CSAT Practice' }

export default function McqRunner() {
  const [sp] = useSearchParams()
  const set = (sp.get('set') as McqSet) || 'mcq'
  const bank = useMemo(() => bankFor(set), [set])
  const groups = useMemo(() => Array.from(new Set(bank.map((m) => (set === 'csat' ? m.topic ?? m.subject : m.subject)))), [bank, set])
  const [subject, setSubject] = useState<string>(sp.get('subject') ?? 'All')
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [session, setSession] = useState(0)
  const [guess, setGuess] = useState(false)
  const [t0, setT0] = useState(Date.now())

  const list = useMemo(() => bank.filter((m) => subject === 'All' || (set === 'csat' ? m.topic : m.subject) === subject), [bank, subject, set])
  const q = list[idx % Math.max(list.length, 1)]

  function choose(i: number) {
    if (picked !== null || !q) return
    if (set === 'news' && !spend('newsMcq')) return
    setPicked(i)
    trackAnswer(q, i === q.answer)
    if (i !== q.answer || guess) recordMistake(q, i, TITLES[set], { ms: Date.now() - t0, guessed: guess && i !== q.answer })
    else if (store.get().mistakes.some((m) => m.qid === q.id)) reviewMistake(q.id, true)
    setGuess(false)
    setSession((n) => n + 1)
    const s = store.get()
    store.set({ mcqAnswered: s.mcqAnswered + 1, mcqCorrect: s.mcqCorrect + (i === q.answer ? 1 : 0) })
    if (store.get().mcqAnswered >= 5) store.completeTarget('t-mcq')
  }
  function next() { setPicked(null); setT0(Date.now()); setIdx((i) => i + 1) }
  function pickSubject(s: string) { setSubject(s); setIdx(0); setPicked(null) }

  return (
    <div className="page">
      <div className="row between wrap">
        <div><h2>{TITLES[set]}</h2><p className="muted">Learn the trap and the memory hook behind every question. Wrong answers go to your Mistake Notebook automatically.</p></div>
        <Badge tone="gold">{session} answered this session</Badge>
      </div>

      <div className="row wrap" style={{ gap: 8 }}>
        {['All', ...groups].map((s) => (
          <button key={s} onClick={() => pickSubject(s)} className={`badge ${subject === s ? 'badge-navy' : ''}`} style={{ border: 0, padding: '8px 14px', fontSize: 'var(--fs-sm)' }}>{s}</button>
        ))}
      </div>

      {set === 'pyq' && bank.length < 5 && <p className="callout callout-info">The PYQ bank is still being added. More past-paper questions will appear here.</p>}
      {q ? (
        <Card style={{ padding: 28 }}>
          <div className="row between" style={{ marginBottom: 12 }}>
            <div className="row"><Badge tone="navy">{q.subject}</Badge>{q.year && <Badge>{q.year}</Badge>}</div>
            <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Q {(idx % list.length) + 1} / {list.length}</span>
          </div>
          <Progress value={(((idx % list.length) + 1) / list.length) * 100} tone="navy" />
          <h3 style={{ margin: '20px 0', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--fs-lg)', lineHeight: 1.5 }}>{q.q}</h3>

          <div className="col">
            {q.options.map((o, i) => {
              const state = picked === null ? '' : i === q.answer ? 'correct' : i === picked ? 'wrong' : ''
              return (
                <button key={i} className={`option ${state}`} onClick={() => choose(i)} disabled={picked !== null && state === ''}>
                  {picked !== null && <span className="bar" style={{ width: `${q.crowd[i]}%` }} />}
                  <span className="letter">{String.fromCharCode(65 + i)}</span>
                  <span className="grow">{o}</span>
                  {picked !== null && <b style={{ fontSize: 'var(--fs-sm)' }}>{q.crowd[i]}%</b>}
                </button>
              )
            })}
          </div>

          {picked === null && <label className="row muted" style={{ marginTop: 14, fontSize: 'var(--fs-sm)' }}><input type="checkbox" checked={guess} onChange={(e) => setGuess(e.target.checked)} /> I’m guessing (adds it to my notebook even if correct)</label>}

          {picked !== null && (
            <div className="col" style={{ marginTop: 20 }}>
              <div className="callout callout-info"><b>Explanation</b>{q.explanation}</div>
              <div className="callout callout-trap"><b><TriangleAlert size={12} style={{ verticalAlign: -1 }} /> Trap</b>{q.trap}</div>
              <div className="callout callout-hook"><b><Lightbulb size={12} style={{ verticalAlign: -1 }} /> Memory hook</b>{q.hook}</div>
              <Button onClick={next} style={{ alignSelf: 'flex-end' }}>Next question <ArrowRight size={16} /></Button>
            </div>
          )}
        </Card>
      ) : <Card>No questions for this subject yet.</Card>}
    </div>
  )
}
