import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react'
import { askDoubt } from '../lib/ai'
import { spend } from '../lib/access'
import { Button } from '../ui'

/* eslint-disable @typescript-eslint/no-explicit-any */
const SR: any = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

/**
 * Demo voice call using the browser's built-in speech recognition + speech synthesis.
 * For a real-time AI voice call, replace `reply()` with a backend / realtime voice API.
 */
export default function LiveCall({ topic, onClose }: { topic: string; onClose: () => void }) {
  const [stage, setStage] = useState<'ready' | 'live'>('ready')
  const [secs, setSecs] = useState(0)
  const [muted, setMuted] = useState(false)
  const [status, setStatus] = useState('')
  const [lines, setLines] = useState<{ role: 'me' | 'ai'; text: string }[]>([])
  const [typed, setTyped] = useState('')
  const rec = useRef<any>(null)
  const liveRef = useRef(false)
  const mutedRef = useRef(false)
  mutedRef.current = muted

  useEffect(() => { if (stage !== 'live') return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t) }, [stage])
  useEffect(() => () => { liveRef.current = false; try { rec.current?.stop() } catch { /* ignore */ } window.speechSynthesis?.cancel() }, [])

  function listen() {
    if (!SR || !liveRef.current || mutedRef.current) return
    const r = new SR(); rec.current = r
    r.lang = 'en-IN'; r.interimResults = false
    r.onresult = (e: any) => handle(e.results[0][0].transcript)
    r.onerror = () => setStatus('Couldn’t hear you. Tap the mic or type below.')
    r.onend = () => { /* wait for reply flow to restart listening */ }
    try { r.start(); setStatus('Listening…') } catch { /* already started */ }
  }

  async function handle(q: string) {
    if (!q.trim()) return
    setLines((l) => [...l, { role: 'me', text: q }]); setStatus('Thinking…')
    const a = await askDoubt(`${q} (topic: ${topic})`)
    setLines((l) => [...l, { role: 'ai', text: a }])
    if ('speechSynthesis' in window) {
      setStatus('Speaking…')
      const u = new SpeechSynthesisUtterance(a.replace(/\(Demo mode.*$/s, '')); u.lang = 'en-IN'
      u.onend = () => { setStatus(''); listen() }
      window.speechSynthesis.speak(u)
    } else { setStatus(''); listen() }
  }

  function start() {
    if (!spend('liveCall', `AI live call · ${topic}`)) { onClose(); return }
    liveRef.current = true; setStage('live'); setStatus(SR ? 'Listening…' : 'Voice input isn’t supported in this browser. Type your questions below.')
    setTimeout(listen, 300)
  }
  function end() { liveRef.current = false; try { rec.current?.stop() } catch { /* ignore */ } window.speechSynthesis?.cancel(); onClose() }
  function toggleMute() { const m = !muted; setMuted(m); mutedRef.current = m; if (m) { try { rec.current?.stop() } catch { /* ignore */ } setStatus('Muted') } else listen() }

  const mm = String(Math.floor(secs / 60)).padStart(2, '0'), ss = String(secs % 60).padStart(2, '0')

  return (
    <div className="overlay" onClick={stage === 'ready' ? onClose : undefined}>
      <div className="modal" style={{ width: 'min(480px,100%)' }} onClick={(e) => e.stopPropagation()}>
        <div className={`call-avatar ${stage === 'live' ? 'live' : ''}`}><Phone size={28} /></div>
        <h3 style={{ marginTop: 14 }}>AI Live Call</h3>
        <p className="muted" style={{ fontSize: 'var(--fs-sm)', marginTop: 4 }}>Topic: {topic}</p>

        {stage === 'ready' ? (
          <div className="col" style={{ marginTop: 20 }}>
            <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Talk to your AI tutor out loud. Uses your microphone. Premium feature.</p>
            <Button variant="accent" size="lg" block onClick={start}><Phone size={18} /> Start call</Button>
            <Button variant="ghost" block onClick={onClose}>Not now</Button>
          </div>
        ) : (
          <div className="col" style={{ marginTop: 16 }}>
            <div className="call-time">{mm}:{ss}</div>
            <div className="muted" style={{ fontSize: 'var(--fs-sm)', minHeight: 20 }}>{status}</div>
            <div className="call-log">
              {lines.slice(-4).map((l, i) => <div key={i} className={`bubble ${l.role}`} style={{ maxWidth: '100%', alignSelf: l.role === 'me' ? 'flex-end' : 'flex-start', textAlign: 'left' }}>{l.text}</div>)}
            </div>
            <div className="row">
              <input className="input" placeholder="Or type your question…" value={typed} onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { handle(typed); setTyped('') } }} />
            </div>
            <div className="row" style={{ justifyContent: 'center', gap: 16 }}>
              {SR && <button className="call-btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? <MicOff size={20} /> : <Mic size={20} />}</button>}
              <button className="call-btn end" onClick={end} aria-label="End call"><PhoneOff size={20} /></button>
            </div>
            <p className="muted" style={{ fontSize: 11 }}>Demo voice mode using your browser’s speech tools. Answers are placeholders until the Claude API is connected.</p>
          </div>
        )}
      </div>
    </div>
  )
}
