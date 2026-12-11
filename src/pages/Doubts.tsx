import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Lightbulb, BookOpen, Landmark, RotateCcw } from 'lucide-react'
import { askDoubt } from '../lib/ai'
import { spend, useAllowance } from '../lib/access'
import { store, useStore } from '../lib/store'
import { useLocation } from 'react-router-dom'

const CARDS = [
  { t: 'Explain a concept', q: 'Explain the Preamble', icon: Landmark, tone: 'mint' },
  { t: 'Prep Strategy', q: 'How should I plan my UPSC preparation?', icon: Lightbulb, tone: 'sand' },
  { t: 'Study Topics', q: 'What are Fundamental Rights?', icon: BookOpen, tone: 'sky' },
]

function Mark({ size = 60 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="18" fill="#0A2857" />
      <path d="M5 54 L25 22 L35 37 L44 26 L59 54 Z" fill="#254A72" />
      <path d="M25 54 V39 a7 7 0 0 1 14 0 V54 Z" fill="#C8904B" />
      <circle cx="46" cy="14" r="4" fill="#E3BD8A" />
    </svg>
  )
}

export default function Doubts() {
  const allow = useAllowance('ai')
  const msgs = useStore((s) => s.doubts)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  const pre = (useLocation().state as { q?: string } | null)?.q
  useEffect(() => { if (pre) setText(pre) }, [pre])
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs.length, busy])

  async function send(t = text) {
    const q = t.trim()
    if (!q || busy) return
    if (!spend('ai', 'Ask YoLearn')) return
    setText(''); setBusy(true)
    store.set((s) => ({ doubts: [...s.doubts, { role: 'me', text: q }], doubtsAsked: s.doubtsAsked + 1 }))
    const a = await askDoubt(q)
    store.set((s) => ({ doubts: [...s.doubts, { role: 'ai', text: a }] }))
    setBusy(false)
  }

  return (
    <div className="ask">
      <div className="ask-top">
        {msgs.length > 0
          ? <button className="btn btn-ghost btn-sm" onClick={() => store.set({ doubts: [] })}><RotateCcw size={14} /> New chat</button>
          : <span />}
        <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{allow}</span>
      </div>

      <div className="ask-body">
        {msgs.length === 0 ? (
          <div className="ask-empty">
            <Mark />
            <h2 style={{ color: 'var(--navy-800)', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 'var(--fs-xl)' }}>Ask YoLearn</h2>
            <span className="persona">Your mentor: <b>Aarohi</b>, a fictional AI mentor modelled on a high-ranking officer. Not a real person.</span>
            <div className="ask-cards">
              {CARDS.map(({ t, q, icon: Icon, tone }) => (
                <button key={t} className={`ask-card ${tone}`} onClick={() => send(q)}>
                  <b>{t}</b><span>{q}</span><Icon size={34} className="ask-ico" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="chat" style={{ width: 'min(760px, 100%)', margin: '0 auto' }}>
            {msgs.map((m, i) => <div key={i} className={`bubble ${m.role}`}>{m.text}</div>)}
            {busy && <div className="bubble ai muted">Thinking…</div>}
            <div ref={end} />
          </div>
        )}
      </div>

      <div className="ask-input">
        <textarea rows={1} placeholder="Ask anything…" value={text} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }} />
        <button className="ask-send" onClick={() => send()} disabled={busy || !text.trim()} aria-label="Send"><ArrowUp size={18} /></button>
      </div>
    </div>
  )
}
