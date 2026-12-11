import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, BrainCircuit, ChevronRight, FileText, GraduationCap, HelpCircle, X } from 'lucide-react'
import { bodyFor, lessonsOf, type Subject } from '../data/syllabus'

type View = { kind: 'list' } | { kind: 'summary' | 'mindmap'; ui: number }

function firstSentence(s: string) { return s.split(/(?<=\.)\s/)[0] }

function MindMap({ title, branches }: { title: string; branches: string[] }) {
  const cx = 160, cy = 160, r = 105
  return (
    <svg viewBox="0 0 320 320" width="100%" style={{ maxWidth: 420 }} role="img" aria-label={`Mind map of ${title}`}>
      {branches.map((b, i) => {
        const a = (i / branches.length) * Math.PI * 2 - Math.PI / 2
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r
        return (
          <g key={b + i}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#c8904b" strokeWidth="1.5" />
            <foreignObject x={x - 46} y={y - 20} width="92" height="40">
              <div style={{ background: '#163a6a', color: '#fff', borderRadius: 10, fontSize: 9, lineHeight: 1.2, padding: '5px 6px', textAlign: 'center', height: 40, display: 'grid', placeItems: 'center' }}>{b}</div>
            </foreignObject>
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r="44" fill="#c8904b" />
      <foreignObject x={cx - 40} y={cy - 32} width="80" height="64">
        <div style={{ color: '#0a1215', fontWeight: 700, fontSize: 10, textAlign: 'center', height: 64, display: 'grid', placeItems: 'center', lineHeight: 1.2 }}>{title}</div>
      </foreignObject>
    </svg>
  )
}

export default function BookDrawer({ subject, onClose }: { subject: Subject; onClose: () => void }) {
  const nav = useNavigate()
  const [view, setView] = useState<View>({ kind: 'list' })
  const unit = view.kind === 'list' ? null : subject.units[view.ui]

  return (
    <div className="overlay drawer-wrap" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <header className="drawer-head">
          {view.kind !== 'list' && <button className="drawer-x" onClick={() => setView({ kind: 'list' })} aria-label="Back"><ArrowLeft size={18} /></button>}
          <b>{view.kind === 'list' ? 'Select Chapter' : view.kind === 'summary' ? 'Quick Summary' : 'Chapter Mind Map'}</b>
          <button className="drawer-x" style={{ marginLeft: 'auto' }} onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>

        <div className="drawer-body">
          {view.kind === 'list' && (
            <>
              <div className="drawer-card"><b>{subject.name} Handbook</b><div className="muted2">YoLakshya · UPSC</div></div>
              {subject.units.map((u, i) => (
                <div key={u.id} className="drawer-card chap">
                  <div className="row" style={{ gap: 14 }}>
                    <span className="chap-thumb"><i>{i + 1}</i><s /><s /><s style={{ width: '60%' }} /></span>
                    <div className="grow"><b>Ch. {i + 1}: {u.title}</b><div className="muted2">{subject.name} Handbook</div></div>
                    <ChevronRight size={18} className="muted2" />
                  </div>
                  <div className="chips">
                    <button onClick={() => setView({ kind: 'summary', ui: i })}><FileText size={14} /> Quick Summary</button>
                    <button onClick={() => setView({ kind: 'mindmap', ui: i })}><BrainCircuit size={14} /> Chapter Mind Map</button>
                    <button onClick={() => nav('/practice/mcq')}><HelpCircle size={14} /> Self Assessment Quiz</button>
                    <button onClick={() => nav('/practice/mcq')}><GraduationCap size={14} /> PYQ</button>
                  </div>
                </div>
              ))}
            </>
          )}

          {unit && view.kind === 'summary' && (
            <div className="drawer-card">
              <h3 style={{ color: '#fff' }}>{unit.title}</h3>
              <ul className="sum">
                {lessonsOf(unit).map((l) => {
                  const b = bodyFor(l.id)
                  const first = b?.body.find((x) => x.p)?.p
                  return <li key={l.id}><b>{l.title}</b><div className="muted2">{first ? firstSentence(first) : 'Detailed notes coming soon.'}</div></li>
                })}
              </ul>
            </div>
          )}

          {unit && view.kind === 'mindmap' && (
            <div className="drawer-card" style={{ display: 'grid', placeItems: 'center' }}>
              <MindMap title={unit.title} branches={lessonsOf(unit).map((l) => l.title)} />
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}
