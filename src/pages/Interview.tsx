import { useState } from 'react'
import { Mic } from 'lucide-react'
import { Badge, Button, Card, Field } from '../ui'
import { spend, useAllowance } from '../lib/access'
import { store, useStore, type Daf, type InterviewRun } from '../lib/store'

const BANK: Record<string, { q: string; tip: string }[]> = {
  'About you': [
    { q: 'Please introduce yourself in one minute.', tip: 'Structure: where you are from, education, one proud achievement, why civil services. Avoid reciting the DAF.' },
    { q: 'Why do you want to join the civil services?', tip: 'Be specific: a real problem you saw, what you can change, and why administration over other routes.' },
    { q: 'What are your strengths and weaknesses?', tip: 'Pick a real weakness and show what you are doing about it. Give an example for each strength.' },
  ],
  'Opinion and current affairs': [
    { q: 'What is your view on the one nation one election proposal?', tip: 'Give both sides, then a reasoned position. Stay neutral in tone. Mention federalism and cost.' },
    { q: 'How should India balance growth and environment?', tip: 'Use sustainable development, examples, and a way forward. Avoid absolutes.' },
  ],
  'Situational and ethical': [
    { q: 'You are a District Magistrate and a flood strikes. Resources are limited. What do you do first?', tip: 'Prioritise life, coordinate agencies, communicate, then relief and rehabilitation. Show the order.' },
    { q: 'A senior asks you to bend a rule for a friend. How do you respond?', tip: 'Rules, integrity, courtesy, escalation path. Do not preach; show tact.' },
  ],
}
const MODES: Record<string, number> = { 'Rapid-fire (5 questions)': 5, 'DAF deep-dive (6 questions)': 6, 'Current affairs round (5 questions)': 5, 'Ethical round (5 questions)': 5, 'Full mock (8 questions)': 8 }
const PANEL = ['Chairperson', 'Member A', 'Member B', 'Member C']
const FILLERS = ['um', 'uh', 'like', 'basically', 'actually', 'you know', 'sort of']

function dafQuestions(d: Daf | null): string[] {
  const q: string[] = []
  if (d?.hometown) q.push(`Tell us about ${d.hometown}: its history, economy and one issue it faces today.`, `If you were the collector of ${d.hometown}, what is the first problem you would fix?`)
  if (d?.education) q.push(`Why did you choose ${d.education}? How will it help you as an administrator?`)
  if (d?.optional) q.push(`Why did you choose ${d.optional} as your optional? Name one idea from it that is useful in governance.`)
  if (d?.hobbies) q.push(`You list ${d.hobbies}. What has this taught you? Explain it to us in simple terms.`)
  if (d?.work) q.push(`Describe a difficult situation in your work as ${d.work}. What did you learn?`)
  if (d?.achievements) q.push(`Tell us about ${d.achievements}. What was your exact role?`)
  return q
}

function analyse(qa: { q: string; a: string }[], daf: Daf | null): InterviewRun['report'] {
  const all = qa.map((x) => x.a).join(' ')
  const words = all.trim() ? all.trim().split(/\s+/).length : 0
  const per = words / Math.max(1, qa.length)
  const low = all.toLowerCase()
  const fillers = FILLERS.reduce((n, f) => n + (low.match(new RegExp(`\\b${f}\\b`, 'g'))?.length ?? 0), 0)
  const dafWords = daf ? Object.values(daf).join(' ').toLowerCase().split(/\W+/).filter((w) => w.length > 4) : []
  const dafHits = dafWords.filter((w) => low.includes(w)).length
  const balance = ['however', 'on the other hand', 'both', 'although', 'while', 'but'].filter((w) => low.includes(w)).length
  const ethics = ['integrity', 'rule', 'law', 'constitution', 'transparent', 'fair', 'public interest', 'accountab'].filter((w) => low.includes(w)).length
  const clamp = (n: number) => Math.max(2, Math.min(9, Math.round(n * 10) / 10))
  const dims = [
    { label: 'Content and depth', score: clamp(3 + per / 12), note: per < 40 ? 'Answers are short. Add one fact or example each.' : 'Good detail. Keep it structured.' },
    { label: 'Clarity and structure', score: clamp(4 + Math.min(per, 90) / 25), note: 'Open with your answer, then 2 to 3 points, then a close.' },
    { label: 'Balance and neutrality', score: clamp(3 + balance), note: balance < 2 ? 'Show both sides before giving your view.' : 'You weighed more than one view.' },
    { label: 'Depth on DAF items', score: clamp(3 + dafHits / 2), note: dafHits < 3 ? 'Connect answers to your DAF details.' : 'You used your DAF well.' },
    { label: 'Ethics and integrity of reasoning', score: clamp(3.5 + ethics), note: ethics < 2 ? 'Mention rules, fairness and public interest in dilemmas.' : 'Principled reasoning.' },
    { label: 'Communication (fillers)', score: clamp(8 - fillers / 2), note: `${fillers} filler words found.` },
  ]
  const sorted = [...dims].sort((a, b) => b.score - a.score)
  return { dims, strengths: sorted.slice(0, 3).map((d) => `${d.label}: ${d.score}/10`), priorities: sorted.slice(-3).reverse().map((d) => `${d.label}: ${d.note}`), fillers, words }
}

export default function Interview() {
  const daf = useStore((s) => s.daf)
  const runs = useStore((s) => s.interviews)
  const allowMock = useAllowance('interview')
  const allowMap = useAllowance('dafMap')
  const [tab, setTab] = useState<'daf' | 'map' | 'bank' | 'mock'>('mock')
  const [form, setForm] = useState<Daf>(daf ?? { hometown: '', education: '', optional: '', hobbies: '', work: '', achievements: '' })
  const [showMap, setShowMap] = useState(false)
  const [mode, setMode] = useState(Object.keys(MODES)[0])
  const [level, setLevel] = useState('Standard')
  const [qs, setQs] = useState<string[]>([])
  const [qa, setQa] = useState<{ q: string; a: string }[]>([])
  const [cur, setCur] = useState('')
  const [ans, setAns] = useState('')
  const [live, setLive] = useState(false)
  const [rep, setRep] = useState<InterviewRun | null>(null)
  const [openTip, setOpenTip] = useState('')

  const upd = (k: keyof Daf, v: string) => setForm({ ...form, [k]: v })
  function buildQs(n: number): string[] {
    const generic = Object.values(BANK).flat().map((x) => x.q)
    const d = dafQuestions(daf)
    const pick = mode.startsWith('DAF') ? [...d, ...generic] : mode.startsWith('Current') ? BANK['Opinion and current affairs'].map((x) => x.q).concat(generic) : mode.startsWith('Ethical') ? BANK['Situational and ethical'].map((x) => x.q).concat(generic) : [BANK['About you'][0].q, ...d, ...generic]
    return Array.from(new Set(pick)).slice(0, n)
  }
  function start() {
    if (!spend('interview')) return
    const list = buildQs(MODES[mode]); setQs(list); setQa([]); setCur(list[0]); setAns(''); setLive(true); setRep(null)
  }
  function submitAns() {
    if (!ans.trim()) return
    const next = [...qa, { q: cur, a: ans }]
    setQa(next); setAns('')
    const mainsDone = next.filter((x) => qs.includes(x.q)).length
    if (mainsDone >= qs.length) {
      const run: InterviewRun = { id: crypto.randomUUID(), at: new Date().toISOString(), mode, level, qa: next, report: analyse(next, daf) }
      store.set((s) => ({ interviews: [run, ...s.interviews].slice(0, 20) })); setRep(run); setLive(false); return
    }
    // follow-up that references the previous answer (level tough probes more)
    const wordsArr = ans.split(/\W+/).filter((w) => w.length > 6)
    const key = wordsArr.sort((a, b) => b.length - a.length)[0]
    const followed = next.filter((x) => !qs.includes(x.q)).length
    if (key && (level !== 'Friendly') && followed < (level === 'Tough' ? 3 : 1) && next.length % 2 === 1) {
      setCur(level === 'Tough' ? `You said “${key}”. What is the strongest argument against your view?` : `You mentioned “${key}”. Can you elaborate on that with an example?`)
    } else setCur(qs[mainsDone])
  }
  const panelist = PANEL[qa.length % PANEL.length]

  return (
    <div className="page" style={{ maxWidth: 940 }}>
      <div><h2>Interview Preparation</h2><p className="muted">Prepare for the Personality Test with your DAF, a question bank and an AI mock panel. The panel members are fictional.</p></div>
      <div className="ca-tabs">{([['mock', 'Mock interview'], ['daf', 'My DAF'], ['map', 'Question map'], ['bank', 'Practice bank']] as const).map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>

      {tab === 'daf' && <Card className="col" style={{ maxWidth: 640 }}>
        {([['hometown', 'Hometown / state / district'], ['education', 'Education'], ['optional', 'Optional subject'], ['hobbies', 'Hobbies and interests'], ['work', 'Work experience'], ['achievements', 'Achievements']] as const).map(([k, l]) => <Field key={k} label={l}><input className="input" value={form[k]} onChange={(e) => upd(k, e.target.value)} /></Field>)}
        <Button onClick={() => { store.set({ daf: form }); alert('DAF saved on this device.') }}>Save DAF</Button>
      </Card>}

      {tab === 'map' && <Card className="col">
        <div className="row between"><b>Likely questions from your DAF</b><Button variant="accent" cost={allowMap} onClick={() => { if (!daf) { alert('Fill and save your DAF first.'); return } if (spend('dafMap')) setShowMap(true) }}>Generate map</Button></div>
        {showMap && daf && dafQuestions(daf).map((q) => <div key={q} className="callout callout-info"><b>Likely question</b>{q}<div className="muted" style={{ marginTop: 4, fontSize: 'var(--fs-xs)' }}>How to prepare: collect 5 facts, one recent issue and your own view. Be ready for a follow-up.</div></div>)}
        {!showMap && <p className="muted">Save your DAF, then generate a prioritised list of questions and prep tips.</p>}
      </Card>}

      {tab === 'bank' && Object.entries(BANK).map(([cat, items]) => <Card key={cat} className="col"><b>{cat}</b>
        {items.map((it) => <div key={it.q}><button className="topic-row" style={{ width: '100%' }} onClick={() => setOpenTip(openTip === it.q ? '' : it.q)}><span className="grow" style={{ textAlign: 'left' }}>{it.q}</span></button>{openTip === it.q && <div className="callout callout-hook" style={{ marginTop: 6 }}><b>Answer framework</b>{it.tip}</div>}</div>)}
      </Card>)}

      {tab === 'mock' && !live && !rep && <>
        <Card className="col">
          <div className="row wrap"><Field label="Mode"><select className="select" value={mode} onChange={(e) => setMode(e.target.value)}>{Object.keys(MODES).map((m) => <option key={m}>{m}</option>)}</select></Field>
            <Field label="Difficulty"><select className="select" value={level} onChange={(e) => setLevel(e.target.value)}>{['Friendly', 'Standard', 'Tough'].map((m) => <option key={m}>{m}</option>)}</select></Field></div>
          <div className="row"><Button variant="accent" size="lg" cost={allowMock} onClick={start}><Mic size={18} /> Start mock interview</Button></div>
          <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Typed answers in this demo (voice and video analysis arrive with the backend). Nothing is recorded. Feedback bands are guidance, not UPSC marks.</p>
        </Card>
        {runs.length > 0 && <Card className="col"><b>Past mocks</b>{runs.map((r) => <button key={r.id} className="topic-row" onClick={() => setRep(r)}><span className="grow" style={{ textAlign: 'left' }}>{r.mode}<small>{new Date(r.at).toLocaleString()} · {r.level}</small></span><Badge tone="gold">{(r.report.dims.reduce((a, d) => a + d.score, 0) / r.report.dims.length).toFixed(1)}/10</Badge></button>)}</Card>}
      </>}

      {tab === 'mock' && live && (
        <Card className="col" style={{ padding: 24 }}>
          <div className="row between"><Badge tone="navy">{panelist} (AI panel)</Badge><span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Question {Math.min(qa.filter((x) => qs.includes(x.q)).length + 1, qs.length)} of {qs.length}</span></div>
          <h3 style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>{cur}</h3>
          <textarea className="textarea" placeholder="Answer as you would speak: calm, structured, honest." value={ans} onChange={(e) => setAns(e.target.value)} />
          <div className="row between"><Button variant="ghost" onClick={() => { setLive(false) }}>End without report</Button><Button variant="accent" disabled={!ans.trim()} onClick={submitAns}>Answer</Button></div>
        </Card>
      )}

      {rep && (
        <Card className="col">
          <div className="row between"><h3>Feedback report</h3><Button variant="ghost" size="sm" onClick={() => setRep(null)}>Close</Button></div>
          {rep.report.dims.map((d) => <div key={d.label}><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><b>{d.label}</b><span>{d.score}/10</span></div><div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>{d.note}</div></div>)}
          <div className="callout callout-info"><b>Strengths</b>{rep.report.strengths.map((s) => <div key={s}>• {s}</div>)}</div>
          <div className="callout callout-hook"><b>Top priorities</b>{rep.report.priorities.map((s) => <div key={s}>• {s}</div>)}</div>
          <div className="callout" style={{ background: 'var(--surface-2)' }}><b>7-day plan</b>Day 1-2: rewrite your intro and one-minute pitch. Day 3-4: prepare 5 DAF facts each. Day 5: ethical case drills. Day 6: current-affairs opinions with both sides. Day 7: repeat this mock.</div>
          <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>{rep.report.words} words, {rep.report.fillers} filler words. Transcript: {rep.qa.length} exchanges.</div>
          {!daf && <Button variant="secondary" size="sm" onClick={() => { setRep(null); setTab('daf') }}>Add your DAF for sharper questions</Button>}
        </Card>
      )}
    </div>
  )
}
