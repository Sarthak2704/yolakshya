import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Gift, Target, Zap } from 'lucide-react'
import { Button, Card, Field, Logo, Segmented } from '../ui'
import { store, type User } from '../lib/store'
import { OPTIONALS } from '../data/optional'

export default function Onboarding() {
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [stage, setStage] = useState<User['stage']>('Prelims')
  const [language, setLanguage] = useState<User['language']>('English')
  const [optional, setOptional] = useState('')
  const [ref, setRef] = useState('')

  function start() {
    if (!name.trim()) return
    store.signUp({ name: name.trim(), stage, language }, optional || null, ref)
    nav('/')
  }

  return (
    <div style={{ minHeight: '100%', display: 'grid', gridTemplateColumns: 'minmax(0,1.05fr) minmax(0,1fr)' }} className="onb">
      <style>{`@media (max-width: 860px){ .onb{grid-template-columns:1fr !important} .onb-hero{display:none !important} }`}</style>
      <div className="onb-hero" style={{ background: 'linear-gradient(160deg,#071a3b 0%,#0a2857 55%,#254a72 100%)', color: '#fff', padding: 56, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <Logo light size={44} />
        <svg viewBox="0 0 400 300" style={{ position: 'absolute', right: -40, bottom: 0, width: '78%', opacity: 0.95 }} aria-hidden>
          <path d="M0 300 L120 110 L180 190 L240 130 L400 300 Z" fill="#254a72" />
          <path d="M0 300 L120 110 L160 170 L70 300 Z" fill="#0a1215" opacity=".25" />
          <path d="M150 300 V220 a38 38 0 0 1 76 0 V300 Z" fill="#c8904b" />
          <path d="M150 300 V220 a38 38 0 0 1 76 0 V300 Z" fill="url(#g)" />
          <defs><radialGradient id="g" cx="50%" cy="100%" r="80%"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#c8904b" stopOpacity="0" /></radialGradient></defs>
          <circle cx="320" cy="60" r="18" fill="#e3bd8a" />
        </svg>
        <div style={{ position: 'relative', maxWidth: 440, zIndex: 1 }}>
          <h1 style={{ color: '#fff', fontSize: 'var(--fs-4xl)' }}>Crack UPSC with your <span style={{ color: 'var(--gold-300)' }}>personal AI mentor</span></h1>
          <p style={{ color: '#b4c2d8', marginTop: 16, fontSize: 'var(--fs-lg)' }}>Prelims MCQs, instant Mains evaluation, doubt solving and daily targets — all in one place.</p>
        </div>
      </div>

      <div style={{ display: 'grid', placeItems: 'center', padding: 24 }}>
        <div style={{ width: 'min(440px,100%)' }} className="col">
          <div className="onb-mobile-logo" style={{ marginBottom: 8 }}><Logo /></div>
          <h2>Start your journey</h2>
          <p className="muted">Create your free account in 10 seconds.</p>

          <Card tone="gold" className="row" style={{ marginTop: 8 }}>
            <div className="icon-box gold"><Gift size={22} /></div>
            <div><b>Free to start, Premium when ready</b><div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Lessons and practice are free. Premium is ₹299/month or ₹2,499/year.</div></div>
          </Card>

          <Field label="Your name"><input className="input" placeholder="e.g. Aarav Sharma" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && start()} autoFocus /></Field>
          <Field label="I'm preparing for"><Segmented value={stage} options={['Prelims', 'Mains', 'Both'] as const} onChange={setStage} /></Field>
          <Field label="Optional subject (can skip, decide later)"><select className="select" value={optional} onChange={(e) => setOptional(e.target.value)}><option value="">Not decided yet</option>{OPTIONALS.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}</select></Field>
          <Field label="Preferred language"><Segmented value={language} options={['English', 'Hindi'] as const} onChange={setLanguage} /></Field>

          <Field label="Referral code (optional, get 7 free Premium days)"><input className="input" placeholder="e.g. YOLA-AARV123" value={ref} onChange={(e) => setRef(e.target.value)} /></Field>
          <Button size="lg" variant="accent" block disabled={!name.trim()} onClick={start}><Zap size={18} /> Let’s Start</Button>
          <div className="row muted" style={{ fontSize: 'var(--fs-xs)', justifyContent: 'center' }}><Target size={14} /> No card needed · demo mode stores data on this device only</div>
        </div>
      </div>
    </div>
  )
}
