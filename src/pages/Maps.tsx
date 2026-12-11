import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { FEATURES, LAYERS, LAYER_COLOR, interpret, type Feature, type Layer } from '../data/maps'
import { gate, spend, useAllowance } from '../lib/access'
import { store, useStore } from '../lib/store'

const W = 560, H = 560
const x = (lon: number) => ((lon - 66) / (100 - 66)) * W
const y = (lat: number) => H - ((lat - 5) / (37 - 5)) * H

export default function Maps() {
  const nav = useNavigate()
  const quizStat = useStore((s) => s.mapQuiz)
  const aiAllow = useAllowance('aiMap'); const qzAllow = useAllowance('mapQuiz')
  const [on, setOn] = useState<Layer[]>(['Rivers', 'Ramsar sites'])
  const [tags, setTags] = useState<string[]>([])
  const [sel, setSel] = useState<Feature | null>(null)
  const [ask, setAsk] = useState(''); const [note, setNote] = useState('')
  const [quiz, setQuiz] = useState<{ target: Feature; res?: boolean } | null>(null)

  const shown = useMemo(() => FEATURES.filter((f) => on.includes(f.layer) && (!tags.length || tags.some((t) => f.tags.includes(t)))), [on, tags])

  function aiMap() {
    const r = interpret(ask)
    if (!r) { setNote('I could not map that to a layer. Try: “rivers that flow into the Bay of Bengal” or “tiger reserves in the north”.'); return }
    if (!spend('aiMap')) return
    setOn(r.layers.length ? r.layers : LAYERS); setTags(r.tags); setNote(r.text); setSel(null)
  }
  function startQuiz() {
    if (!gate('mapQuiz', 'Map quizzes are a Premium feature.')) return
    const pool = shown.length ? shown : FEATURES
    setQuiz({ target: pool[Math.floor(Math.random() * pool.length)] }); setSel(null)
  }
  function click(e: React.MouseEvent<SVGSVGElement>) {
    if (!quiz || quiz.res !== undefined) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * W, py = ((e.clientY - r.top) / r.height) * H
    const d = Math.hypot(px - x(quiz.target.lon), py - y(quiz.target.lat))
    const ok = d < 38
    setQuiz({ ...quiz, res: ok })
    store.set((s) => ({ mapQuiz: { done: s.mapQuiz.done + 1, correct: s.mapQuiz.correct + (ok ? 1 : 0) } }))
  }

  return (
    <div className="page ca">
      <div className="ca-main">
        <div><h2>AI Maps</h2><p className="muted">Explore layers, tap a feature, ask the AI tutor, or take a locate-on-map quiz.</p></div>
        <Card className="col">
          <div className="row"><input className="input" placeholder="Ask: show rivers that flow into the Bay of Bengal" value={ask} onChange={(e) => setAsk(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && aiMap()} /><Button variant="accent" cost={aiAllow} onClick={aiMap}><Sparkles size={14} /> Show</Button></div>
          {note && <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{note}</div>}
          <div className="pchips">{LAYERS.map((l) => <button key={l} className={`chip ${on.includes(l) ? 'on' : ''}`} onClick={() => { setTags([]); setOn((o) => (o.includes(l) ? o.filter((z) => z !== l) : [...o, l])) }}>{l}</button>)}</div>
        </Card>
        {quiz && <Card tone="gold" className="row between wrap"><div><b>Quiz:</b> click where <b>{quiz.target.name}</b> is.{quiz.res !== undefined && <span style={{ marginLeft: 8, fontWeight: 700, color: quiz.res ? 'var(--success)' : 'var(--danger)' }}>{quiz.res ? 'Correct!' : 'Not quite. The pin is now shown.'}</span>}</div><div className="row"><Button size="sm" onClick={startQuiz}>Next</Button><Button size="sm" variant="ghost" onClick={() => setQuiz(null)}>Stop</Button></div></Card>}
        <Card style={{ padding: 8 }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', background: '#f3f7fb', borderRadius: 12, cursor: quiz ? 'crosshair' : 'default' }} onClick={click} role="img" aria-label="Schematic location plot">
            {[10, 15, 20, 25, 30, 35].map((l) => <g key={l}><line x1={0} x2={W} y1={y(l)} y2={y(l)} stroke="#dbe4ef" /><text x={4} y={y(l) - 3} fontSize={10} fill="#8aa0b8">{l}°N</text></g>)}
            {[70, 75, 80, 85, 90, 95].map((l) => <g key={l}><line y1={0} y2={H} x1={x(l)} x2={x(l)} stroke="#dbe4ef" /><text y={H - 4} x={x(l) + 3} fontSize={10} fill="#8aa0b8">{l}°E</text></g>)}
            {shown.map((f) => (
              <g key={f.id} onClick={(e) => { if (quiz) return; e.stopPropagation(); setSel(f) }} style={{ cursor: 'pointer' }}>
                <circle cx={x(f.lon)} cy={y(f.lat)} r={sel?.id === f.id ? 9 : 6} fill={LAYER_COLOR[f.layer]} stroke="#fff" strokeWidth={2} />
                {!quiz && <text x={x(f.lon) + 9} y={y(f.lat) + 4} fontSize={10} fill="#0A1215">{f.name}</text>}
              </g>
            ))}
            {quiz?.res !== undefined && <g><circle cx={x(quiz.target.lon)} cy={y(quiz.target.lat)} r={10} fill="none" stroke="#c0392b" strokeWidth={3} /><text x={x(quiz.target.lon) + 12} y={y(quiz.target.lat)} fontSize={11} fontWeight={700}>{quiz.target.name}</text></g>}
          </svg>
          <p className="muted" style={{ fontSize: 'var(--fs-xs)', padding: '6px 8px' }}>Schematic plot of approximate locations on a latitude and longitude grid. It is not a boundary map. Official boundaries and licensed map data are added with the GIS layer.</p>
        </Card>
      </div>
      <aside className="ca-rail">
        <Card className="col">
          <b>{sel ? sel.name : 'Tap a feature'}</b>
          {sel ? <>
            <Badge tone="navy">{sel.layer}</Badge>
            <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{sel.fact}</p>
            <Button size="sm" variant="primary" onClick={() => nav('/doubts', { state: { q: `Tell me about ${sel.name} for UPSC: key facts and likely questions.` } })}><Sparkles size={14} /> Ask AI tutor about this</Button>
            <Button size="sm" variant="secondary" onClick={() => nav('/learn')}>Related lessons</Button>
          </> : <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{shown.length} features shown.</p>}
        </Card>
        <Card className="col"><b>Map quiz</b><div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{quizStat.correct} correct of {quizStat.done}</div><Button variant="accent" cost={qzAllow} onClick={startQuiz}>Start quiz</Button></Card>
        <Card className="col"><b>Legend</b>{LAYERS.map((l) => <div key={l} className="row" style={{ fontSize: 'var(--fs-sm)' }}><span style={{ width: 10, height: 10, borderRadius: 9, background: LAYER_COLOR[l] }} />{l}</div>)}</Card>
      </aside>
    </div>
  )
}
