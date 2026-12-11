import { useMemo, useState } from 'react'
import { BadgeCheck, Bot, Flag, MessageSquare, ThumbsUp } from 'lucide-react'
import { Badge, Button, Card, Field } from '../ui'
import { askDoubt } from '../lib/ai'
import { gate, spend, useAllowance } from '../lib/access'
import { isPremium, store, useStore, type Answer, type Post } from '../lib/store'

const SEED: Post[] = [
  { id: 's1', title: 'Difference between repo rate and reverse repo rate?', body: 'I keep mixing these up in Prelims. Any easy way to remember?', tags: ['Economy', 'Monetary policy'], by: 'EcoEagle42', at: '2026-12-01T08:00:00Z', votes: 14, answers: [{ id: 'a1', text: 'Repo = RBI lends to banks. Reverse repo = RBI borrows from banks. Hook: Repo = RBI gives.', by: 'Mentor team', kind: 'verified', at: '2026-12-01T09:00:00Z' }] },
  { id: 's2', title: 'How to start answer writing in 2 months?', body: 'I am a beginner. How many answers per day are realistic?', tags: ['Mains', 'Strategy'], by: 'NoteNinja17', at: '2026-12-03T10:00:00Z', votes: 9, answers: [{ id: 'a2', text: 'Start with one 10-marker a day, timed. Review with the evaluator, then add one more.', by: 'PYQPilot31', kind: 'peer', at: '2026-12-03T12:00:00Z' }] },
  { id: 's3', title: 'Is Article 21 only about life?', body: 'Why does the Supreme Court keep expanding it?', tags: ['Polity', 'Fundamental Rights'], by: 'PolityPro58', at: '2026-12-05T07:00:00Z', votes: 5, answers: [] },
]
const PEER_QUEUE = [
  { id: 'pq1', q: 'Discuss the role of the moderates in shaping the Indian freedom struggle. (10 marks)', a: 'The moderates used petitions, prayers and protests. They built early political awareness and exposed economic drain through Naoroji. Their limits were narrow social base and faith in British justice. However, they prepared the ground for mass politics.' },
  { id: 'pq2', q: 'Critically examine the challenges of demographic transition in India. (15 marks)', a: 'India is moving to lower fertility and an ageing population. The dividend needs jobs and skills. States differ: south is ageing, north is young. A way forward is skilling, women participation and social security.' },
]

export default function Community() {
  const posts = useStore((s) => s.posts)
  const me = useStore((s) => s.user?.name ?? 'You')
  const reviews = useStore((s) => s.peerReviews)
  const credits = useStore((s) => s.reviewCredits)
  const evals = useStore((s) => s.evaluations)
  const shared = useStore((s) => s.sharedEvals)
  const prem = useStore(isPremium)
  const allow = useAllowance('doubtPost')
  const [tab, setTab] = useState<'doubts' | 'peer'>('doubts')
  const [title, setTitle] = useState(''); const [body, setBody] = useState(''); const [q, setQ] = useState('')
  const [open, setOpen] = useState(''); const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [rev, setRev] = useState<{ id: string; c: number; s: number; e: number; l: number; text: string } | null>(null)
  const [msg, setMsg] = useState('')
  const all = useMemo(() => [...posts, ...SEED], [posts])
  const handle = 'Aspirant' + (me.length * 7 + 11)
  const similar = title.length > 5 ? all.filter((p) => title.toLowerCase().split(/\W+/).some((w) => w.length > 4 && p.title.toLowerCase().includes(w))).slice(0, 3) : []
  const shown = all.filter((p) => !q || (p.title + p.body + p.tags.join(' ')).toLowerCase().includes(q.toLowerCase()))

  async function post() {
    if (!title.trim() || busy) return
    if (!spend('doubtPost')) return
    setBusy(true)
    const id = crypto.randomUUID()
    const ai = await askDoubt(title + ' ' + body)
    const p: Post = { id, title, body, tags: ['Doubt'], by: handle, at: new Date().toISOString(), votes: 0, answers: [{ id: crypto.randomUUID(), text: ai, by: 'YoLearn AI draft', kind: 'ai', at: new Date().toISOString() }] }
    store.set((s) => ({ posts: [p, ...s.posts] })); setTitle(''); setBody(''); setBusy(false); setOpen(id)
  }
  function upd(id: string, f: (p: Post) => Post) {
    if (SEED.some((p) => p.id === id)) { const seeded = SEED.find((p) => p.id === id)!; store.set((s) => ({ posts: [f(seeded), ...s.posts.filter((x) => x.id !== id)] })) }
    else store.set((s) => ({ posts: s.posts.map((p) => (p.id === id ? f(p) : p)) }))
  }
  function answer(p: Post) {
    if (!reply.trim()) return
    if (!prem && !gate('doubtPost', 'Posting answers is a Premium feature. Reading and asking doubts stay free.')) return
    const a: Answer = { id: crypto.randomUUID(), text: reply, by: handle, kind: 'peer', at: new Date().toISOString() }
    upd(p.id, (x) => ({ ...x, answers: [...x.answers, a] })); setReply('')
  }
  function submitReview() {
    if (!rev) return
    if (rev.text.trim().length < 15) { setMsg('Write at least one specific comment.'); return }
    store.set((s) => ({ peerReviews: [{ id: crypto.randomUUID(), answerId: rev.id, marks: Math.round(((rev.c + rev.s + rev.e + rev.l) / 4) * 10) / 10, comment: rev.text, at: new Date().toISOString() }, ...s.peerReviews], reviewCredits: s.reviewCredits + 1 }))
    setRev(null); setMsg('Review submitted. +1 review credit.')
  }
  function request(id: string) {
    if (credits < 1) { setMsg('You need 1 review credit. Review someone else’s answer first (give-to-get).'); return }
    if (!spend('peerReview')) return
    const mk = (n: number, t: string) => ({ id: crypto.randomUUID(), answerId: id, marks: n, comment: t, at: new Date().toISOString() })
    store.set((s) => ({ reviewCredits: s.reviewCredits - 1, peerReviews: [mk(6.5, 'Good structure. Add one data point or a committee name in the body.'), mk(7, 'Intro is strong. Conclusion should link to a constitutional value. (demo reviewer)'), ...s.peerReviews] }))
    setMsg('Two anonymous reviews received (simulated in demo).')
  }

  return (
    <div className="page" style={{ maxWidth: 900 }}>
      <div className="row between wrap"><div><h2>Community</h2><p className="muted">Pseudonymous doubts and peer answer review. No direct messages. Be kind and stay on topic.</p></div><Badge tone="gold">{credits} review credits</Badge></div>
      <div className="ca-tabs"><button className={tab === 'doubts' ? 'on' : ''} onClick={() => setTab('doubts')}>Doubts</button><button className={tab === 'peer' ? 'on' : ''} onClick={() => setTab('peer')}>Peer review</button></div>
      {msg && <div className="callout callout-info">{msg}</div>}

      {tab === 'doubts' && <>
        <Card className="col">
          <b>Ask a doubt <span className="muted" style={{ fontWeight: 400, fontSize: 'var(--fs-xs)' }}>({allow})</span></b>
          <input className="input" placeholder="Title, e.g. Why is Article 32 called the heart of the Constitution?" value={title} onChange={(e) => setTitle(e.target.value)} />
          {similar.length > 0 && <div className="callout callout-hook"><b>Similar doubts already asked</b>{similar.map((s) => <div key={s.id}>• {s.title}</div>)}</div>}
          <textarea className="textarea" style={{ minHeight: 70 }} placeholder="Details (optional)" value={body} onChange={(e) => setBody(e.target.value)} />
          <div className="row between"><span className="muted" style={{ fontSize: 'var(--fs-xs)' }}>An AI draft answer (labelled AI) is added instantly. Guidelines: no ads, no personal info, no pasted paid notes.</span><Button variant="accent" disabled={busy || !title.trim()} onClick={post}>{busy ? 'Posting…' : 'Post doubt'}</Button></div>
        </Card>
        <input className="input" placeholder="Search doubts…" value={q} onChange={(e) => setQ(e.target.value)} />
        {shown.map((p) => (
          <Card key={p.id} className="col">
            <button className="hist-row" onClick={() => setOpen(open === p.id ? '' : p.id)}>
              <span className="grow" style={{ textAlign: 'left' }}><b>{p.title}</b><small className="muted" style={{ display: 'block' }}>{p.by} · {new Date(p.at).toLocaleDateString()} · {p.tags.join(', ')}</small></span>
              <Badge><MessageSquare size={10} /> {p.answers.length}</Badge><Badge><ThumbsUp size={10} /> {p.votes}</Badge>
            </button>
            {open === p.id && <div className="col">
              {p.body && <p className="muted">{p.body}</p>}
              {p.answers.map((a) => (
                <div key={a.id} className="callout" style={{ background: a.kind === 'verified' ? '#e4f0ea' : a.kind === 'ai' ? 'var(--navy-50)' : 'var(--surface-2)', whiteSpace: 'pre-wrap' }}>
                  <b>{a.kind === 'ai' ? <><Bot size={12} /> AI draft</> : a.kind === 'verified' ? <><BadgeCheck size={12} /> Verified by mentor</> : 'Community answer'} · {a.by}{p.accepted === a.id && ' · ✓ accepted'}</b>{a.text}
                  {p.by === handle && p.accepted !== a.id && <div><Button size="sm" variant="ghost" onClick={() => upd(p.id, (x) => ({ ...x, accepted: a.id }))}>Accept answer</Button></div>}
                </div>
              ))}
              <div className="row"><input className="input" placeholder="Write an answer…" value={reply} onChange={(e) => setReply(e.target.value)} /><Button size="sm" onClick={() => answer(p)}>Answer</Button></div>
              <div className="row"><Button size="sm" variant="secondary" onClick={() => upd(p.id, (x) => ({ ...x, votes: x.votes + 1 }))}><ThumbsUp size={12} /> Upvote</Button><Button size="sm" variant="ghost" onClick={() => setMsg('Reported to moderators (demo). Thank you.')}><Flag size={12} /> Report</Button></div>
            </div>}
          </Card>
        ))}
      </>}

      {tab === 'peer' && <>
        <Card className="col"><b>Review an anonymous answer (earn credits)</b>
          {PEER_QUEUE.map((p) => (
            <div key={p.id} className="card col" style={{ gap: 8 }}>
              <b style={{ fontWeight: 500 }}>{p.q}</b><p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{p.a}</p>
              {rev?.id === p.id ? <div className="col">
                {([['c', 'Content'], ['s', 'Structure'], ['e', 'Examples'], ['l', 'Language']] as const).map(([k, l]) => <div key={k} className="row"><span style={{ width: 90, fontSize: 'var(--fs-sm)' }}>{l}</span><input type="range" min={1} max={10} value={rev[k]} onChange={(e) => setRev({ ...rev, [k]: +e.target.value })} /><b>{rev[k]}</b></div>)}
                <Field label="One thing to improve"><textarea className="textarea" style={{ minHeight: 60 }} value={rev.text} onChange={(e) => setRev({ ...rev, text: e.target.value })} /></Field>
                <div className="row"><Button size="sm" onClick={submitReview}>Submit review</Button><Button size="sm" variant="ghost" onClick={() => setRev(null)}>Cancel</Button></div>
              </div> : <div><Button size="sm" variant="secondary" onClick={() => setRev({ id: p.id, c: 5, s: 5, e: 5, l: 5, text: '' })}>Review this answer</Button></div>}
            </div>
          ))}
          <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>You have submitted {reviews.filter((r) => PEER_QUEUE.some((p) => p.id === r.answerId)).length} reviews. Reviewers are anonymous; reviews are checked against AI scores for outliers.</div>
        </Card>
        <Card className="col"><b>My answers shared for peer review</b>
          {shared.length === 0 && <p className="muted">Share an answer from Daily Writing to get peer reviews.</p>}
          {shared.map((id) => { const e = evals.find((x) => x.id === id); if (!e) return null; const rs = reviews.filter((r) => r.answerId === id); return (
            <div key={id} className="card col" style={{ gap: 6 }}><b style={{ fontWeight: 500 }}>{e.question}</b><div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>AI score: {e.result.marks}/{e.result.outOf}</div>
              {rs.map((r) => <div key={r.id} className="callout callout-info"><b>Peer review · {r.marks}/10</b>{r.comment}</div>)}
              {rs.length === 0 && <div><Button size="sm" variant="accent" onClick={() => request(id)}>Request peer review (1 credit)</Button></div>}
            </div>) })}
        </Card>
      </>}
    </div>
  )
}
