import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookmark, ChevronDown, ChevronUp, Heart, Pause, Play, Sparkles } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { SHORTS } from '../data/shorts'
import { spend, useAllowance } from '../lib/access'
import { store, useStore } from '../lib/store'

export default function Shorts() {
  const nav = useNavigate()
  const watched = useStore((s) => s.watchedShorts)
  const saved = useStore((s) => s.savedShorts)
  const allow = useAllowance('shorts')
  const subjects = ['All', ...Array.from(new Set(SHORTS.map((s) => s.subject)))]
  const [subj, setSubj] = useState('All')
  const [i, setI] = useState(0)
  const [frame, setFrame] = useState(0)
  const [play, setPlay] = useState(true)
  const [ok, setOk] = useState(false)
  const [liked, setLiked] = useState<string[]>([])
  const list = SHORTS.filter((s) => subj === 'All' || s.subject === subj)
  const cur = list[i % Math.max(1, list.length)]

  useEffect(() => {
    if (!cur) return
    if (watched.includes(cur.id)) { setOk(true); return }
    setOk(spend('shorts'))
    if (store.get().usage.shorts) store.set((s) => ({ watchedShorts: s.watchedShorts.includes(cur.id) ? s.watchedShorts : [...s.watchedShorts, cur.id] }))
  }, [cur?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setFrame(0) }, [cur?.id])
  useEffect(() => { if (!play || !ok || !cur) return; const t = setInterval(() => setFrame((f) => (f + 1) % cur.frames.length), 3200); return () => clearInterval(t) }, [play, ok, cur])
  const go = (d: number) => setI((n) => (n + d + list.length) % list.length)

  if (!cur) return null
  return (
    <div className="page ca">
      <div className="ca-main">
        <div><h2>Shorts</h2><p className="muted">30 to 60 second revision, by subject. <b>{allow}</b>.</p></div>
        <div className="pchips">{subjects.map((s) => <button key={s} className={`chip ${s === subj ? 'on' : ''}`} onClick={() => { setSubj(s); setI(0) }}>{s}</button>)}</div>
        <div className="row" style={{ alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ width: 300, height: 520, borderRadius: 24, background: 'linear-gradient(170deg,#071a3b,#254a72)', color: '#fff', padding: 22, display: 'flex', flexDirection: 'column', position: 'relative', boxShadow: 'var(--shadow-lg)' }}>
            <div className="row between"><Badge tone="gold">{cur.type}</Badge><span style={{ fontSize: 12, color: '#b4c2d8' }}>{cur.secs}s</span></div>
            <h3 style={{ color: '#fff', margin: '18px 0 0' }}>{cur.title}</h3>
            <div style={{ margin: 'auto 0', fontSize: 20, lineHeight: 1.45, fontFamily: 'var(--font-display)' }}>{ok ? cur.frames[frame] : 'Daily free Shorts used up. Upgrade for unlimited.'}</div>
            <div className="row" style={{ gap: 4 }}>{cur.frames.map((_, k) => <span key={k} style={{ flex: 1, height: 3, borderRadius: 3, background: k <= frame ? 'var(--gold-500)' : 'rgba(255,255,255,.25)' }} />)}</div>
            <div style={{ fontSize: 11, color: '#b4c2d8', marginTop: 10 }}>Captioned script preview. Narrated video is produced from the same script.</div>
            <div className="row between" style={{ marginTop: 12 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setPlay(!play)}>{play ? <Pause size={14} /> : <Play size={14} />}</button>
              <div className="row"><button className="btn btn-secondary btn-sm" onClick={() => setLiked((l) => (l.includes(cur.id) ? l.filter((z) => z !== cur.id) : [...l, cur.id]))}><Heart size={14} fill={liked.includes(cur.id) ? '#C8904B' : 'none'} /></button><button className="btn btn-secondary btn-sm" onClick={() => store.set((s) => ({ savedShorts: s.savedShorts.includes(cur.id) ? s.savedShorts.filter((z) => z !== cur.id) : [...s.savedShorts, cur.id] }))}><Bookmark size={14} fill={saved.includes(cur.id) ? '#C8904B' : 'none'} /></button></div>
            </div>
          </div>
          <div className="col" style={{ flex: 1, minWidth: 220 }}>
            <div className="row"><Button variant="secondary" onClick={() => go(-1)}><ChevronUp size={16} /> Prev</Button><Button onClick={() => go(1)}>Next <ChevronDown size={16} /></Button></div>
            <Card className="col"><b>Key takeaway</b><p>{cur.takeaway}</p>
              <div className="row wrap"><Button size="sm" variant="secondary" onClick={() => nav('/learn')}>Related lesson</Button><Button size="sm" variant="secondary" onClick={() => nav('/practice/mcq')}>Practice 3 MCQs</Button><Button size="sm" variant="primary" onClick={() => nav('/doubts', { state: { q: `Explain: ${cur.title}` } })}><Sparkles size={14} /> Ask AI tutor</Button></div></Card>
            <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Watched {watched.length} of {SHORTS.length} · Saved {saved.length}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
