import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ChevronDown, Loader2, Search, Upload, Wand2, Zap } from 'lucide-react'
import { Badge, Button, Card, Field } from '../ui'
import { MAINS_BANK } from '../data/tests'
import { evaluateMains, type MainsResult } from '../lib/ai'
import { gate, spend, useAllowance } from '../lib/access'
import { isPremium, store, useStore } from '../lib/store'
import { useNavigate } from 'react-router-dom'

export function ResultCard({ result }: { result: MainsResult }) {
  return (
    <div className="col">
      <div className="row" style={{ gap: 20 }}>
        <div className="score-ring" style={{ ['--p' as string]: (result.marks / result.outOf) * 100 }}><span>{result.marks}/{result.outOf}</span></div>
        <div className="grow col" style={{ gap: 6 }}>
          {result.breakdown.map((b) => (
            <div key={b.label}><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><b>{b.label}</b><span>{b.score}/{b.max}</span></div><div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>{b.note}</div></div>
          ))}
        </div>
      </div>
      <div className="callout callout-info"><b>Strengths</b>{result.strengths.map((s) => <div key={s} className="row" style={{ alignItems: 'flex-start', gap: 6 }}><CheckCircle2 size={14} style={{ marginTop: 3, flex: 'none' }} />{s}</div>)}</div>
      <div className="callout callout-hook"><b>To improve</b>{result.improvements.map((s) => <div key={s}>• {s}</div>)}</div>
      <div className="callout" style={{ background: 'var(--surface-2)', whiteSpace: 'pre-wrap' }}><b>Model answer outline</b>{result.modelAnswer}</div>
    </div>
  )
}

export default function Mains() {
  const loc = useLocation()
  const preset = (loc.state as { qid?: string } | null)?.qid
  const nav = useNavigate()
  const allow = useAllowance('mains')
  const prem = useStore(isPremium)
  const history = useStore((s) => s.evaluations)
  const [view, setView] = useState<'home' | 'write'>(preset ? 'write' : 'home')
  const [qi, setQi] = useState(Math.max(0, MAINS_BANK.findIndex((m) => m.id === preset)))
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<MainsResult | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const q = MAINS_BANK[qi]
  const wc = answer.trim() ? answer.trim().split(/\s+/).length : 0

  async function evaluate() {
    if (wc < 10) return
    if (!spend('mains', `Mains evaluation · ${q.paper}`)) return
    setBusy(true); setResult(null)
    const r = await evaluateMains(q.q, answer, q.marks > 25 ? 25 : q.marks, q.words)
    setResult(r); setBusy(false)
    store.set((s) => ({
      mainsEvaluated: s.mainsEvaluated + 1,
      evaluations: [{ id: crypto.randomUUID(), question: q.q, paper: q.paper, answer, at: new Date().toISOString(), result: r }, ...s.evaluations].slice(0, 50),
    }))
    store.completeTarget('t-mains')
  }
  function pick(i: number) { setQi(i); setAnswer(''); setResult(null) }

  const rail = (
    <aside className="ca-rail">
      <Card tone="gold" className="col">
        <b>{prem ? 'Premium active' : 'Free plan'}</b>
        <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Answer evaluation: <b>{allow}</b>. Premium gives unlimited evaluations and handwritten upload.</div>
        {!prem && <button className="btn btn-primary btn-block" onClick={() => nav('/plans')}>Upgrade to Premium</button>}
      </Card>
      <Card className="col">
        <Badge tone="gold">{history.length} evaluated</Badge>
        <b>Track your improvement</b>
        <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Every evaluation is saved here so you can compare answers over time.</p>
      </Card>
    </aside>
  )

  if (view === 'home') {
    return (
      <div className="page ca">
        <div className="ca-main">
          <div className="eval-hero">
            <span className="kicker"><Zap size={14} /> Write answers like AIR 1</span>
            <h1>Evaluate your <span className="grad">Mains Answers</span></h1>
            <p className="muted">Get marks, structured feedback and a model answer outline in about a minute.</p>
            <div className="row wrap"><Button variant="primary" size="lg" onClick={() => setView('write')}><Wand2 size={18} /> Evaluate Now</Button><Button variant="secondary" size="lg" onClick={() => gate('mains', 'Handwritten answer upload (photo or PDF) is a Premium feature.')}><Upload size={16} /> Upload handwritten</Button></div>
          </div>
          <hr className="hr" />
          {history.length === 0 ? (
            <div className="empty"><Search size={40} strokeWidth={1.3} /><b>No Evaluations Yet</b><span className="muted">Write an answer to improve your writing skills</span></div>
          ) : (
            <div className="col">
              <h3>Your evaluations</h3>
              {history.map((h) => (
                <Card key={h.id} className="col">
                  <button className="hist-row" onClick={() => setOpenId(openId === h.id ? null : h.id)}>
                    <span className="grow" style={{ textAlign: 'left' }}><Badge tone="navy">{h.paper}</Badge><b style={{ display: 'block', margin: '6px 0 2px', fontWeight: 500 }}>{h.question}</b><small className="muted">{new Date(h.at).toLocaleString()}</small></span>
                    <span className="hist-score">{h.result.marks}<small>/{h.result.outOf}</small></span>
                    <ChevronDown size={16} style={{ transform: openId === h.id ? 'rotate(180deg)' : undefined }} />
                  </button>
                  {openId === h.id && <ResultCard result={h.result} />}
                </Card>
              ))}
            </div>
          )}
        </div>
        {rail}
      </div>
    )
  }

  return (
    <div className="page ca">
      <div className="ca-main">
        <div className="row"><Button variant="ghost" size="sm" onClick={() => setView('home')}><ArrowLeft size={16} /> Back</Button><h2>Write your answer</h2></div>
        <Card>
          <div className="row wrap"><Badge tone="navy">{q.paper}</Badge><Badge>{q.subject}</Badge><Badge>{q.marks} marks · {q.words} words</Badge></div>
          <h3 style={{ margin: '12px 0 16px', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--fs-lg)' }}>{q.q}</h3>
          <Field label="Your answer">
            <textarea className="textarea" placeholder="Start with a definition or context, develop 3–4 points with examples, end with a way forward…" value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </Field>
          <div className="row between" style={{ marginTop: 12 }}>
            <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{wc} / {q.words} words</span>
            <Button variant="accent" cost={allow} disabled={busy || wc < 10} onClick={evaluate}>
              {busy ? <><Loader2 size={16} className="spin" /> Evaluating…</> : <><Wand2 size={16} /> Evaluate answer</>}
            </Button>
          </div>
          <style>{`.spin{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}`}</style>
        </Card>
        {busy && <Card className="col">{['Reading your answer', 'Checking structure and keywords', 'Marking against UPSC standard'].map((t) => <div key={t} className="row muted"><Loader2 size={14} className="spin" />{t}</div>)}</Card>}
        {result && <Card><ResultCard result={result} /></Card>}
      </div>
      <aside className="ca-rail">
        <Card>
          <h4>Choose a question</h4>
          <div className="col" style={{ marginTop: 12, gap: 6, maxHeight: 420, overflow: 'auto' }}>
            {MAINS_BANK.map((m, i) => (
              <button key={m.id} onClick={() => pick(i)} className="option" style={{ borderColor: i === qi ? 'var(--gold-500)' : undefined, background: i === qi ? 'var(--gold-50)' : undefined }}>
                <span className="grow"><b style={{ fontSize: 'var(--fs-xs)' }} className="muted">{m.paper} · {m.marks}m</b><div style={{ fontSize: 'var(--fs-sm)' }}>{m.q}</div></span>
              </button>
            ))}
          </div>
        </Card>
      </aside>
    </div>
  )
}
