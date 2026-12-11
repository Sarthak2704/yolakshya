import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lightbulb, Sparkles, Wand2 } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { store, today, useStore, type Mistake } from '../lib/store'
import { gate, useAllowance } from '../lib/access'
import { dueMistakes, insights, weakTopics } from '../lib/mistakes'

const TYPES: Mistake['type'][] = ['Knowledge gap', 'Concept confusion', 'Careless / misread', 'Time pressure', 'Guess', 'Skipped']

export default function Mistakes() {
  const nav = useNavigate()
  const ms = useStore((s) => s.mistakes)
  const [status, setStatus] = useState('All')
  const [type, setType] = useState('All')
  const [subj, setSubj] = useState('All')
  const personal = useAllowance('personalTest')
  const subjects = useMemo(() => Array.from(new Set(ms.map((m) => m.subject))), [ms])
  const list = ms.filter((m) => (status === 'All' || m.status === status) && (type === 'All' || m.type === type) && (subj === 'All' || m.subject === subj))
  const due = ms.filter((m) => m.status !== 'Mastered' && m.next <= today()).length
  const tips = insights()
  void dueMistakes

  function personalised() { if (gate('personalTest', 'Personalised tests are a Premium feature.')) nav('/daily-practice?mode=personal') }
  const setNote = (id: string, note: string) => store.set((s) => ({ mistakes: s.mistakes.map((m) => (m.id === id ? { ...m, note } : m)) }))
  const setType_ = (id: string, t: Mistake['type']) => store.set((s) => ({ mistakes: s.mistakes.map((m) => (m.id === id ? { ...m, type: t } : m)) }))

  return (
    <div className="page ca">
      <div className="ca-main">
        <div><h2>Mistake Notebook</h2><p className="muted">Every wrong, skipped or guessed question is saved here and brought back at the right time.</p></div>
        <div className="grid grid-3">
          <Card><div className="stat"><span className="v">{ms.length}</span><span className="l">Total mistakes</span></div></Card>
          <Card><div className="stat"><span className="v">{due}</span><span className="l">Due today</span></div></Card>
          <Card><div className="stat"><span className="v">{ms.filter((m) => m.status === 'Mastered').length}</span><span className="l">Mastered</span></div></Card>
        </div>
        <div className="row wrap">
          <Button variant="accent" onClick={() => nav('/daily-practice?mode=mistakes')} disabled={ms.filter((m) => m.status !== 'Mastered').length === 0}>Revise my mistakes</Button>
          <Button variant="secondary" cost={personal} onClick={personalised}><Wand2 size={16} /> Personalised test</Button>
        </div>
        <div className="row wrap">
          <select className="select" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}>{['All', 'Open', 'Revising', 'Mastered'].map((x) => <option key={x}>{x}</option>)}</select>
          <select className="select" style={{ width: 'auto' }} value={type} onChange={(e) => setType(e.target.value)}><option>All</option>{TYPES.map((x) => <option key={x}>{x}</option>)}</select>
          <select className="select" style={{ width: 'auto' }} value={subj} onChange={(e) => setSubj(e.target.value)}><option>All</option>{subjects.map((x) => <option key={x}>{x}</option>)}</select>
        </div>
        {ms.length === 0 && <div className="empty"><Lightbulb size={40} strokeWidth={1.3} /><b>No mistakes yet</b><span className="muted">Practice some MCQs. Wrong answers will appear here automatically.</span><Button onClick={() => nav('/practice')}>Start practice</Button></div>}
        {list.map((m) => (
          <Card key={m.id} className="col">
            <div className="row between wrap"><div className="row wrap"><Badge tone="navy">{m.subject}</Badge><Badge>{m.topic}</Badge><Badge tone={m.status === 'Mastered' ? 'success' : m.status === 'Revising' ? 'gold' : 'danger'}>{m.status}</Badge></div>
              <select className="select" style={{ width: 'auto', fontSize: 12 }} value={m.type} onChange={(e) => setType_(m.id, e.target.value as Mistake['type'])}>{TYPES.map((x) => <option key={x}>{x}</option>)}</select></div>
            <b style={{ fontWeight: 500 }}>{m.q}</b>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Your answer: {m.chosen === null ? 'Skipped' : m.options[m.chosen]} · Correct: <b style={{ color: 'var(--success)' }}>{m.options[m.answer]}</b></div>
            <div className="callout callout-trap"><b>Trap</b>{m.trap}</div>
            <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>From {m.source} · next review {m.next}</div>
            <input className="input" placeholder="Add a personal note…" value={m.note} onChange={(e) => setNote(m.id, e.target.value)} />
          </Card>
        ))}
      </div>
      <aside className="ca-rail">
        <Card className="col"><b><Sparkles size={14} style={{ verticalAlign: -2 }} /> Insights</b>
          {tips.length === 0 ? <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Insights appear after a few mistakes.</p> : tips.map((t) => <div key={t} className="callout callout-info" style={{ fontSize: 'var(--fs-sm)' }}>{t}</div>)}
        </Card>
        <Card className="col"><b>Weak topics</b>
          {weakTopics().length === 0 && <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>None yet.</p>}
          {weakTopics().map((w) => <div key={w.name} className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>{w.name}</span><Badge tone="danger">{w.count}</Badge></div>)}
        </Card>
        <Card className="col"><b>Spaced revision</b><p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>A mistake returns after 1, 3, 7 and 21 days. Two correct answers in a row mark it Mastered. A wrong answer resets it.</p></Card>
      </aside>
    </div>
  )
}
