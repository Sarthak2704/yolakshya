import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { MARKS_PER_Q, getTest, questionsOf, testMax } from '../data/tests'
import { spend, useAllowance } from '../lib/access'
import { store, useStore } from '../lib/store'
import { recordMistake, trackAnswer } from '../lib/mistakes'
import { nickFor, standing } from '../lib/rank'

export default function TestRunner() {
  const allow = useAllowance('test')
  const { tid } = useParams()
  const test = getTest(tid)
  const nav = useNavigate()
  const qs = useMemo(() => (test ? questionsOf(test) : []), [test])
  const [stage, setStage] = useState<'intro' | 'live' | 'done'>('intro')
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<Record<number, number>>({})
  const [left, setLeft] = useState(test ? test.mins * 60 : 0)
  const submitted = useRef(false)
  const lb = useStore((s) => s.leaderboard)
  const att = useStore((s) => s.testAttempts[test?.id ?? ''])

  useEffect(() => {
    if (stage !== 'live') return
    const t = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => clearInterval(t)
  }, [stage])
  useEffect(() => { if (stage === 'live' && left <= 0) submit() }, [left, stage]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!test) return <Navigate to="/tests" replace />
  const per = MARKS_PER_Q[test.type]
  const neg = Math.round((per / 3) * 100) / 100

  function start() { if (!spend('test', test!.name)) return; setStage('live') }
  const tally = () => {
    let correct = 0, wrong = 0
    qs.forEach((q, k) => { if (ans[k] !== undefined) trackAnswer(q, ans[k] === q.answer) })
    qs.forEach((q, k) => { if (ans[k] === undefined) return; if (ans[k] === q.answer) correct++; else wrong++ })
    return { correct, wrong, score: Math.round((correct * per - wrong * neg) * 100) / 100 }
  }
  function submit() {
    if (submitted.current) return
    submitted.current = true
    const { correct, score } = tally()
    const ranked = test!.kind === 'series' && !store.get().testAttempts[test!.id]
    qs.forEach((q, k) => { if (ans[k] === undefined) recordMistake(q, null, test!.name); else if (ans[k] !== q.answer) recordMistake(q, ans[k], test!.name, { late: k >= qs.length * 0.8 }) })
    store.set((s) => ({
      testAttempts: { ...s.testAttempts, [test!.id]: { score, max: testMax(test!), correct, total: qs.length, at: new Date().toISOString(), ranked } },
      mcqAnswered: s.mcqAnswered + Object.keys(ans).length,
      mcqCorrect: s.mcqCorrect + correct,
    }))
    setStage('done')
  }

  if (stage === 'intro') {
    return (
      <div className="page" style={{ maxWidth: 640 }}>
        <Card className="col" style={{ padding: 28 }}>
          <Badge tone="navy">{test.type}</Badge>
          <h2>{test.name}</h2>
          <p className="muted">{test.topics}</p>
          <div className="grid grid-3" style={{ gap: 12 }}>
            {[[qs.length, 'Questions'], [testMax(test), 'Max marks'], [`${test.mins} min`, 'Time']].map(([v, l]) => <div key={l as string} className="card"><div className="stat"><span className="v">{v}</span><span className="l">{l}</span></div></div>)}
          </div>
          <div className="callout callout-info">+{per} for each correct answer, −{neg} for each wrong answer, 0 if unanswered. The test submits automatically when time is up.</div>
          <div className="row"><Button variant="accent" size="lg" cost={allow} onClick={start}>Start test</Button><Button variant="ghost" onClick={() => nav('/tests')}>Back</Button></div>
        </Card>
      </div>
    )
  }

  if (stage === 'done') {
    const { correct, wrong, score } = tally()
    return (
      <div className="page" style={{ maxWidth: 760 }}>
        <Card tone="navy" className="row between wrap" style={{ padding: 28 }}>
          <div><div style={{ color: '#b4c2d8' }}>Your score</div><h1 style={{ color: '#fff' }}>{score} <small style={{ fontSize: 'var(--fs-lg)', color: '#b4c2d8' }}>/ {testMax(test)}</small></h1></div>
          <div className="row" style={{ gap: 24, color: '#fff' }}>
            <div className="stat"><span className="v" style={{ color: '#fff' }}>{correct}</span><span className="l" style={{ color: '#b4c2d8' }}>Correct</span></div>
            <div className="stat"><span className="v" style={{ color: '#fff' }}>{wrong}</span><span className="l" style={{ color: '#b4c2d8' }}>Wrong</span></div>
            <div className="stat"><span className="v" style={{ color: '#fff' }}>{qs.length - correct - wrong}</span><span className="l" style={{ color: '#b4c2d8' }}>Skipped</span></div>
          </div>
        </Card>
        {att?.ranked ? (() => { const st = standing(test.id, testMax(test), score); const mx = Math.max(...st.bins, 1); return (
          <Card className="col"><b>Ranking (demo cohort of {st.total.toLocaleString()} test-takers)</b>
            <div className="grid grid-3" style={{ gap: 12 }}>{[[`#${st.rank}`, 'Rank'], [`${st.percentile}%`, 'Percentile'], [st.avg, 'Cohort average']].map(([v, l]) => <div key={l as string} className="card"><div className="stat"><span className="v">{v}</span><span className="l">{l}</span></div></div>)}</div>
            <div className="row" style={{ alignItems: 'flex-end', height: 90, gap: 4 }}>{st.bins.map((b, i) => <div key={i} title={`${b} users`} style={{ flex: 1, height: `${(b / mx) * 100}%`, minHeight: 3, background: Math.floor((score / testMax(test)) * 10) === i ? 'var(--gold-500)' : 'var(--navy-200, #c9d3e3)', borderRadius: 3 }} />)}</div>
            <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Score distribution. Your bar is gold. Top score {st.top}. Ranks are provisional until the test window closes. Demo cohort is simulated.</div>
            <label className="row" style={{ fontSize: 'var(--fs-sm)' }}><input type="checkbox" checked={lb.optIn} onChange={(e) => store.set({ leaderboard: { ...lb, optIn: e.target.checked, nick: lb.nick || 'Aspirant' + Math.floor(100 + Math.random() * 900) } })} /> Show me on the public leaderboard by nickname only{lb.optIn ? ` (${lb.nick})` : ''}</label>
            {lb.optIn && <div className="col" style={{ gap: 4 }}>{st.cohort.slice(0, 5).map((c, i) => <div key={i} className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>{i + 1}. {nickFor(i)}</span><b>{c}</b></div>)}<div className="row between" style={{ fontSize: 'var(--fs-sm)', color: 'var(--gold-700)' }}><span>#{st.rank}. {lb.nick} (you)</span><b>{score}</b></div></div>}
          </Card>) })() : <div className="callout callout-info">{test.kind === 'series' ? 'Practice attempt: only your first attempt is ranked.' : 'Class tests are not ranked. Ranked mocks are in the Test Series tab.'}</div>}
        {qs.map((q, k) => {
          const mine = ans[k]
          return (
            <Card key={q.id} className="col">
              <div className="row between"><b>Q{k + 1}. {q.q}</b><Badge tone={mine === undefined ? undefined : mine === q.answer ? 'success' : 'danger'}>{mine === undefined ? 'Skipped' : mine === q.answer ? 'Correct' : 'Wrong'}</Badge></div>
              <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Your answer: {mine === undefined ? '—' : q.options[mine]} · Correct: <b style={{ color: 'var(--success)' }}>{q.options[q.answer]}</b></div>
              <div className="callout callout-info"><b>Explanation</b>{q.explanation}</div>
              <div className="callout callout-trap"><b>Trap</b>{q.trap}</div>
            </Card>
          )
        })}
        <div className="row"><Button onClick={() => nav('/tests')}>Back to tests</Button><Button variant="secondary" onClick={() => nav(0)}>Reattempt</Button></div>
      </div>
    )
  }

  const q = qs[i]
  const mm = String(Math.max(0, Math.floor(left / 60))).padStart(2, '0'), ss = String(Math.max(0, left % 60)).padStart(2, '0')
  return (
    <div className="page" style={{ maxWidth: 820 }}>
      <div className="row between"><b>{test.name}</b><span className={`badge ${left < 60 ? 'badge-danger' : 'badge-navy'}`}><Clock size={12} /> {mm}:{ss}</span></div>
      <div className="row wrap" style={{ gap: 6 }}>
        {qs.map((_, k) => <button key={k} onClick={() => setI(k)} className={`qdot ${k === i ? 'cur' : ''} ${ans[k] !== undefined ? 'ans' : ''}`}>{k + 1}</button>)}
      </div>
      <Card style={{ padding: 28 }}>
        <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Question {i + 1} of {qs.length}</div>
        <h3 style={{ margin: '10px 0 18px', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--fs-lg)', lineHeight: 1.5 }}>{q.q}</h3>
        <div className="col">
          {q.options.map((o, k) => (
            <button key={k} className="option" style={{ borderColor: ans[i] === k ? 'var(--gold-500)' : undefined, background: ans[i] === k ? 'var(--gold-50)' : undefined }} onClick={() => setAns((a) => ({ ...a, [i]: k }))}>
              <span className="letter">{String.fromCharCode(65 + k)}</span><span className="grow">{o}</span>
            </button>
          ))}
        </div>
        <div className="row between" style={{ marginTop: 20 }}>
          <div className="row">
            <Button variant="secondary" disabled={i === 0} onClick={() => setI(i - 1)}>Previous</Button>
            {ans[i] !== undefined && <Button variant="ghost" onClick={() => setAns((a) => { const n = { ...a }; delete n[i]; return n })}>Clear</Button>}
          </div>
          {i < qs.length - 1 ? <Button onClick={() => setI(i + 1)}>Next</Button> : <Button variant="accent" onClick={submit}>Submit test</Button>}
        </div>
      </Card>
      {i < qs.length - 1 && <div className="row" style={{ justifyContent: 'flex-end' }}><Button variant="ghost" size="sm" onClick={() => { if (confirm('Submit the test now?')) submit() }}>Submit early</Button></div>}
    </div>
  )
}
