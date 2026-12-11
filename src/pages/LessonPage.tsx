import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, CheckCircle2, Clock, MessageCircle, Phone, Sparkles } from 'lucide-react'
import TutorChat from '../components/TutorChat'
import LiveCall from '../components/LiveCall'
import { Badge, Button, Card } from '../ui'
import { bodyFor, getSubject, lessonsOf } from '../data/syllabus'
import { store, useStore } from '../lib/store'

export default function LessonPage() {
  const { sid, lid } = useParams()
  const nav = useNavigate()
  const done = useStore((s) => s.lessonsDone)
  const [panel, setPanel] = useState<null | 'chat' | 'call'>(null)
  const subject = getSubject(sid)
  const ui = subject?.units.findIndex((u) => u.items.some((i) => i.id === lid)) ?? -1
  if (!subject || ui < 0) return <Navigate to="/learn" replace />
  const unit = subject.units[ui]
  const lessons = lessonsOf(unit)
  const idx = lessons.findIndex((l) => l.id === lid)
  const lesson = lessons[idx]
  const body = bodyFor(lesson.id)
  const isDone = done.includes(lesson.id)
  const nextL = lessons[idx + 1]

  function finish() {
    if (!isDone) store.set((s) => ({ lessonsDone: [...s.lessonsDone, lesson.id] }))
    store.completeTarget('t-lesson'); store.markActive()
    nav(nextL ? `/learn/${subject!.id}/${nextL.id}` : `/learn/${subject!.id}?u=${ui}`)
  }

  return (
    <div className="page" style={{ maxWidth: 760 }}>
      <div className="row" style={{ gap: 8 }}>
        <Button variant="ghost" size="sm" onClick={() => nav(`/learn/${subject.id}?u=${ui}`)}><ArrowLeft size={16} /></Button>
        <Link to="/learn" className="muted">Learn</Link><span className="muted">/</span>
        <Link to={`/learn/${subject.id}?u=${ui}`} className="muted">{subject.name}</Link><span className="muted">/</span><b>{unit.title}</b>
      </div>
      <Card style={{ padding: 32 }} className="prose">
        <Badge tone="navy"><Clock size={12} /> {lesson.mins} min</Badge>
        <h2 style={{ margin: '12px 0 16px' }}>{lesson.title}</h2>
        {body ? body.body.map((b, i) => (
          <div key={i}>
            {b.h && <h4>{b.h}</h4>}
            {b.p && <p>{b.p}</p>}
            {b.list && <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>}
            {b.mistake && <div className="callout callout-trap" style={{ margin: '12px 0' }}><b>Common mistake</b>{b.mistake}</div>}
          </div>
        )) : (
          <div className="callout callout-info">
            <b>Notes coming soon</b>
            Detailed notes for this lesson are still being written. Meanwhile, ask YoLearn to explain it or try some MCQs.
            <div className="row" style={{ marginTop: 12 }}>
              <Link to="/doubts" className="btn btn-secondary btn-sm"><Sparkles size={14} /> Ask YoLearn</Link>
              <Link to="/practice/mcq" className="btn btn-secondary btn-sm">Practice MCQs</Link>
            </div>
          </div>
        )}
        <Button variant="accent" onClick={finish} style={{ marginTop: 20 }}><CheckCircle2 size={16} /> {isDone ? 'Continue' : nextL ? 'Mark complete & next' : 'Mark complete'}</Button>
      </Card>
      <div className="tutor-bar">
        <span className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Stuck on <b style={{ color: 'var(--text)' }}>{lesson.title}</b>?</span>
        <div className="row">
          <Button variant="secondary" onClick={() => setPanel('chat')}><MessageCircle size={16} /> AI Tutor Chat</Button>
          <Button variant="primary" onClick={() => setPanel('call')}><Phone size={16} /> AI Live Call <span className="cost">Premium</span></Button>
        </div>
      </div>
      {panel === 'chat' && <TutorChat topic={lesson.title} onClose={() => setPanel(null)} />}
      {panel === 'call' && <LiveCall topic={lesson.title} onClose={() => setPanel(null)} />}
    </div>
  )
}
