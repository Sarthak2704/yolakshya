import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { Badge, Button } from '../ui'
import { MAINS_BANK, type MainsQ } from '../data/tests'
import { spend, useAllowance } from '../lib/access'
import { OPTIONALS } from '../data/optional'
import { useStore } from '../lib/store'

const PAPERS = ['GS 1', 'GS 2', 'GS 3', 'GS 4', 'Essay', 'Optional'] as const

export default function MainsPyq() {
  const nav = useNavigate()
  const allow = useAllowance('modelAnswer')
  const optId = useStore((s) => s.optional)
  const optName = OPTIONALS.find((o) => o.id === optId)?.name
  const [paper, setPaper] = useState<(typeof PAPERS)[number]>('GS 1')
  const [subject, setSubject] = useState('All Subjects')
  const [open, setOpen] = useState<MainsQ | null>(null)

  const inPaper = useMemo(() => MAINS_BANK.filter((m) => m.paper === paper), [paper])
  const subjects = useMemo(() => Array.from(new Set(inPaper.map((m) => m.subject))), [inPaper])
  const list = inPaper.filter((m) => subject === 'All Subjects' || m.subject === subject).sort((a, b) => Number(b.subject === optName) - Number(a.subject === optName))

  return (
    <div className="page" style={{ maxWidth: 960 }}>
      <h2>Mains PYQs</h2>
      <div className="row wrap" style={{ alignItems: 'flex-end', gap: 20 }}>
        <div className="col" style={{ gap: 6 }}>
          <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Paper type</span>
          <div className="seg">{PAPERS.map((p) => <button key={p} className={p === paper ? 'on' : ''} onClick={() => { setPaper(p); setSubject('All Subjects') }}>{p}</button>)}</div>
        </div>
        <div className="col" style={{ gap: 6 }}>
          <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Subjects</span>
          <select className="select" style={{ width: 'auto' }} value={subject} onChange={(e) => setSubject(e.target.value)}><option>All Subjects</option>{subjects.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
      </div>

      {paper === 'Optional' && <div className="callout callout-info">{optName ? `Showing samples for your optional (${optName}) first.` : 'Choose your optional in Optional Subject to personalise this tab.'}</div>}
      <div className="muted">There are {list.length} questions</div>
      <div className="col">
        {list.map((m) => (
          <div key={m.id} className="card col">
            <div className="row wrap"><Badge tone="navy">{m.paper}</Badge><Badge tone="gold">{m.subject}</Badge></div>
            <p style={{ fontWeight: 500 }}>{m.q}</p>
            <div><span className="badge">{m.marks} Marks</span></div>
            <div className="row wrap">
              <Button variant="primary" size="sm" cost={allow} onClick={() => { if (spend('modelAnswer')) setOpen(m) }}>Model Answer</Button>
              <Button variant="secondary" size="sm" onClick={() => nav('/mains', { state: { qid: m.id } })}>Evaluate Answer</Button>
            </div>
          </div>
        ))}
        {list.length === 0 && <p className="muted">No questions for this paper yet.</p>}
      </div>
      <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Sample practice questions for the demo. Replace with the verified PYQ bank (with exam year) before launch.</p>

      {open && (
        <div className="overlay drawer-wrap" onClick={() => setOpen(null)}>
          <aside className="drawer light" onClick={(e) => e.stopPropagation()}>
            <header className="drawer-head" style={{ borderColor: 'var(--border)' }}>
              <b style={{ fontSize: 'var(--fs-lg)' }}>Model Answer</b>
              <button className="drawer-x" style={{ marginLeft: 'auto', color: 'var(--text)' }} onClick={() => setOpen(null)} aria-label="Close"><X size={18} /></button>
            </header>
            <div className="drawer-body" style={{ gap: 16 }}>
              <div className="row wrap"><Badge tone="navy">{open.paper}</Badge><Badge tone="gold">{open.subject}</Badge></div>
              <p style={{ fontWeight: 600, color: 'var(--navy-700)' }}>{open.q}</p>
              <Badge>{open.marks} Marks</Badge>
              <div className="callout callout-info"><b>Introduction</b>Define the central term and add a one-line context or contemporary hook.</div>
              <div className="callout callout-hook"><b>Key points to cover</b>{open.hints.map((h) => <div key={h}>• {h}</div>)}</div>
              <div className="callout callout-info"><b>Conclusion</b>End with a balanced way forward linked to constitutional values or sustainable development.</div>
              <p className="muted" style={{ fontSize: 12 }}>Outline only. Full written model answers with diagrams will be added with the Claude API.</p>
            </div>
            <div className="row between" style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
              <Button onClick={() => nav('/mains', { state: { qid: open.id } })}>Evaluate Answer</Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
