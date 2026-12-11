import { useEffect, useRef, useState } from 'react'
import { ArrowUp, X } from 'lucide-react'
import { askDoubt } from '../lib/ai'
import { spend, useAllowance } from '../lib/access'

const QUICK = ['Explain this simply', 'Give me an example', 'What are the common mistakes?']

export default function TutorChat({ topic, onClose }: { topic: string; onClose: () => void }) {
  const allow = useAllowance('ai')
  const [msgs, setMsgs] = useState<{ role: 'me' | 'ai'; text: string }[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs.length, busy])

  async function send(t = text) {
    const q = t.trim()
    if (!q || busy) return
    if (!spend('ai', `AI tutor · ${topic}`)) return
    setText(''); setBusy(true)
    setMsgs((m) => [...m, { role: 'me', text: q }])
    const a = await askDoubt(`${q} (topic: ${topic})`)
    setMsgs((m) => [...m, { role: 'ai', text: a }])
    setBusy(false)
  }

  return (
    <div className="overlay chat-sheet-wrap" onClick={onClose}>
      <div className="chat-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="row between" style={{ marginBottom: 12 }}>
          <div><b>AI Tutor</b><div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Topic: {topic} · {allow}</div></div>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        <div className="chat chat-sheet-body">
          {msgs.length === 0 && (
            <div className="row wrap">{QUICK.map((q) => <button key={q} className="badge badge-navy" style={{ border: 0, padding: '8px 14px', fontSize: 'var(--fs-sm)' }} onClick={() => send(q)}>{q}</button>)}</div>
          )}
          {msgs.map((m, i) => <div key={i} className={`bubble ${m.role}`}>{m.text}</div>)}
          {busy && <div className="bubble ai muted">Thinking…</div>}
          <div ref={end} />
        </div>
        <div className="ask-input" style={{ width: '100%', marginTop: 12 }}>
          <textarea rows={1} placeholder={`Ask about ${topic}…`} value={text} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }} autoFocus />
          <button className="ask-send" onClick={() => send()} disabled={busy || !text.trim()} aria-label="Send"><ArrowUp size={18} /></button>
        </div>
      </div>
    </div>
  )
}
