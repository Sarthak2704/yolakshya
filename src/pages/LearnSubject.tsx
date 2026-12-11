import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, BookOpen, FileText, GraduationCap, Lock } from 'lucide-react'
import BookDrawer from '../components/BookDrawer'
import { SUBJECTS, getSubject, lessonsOf, unitDone } from '../data/syllabus'
import { useStore } from '../lib/store'
import { Button } from '../ui'

export default function LearnSubject() {
  const { sid } = useParams()
  const subject = getSubject(sid)
  const done = useStore((s) => s.lessonsDone)
  const [sp, setSp] = useSearchParams()
  const nav = useNavigate()
  const [book, setBook] = useState(false)
  if (!subject) return <Navigate to="/learn" replace />

  const firstOpen = Math.max(0, subject.units.findIndex((u) => !unitDone(u, done)))
  const ui = Math.min(Number(sp.get('u') ?? firstOpen), subject.units.length - 1)
  const unit = subject.units[ui]
  const next = subject.units[ui + 1]
  const lessons = lessonsOf(unit)
  const sheets = unit.items.length - lessons.length
  const current = lessons.find((l) => !done.includes(l.id))?.id
  let n = 0

  const setUnit = (i: number) => setSp({ u: String(i) }, { replace: true })

  return (
    <div className="page lrn">
      <div className="lrn-main">
      <div className="row" style={{ gap: 8 }}>
        <Button variant="ghost" size="sm" onClick={() => nav('/learn')}><ArrowLeft size={16} /></Button>
        <Link to="/learn" className="muted">Learn</Link><span className="muted">/</span><b>{subject.name}</b>
      </div>

      <div className="row wrap">
        <select className="select" style={{ width: 'auto' }} value={subject.id} onChange={(e) => nav(`/learn/${e.target.value}`)}>
          {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select className="select" style={{ width: 'auto' }} value={ui} onChange={(e) => setUnit(Number(e.target.value))}>
          {subject.units.map((u, i) => <option key={u.id} value={i}>Unit {i + 1}{unitDone(u, done) ? ' ✓' : ''}</option>)}
        </select>
      </div>

      <div className="unit-head">
        <div>
          <div className="unit-kicker">Unit {ui + 1}</div>
          <h2>{unit.title}</h2>
          <div className="row muted" style={{ fontSize: 'var(--fs-sm)', gap: 18, marginTop: 8 }}>
            <span className="row" style={{ gap: 6 }}><GraduationCap size={15} /> {lessons.length} Lessons</span>
            <span className="row" style={{ gap: 6 }}><FileText size={15} /> {sheets} Practice Sheets</span>
          </div>
        </div>
      </div>

      <div className="path">
        {unit.items.map((it) => {
          const isLesson = it.type === 'lesson'
          const isDone = isLesson && done.includes(it.id)
          const isCurrent = it.id === current
          if (isLesson) n++
          const go = () => nav(isLesson ? `/learn/${subject.id}/${it.id}` : '/practice/mcq')
          return (
            <div key={it.id} className="path-row">
              <span className={`path-node ${isLesson ? '' : 'sheet'} ${isDone ? 'done' : ''} ${isCurrent ? 'cur' : ''}`}>
                {isLesson ? (isDone ? '✓' : n) : <FileText size={16} />}
              </span>
              <button className={`path-card ${isCurrent ? 'cur' : ''}`} onClick={go}>
                <b>{it.title}</b>
                <span>{isLesson ? `${it.mins}m` : `${it.mcqs} MCQs`}</span>
                {isCurrent && <i className="path-start">Start</i>}
              </button>
            </div>
          )
        })}
      </div>

      <div className="pdf-card">
        <div><b>Download PDF for this Unit</b><div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Coming with paid plans</div></div>
        <span className="icon-box"><Lock size={18} /></span>
      </div>

      {next && (
        <div className="unit-next">
          <div>
            <div className="unit-kicker">Unit {ui + 2}</div>
            <h3>{next.title}</h3>
            <div className="row muted" style={{ fontSize: 'var(--fs-sm)', gap: 18, marginTop: 6 }}>
              <span>{lessonsOf(next).length} Lessons</span><span>{next.items.length - lessonsOf(next).length} Practice Sheets</span>
            </div>
          </div>
          <Button variant="secondary" onClick={() => { setUnit(ui + 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Jump to Next</Button>
        </div>
      )}
      </div>

      <aside className="lrn-rail">
        <div className="book-card">
          <div className="book-cover"><BookOpen size={30} /><b>{subject.name}</b><small>Handbook</small></div>
          <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{subject.units.length} chapters · summaries, mind maps, quizzes and PYQs</div>
          <Button variant="primary" block onClick={() => setBook(true)}><BookOpen size={16} /> Open Book</Button>
        </div>
      </aside>
      {book && <BookDrawer subject={subject} onClose={() => setBook(false)} />}
    </div>
  )
}
