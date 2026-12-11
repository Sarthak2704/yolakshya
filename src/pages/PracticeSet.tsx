import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Lightbulb, TriangleAlert } from 'lucide-react'
import { Badge, Button, Card, Progress } from '../ui'
import { store, today } from '../lib/store'
import { buildDailySet, recordMistake, reviewMistake, trackAnswer } from '../lib/mistakes'

const KIND = { due: 'Revision (past mistake)', weak: 'Weak topic', path: 'From your path', strong: 'Challenge' } as const

export default function PracticeSet() {
  const nav = useNavigate()
  const [sp] = useSearchParams()
  const mode = (sp.get('mode') as 'daily' | 'mistakes' | 'personal') ?? 'daily'
  const items = useMemo(() => buildDailySet(10, mode), [mode])
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [right, setRight] = useState(0)
  const [done, setDone] = useState(false)
  const title = { daily: 'Daily Practice', mistakes: 'Revise my mistakes', personal: 'Personalised test' }[mode]

  if (items.length === 0) return <div className="page"><div className="empty"><b>Nothing to practise yet</b><span className="muted">Answer some questions first so we can build your set.</span><Button onClick={() => nav('/practice')}>Go to GS Practice</Button></div></div>

  function choose(k: number) {
    if (picked !== null) return
    const { q } = items[i]
    setPicked(k)
    const ok = k === q.answer
    trackAnswer(q, ok)
    if (ok) setRight((n) => n + 1)
    const had = store.get().mistakes.some((m) => m.qid === q.id)
    if (had) reviewMistake(q.id, ok)
    else if (!ok) recordMistake(q, k, title)
    store.set((s) => ({ mcqAnswered: s.mcqAnswered + 1, mcqCorrect: s.mcqCorrect + (ok ? 1 : 0) }))
  }
  function next() {
    if (i + 1 >= items.length) {
      setDone(true)
      if (mode === 'daily') { store.set((s) => ({ practiceDone: { ...s.practiceDone, [today()]: right } })); store.completeTarget('t-daily') }
      store.markActive()
      return
    }
    setI(i + 1); setPicked(null)
  }

  if (done) return (
    <div className="page" style={{ maxWidth: 560 }}><Card className="col" style={{ padding: 28, textAlign: 'center' }}>
      <h2>{title} complete</h2><h1>{right} / {items.length}</h1>
      <p className="muted">Mistakes you got right are rescheduled; wrong ones come back tomorrow.</p>
      <div className="row" style={{ justifyContent: 'center' }}><Button onClick={() => nav('/mistakes')}>Open notebook</Button><Button variant="secondary" onClick={() => nav('/')}>Home</Button></div>
    </Card></div>
  )

  const { q, kind } = items[i]
  return (
    <div className="page" style={{ maxWidth: 760 }}>
      <div className="row between"><h2>{title}</h2><Badge tone="gold">{KIND[kind]}</Badge></div>
      <Progress value={(i / items.length) * 100} />
      <Card style={{ padding: 28 }}>
        <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Question {i + 1} of {items.length} · {q.subject}</div>
        <h3 style={{ margin: '10px 0 18px', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--fs-lg)', lineHeight: 1.5 }}>{q.q}</h3>
        <div className="col">
          {q.options.map((o, k) => {
            const st = picked === null ? '' : k === q.answer ? 'correct' : k === picked ? 'wrong' : ''
            return <button key={k} className={`option ${st}`} onClick={() => choose(k)}><span className="letter">{String.fromCharCode(65 + k)}</span><span className="grow">{o}</span></button>
          })}
        </div>
        {picked !== null && <div className="col" style={{ marginTop: 18 }}>
          <div className="callout callout-info"><b>Explanation</b>{q.explanation}</div>
          <div className="callout callout-trap"><b><TriangleAlert size={12} style={{ verticalAlign: -1 }} /> Trap</b>{q.trap}</div>
          <div className="callout callout-hook"><b><Lightbulb size={12} style={{ verticalAlign: -1 }} /> Memory hook</b>{q.hook}</div>
          <Button onClick={next}>{i + 1 >= items.length ? 'Finish' : 'Next'}</Button>
        </div>}
      </Card>
    </div>
  )
}
