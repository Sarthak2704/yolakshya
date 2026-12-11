import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Clock, GraduationCap } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { OPTIONALS, QUIZ, rank, type Optional } from '../data/optional'
import { store, useStore } from '../lib/store'

export default function OptionalPage() {
  const nav = useNavigate()
  const chosen = useStore((s) => s.optional)
  const [tab, setTab] = useState<'browse' | 'guide' | 'compare'>('browse')
  const [group, setGroup] = useState('All')
  const [qi, setQi] = useState(0)
  const [ans, setAns] = useState<string[][]>([])
  const [cmp, setCmp] = useState<string[]>([])
  const [open, setOpen] = useState<Optional | null>(null)
  const result = ans.length === QUIZ.length ? rank(ans).slice(0, 4) : null
  const mine = OPTIONALS.find((o) => o.id === chosen)
  const groups = ['All', ...Array.from(new Set(OPTIONALS.map((o) => o.group)))]
  const list = OPTIONALS.filter((o) => group === 'All' || o.group === group)

  function select(o: Optional) {
    if (chosen && chosen !== o.id && !confirm(`Switch optional to ${o.name}? Your progress in ${mine?.name} is saved if you switch back.`)) return
    store.set({ optional: o.id })
  }

  return (
    <div className="page" style={{ maxWidth: 1000 }}>
      <div><h2>Optional Subject</h2><p className="muted">Pick the optional that fits you, then prepare with the same path, PYQs and evaluation as GS.</p></div>
      {mine && (
        <Card tone="navy" className="row between wrap">
          <div><Badge tone="gold">Your optional</Badge><h3 style={{ color: '#fff', marginTop: 6 }}>{mine.name}</h3><div style={{ color: '#b4c2d8', fontSize: 'var(--fs-sm)' }}>{mine.built ? 'Paper I and Paper II paths are ready.' : 'Content coming soon. You are on the waitlist.'}</div></div>
          <div className="row"><Button variant="accent" disabled={!mine.built} onClick={() => setOpen(mine)}>Open syllabus</Button><Button variant="secondary" onClick={() => store.set({ optional: null })}>Change</Button></div>
        </Card>
      )}
      <div className="ca-tabs">
        <button className={tab === 'browse' ? 'on' : ''} onClick={() => setTab('browse')}>Browse</button>
        <button className={tab === 'guide' ? 'on' : ''} onClick={() => setTab('guide')}>Selection guide</button>
        <button className={tab === 'compare' ? 'on' : ''} onClick={() => setTab('compare')}>Compare ({cmp.length})</button>
      </div>

      {tab === 'browse' && <>
        <div className="pchips">{groups.map((g) => <button key={g} className={`chip ${g === group ? 'on' : ''}`} onClick={() => setGroup(g)}>{g}</button>)}</div>
        <div className="grid grid-3">
          {list.map((o) => (
            <Card key={o.id} hover className="col">
              <div className="row between"><b>{o.name}</b>{chosen === o.id && <Badge tone="success"><Check size={10} /> Selected</Badge>}</div>
              <div className="row wrap" style={{ gap: 6 }}><Badge>{o.size} syllabus</Badge><Badge tone="gold">{o.overlap}% GS overlap</Badge>{!o.built && <Badge><Clock size={10} /> Coming soon</Badge>}</div>
              <div className="row" style={{ marginTop: 'auto' }}>
                <Button size="sm" variant="secondary" onClick={() => setOpen(o)}>Syllabus</Button>
                <Button size="sm" variant="secondary" onClick={() => setCmp((c) => c.includes(o.id) ? c.filter((x) => x !== o.id) : [...c, o.id].slice(-3))}>{cmp.includes(o.id) ? 'Remove' : 'Compare'}</Button>
                <Button size="sm" onClick={() => select(o)} disabled={chosen === o.id}>{o.built ? 'Select' : 'Waitlist'}</Button>
              </div>
            </Card>
          ))}
        </div>
        <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Overlap and effort are indicative editorial estimates. Content for the full catalogue of optionals is added over time; subjects marked coming soon only have the syllabus outline.</p>
      </>}

      {tab === 'guide' && (
        <Card className="col" style={{ maxWidth: 640 }}>
          {!result ? <>
            <div className="muted">Question {qi + 1} of {QUIZ.length}</div>
            <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>{QUIZ[qi].q}</h3>
            {QUIZ[qi].options.map((op) => <button key={op.t} className="option" onClick={() => { setAns([...ans, op.tags]); setQi(qi + 1) }}><span className="grow">{op.t}</span></button>)}
          </> : <>
            <h3>Your shortlist</h3>
            {result.map(({ o, why }, i) => (
              <div key={o.id} className="card col" style={{ gap: 6 }}>
                <div className="row between"><b>{i + 1}. {o.name}</b><Button size="sm" onClick={() => select(o)}>Select</Button></div>
                <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{why.join(' · ') || 'General fit'}</div>
              </div>
            ))}
            <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>This is guidance, not a guarantee. Try the sample lessons before you decide.</p>
            <Button variant="ghost" onClick={() => { setAns([]); setQi(0) }}>Retake quiz</Button>
          </>}
        </Card>
      )}

      {tab === 'compare' && (cmp.length < 2 ? <p className="muted">Pick 2 or 3 optionals from Browse to compare.</p> : (
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th />{cmp.map((id) => <th key={id}>{OPTIONALS.find((o) => o.id === id)!.name}</th>)}</tr></thead><tbody>
          {([['GS overlap', (o: Optional) => `${o.overlap}%`], ['Syllabus size', (o: Optional) => o.size], ['Current-affairs linked', (o: Optional) => (o.dynamic ? 'Yes' : 'Mostly static')], ['Paper I', (o: Optional) => o.p1.join(', ')], ['Paper II', (o: Optional) => o.p2.join(', ')], ['YoLakshya content', (o: Optional) => (o.built ? 'Available' : 'Coming soon')]] as [string, (o: Optional) => string][]).map(([l, f]) => (
            <tr key={l}><td><b>{l}</b></td>{cmp.map((id) => <td key={id}>{f(OPTIONALS.find((o) => o.id === id)!)}</td>)}</tr>))}
        </tbody></table></div>
      ))}

      {open && (
        <div className="overlay drawer-wrap" onClick={() => setOpen(null)}>
          <aside className="drawer light" onClick={(e) => e.stopPropagation()}>
            <header className="drawer-head" style={{ borderColor: 'var(--border)' }}><b style={{ fontSize: 'var(--fs-lg)' }}>{open.name}</b><button className="drawer-x" style={{ marginLeft: 'auto', color: 'var(--text)' }} onClick={() => setOpen(null)}>✕</button></header>
            <div className="drawer-body" style={{ gap: 14 }}>
              <div className="callout callout-info"><b>Paper I (250 marks)</b>{open.p1.map((t) => <div key={t}>• {t}</div>)}</div>
              <div className="callout callout-hook"><b>Paper II (250 marks)</b>{open.p2.map((t) => <div key={t}>• {t}</div>)}</div>
              <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Typical backgrounds: {open.background.join(', ')}</div>
              {open.built ? <div className="row"><Button onClick={() => nav('/mains/pyq')}><GraduationCap size={16} /> Optional PYQs</Button><Button variant="secondary" onClick={() => nav('/mains')}>Evaluate an answer</Button></div> : <Badge><Clock size={10} /> Full content coming soon</Badge>}
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
