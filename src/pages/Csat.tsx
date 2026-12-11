import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpenText, Brain, Calculator, Puzzle } from 'lucide-react'
import { Card } from '../ui'
import { CSAT_MCQS } from '../data/tests'

const CAT: Record<string, { icon: typeof Calculator; group: string }> = {
  'Number System': { icon: Calculator, group: 'Quantitative Aptitude' },
  'Quantitative Aptitude': { icon: Calculator, group: 'Quantitative Aptitude' },
  'Permutation & Combination': { icon: Calculator, group: 'Quantitative Aptitude' },
  'Seating Arrangement & Puzzles': { icon: Puzzle, group: 'Logical Reasoning' },
  Assumption: { icon: BookOpenText, group: 'Comprehension' },
  'Inference & Implication': { icon: Brain, group: 'Comprehension' },
}

export default function Csat() {
  const nav = useNavigate()
  const topics = Array.from(new Set(CSAT_MCQS.map((m) => m.topic!)))
  return (
    <div className="page ca">
      <div className="ca-main">
        <div className="hero-strip">
          <div>
            <h2>Practice CSAT Questions</h2>
            <p className="muted">Quantitative aptitude, reasoning and comprehension, with the shortcut behind every answer.</p>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => nav('/practice/mcq?set=csat')}>Start Practice <ArrowRight size={16} /></button>
          </div>
          <Calculator size={72} strokeWidth={1.2} className="hero-ico" />
        </div>

        <h3>Important Topics</h3>
        <div className="grid grid-2">
          {topics.map((t) => {
            const { icon: Icon, group } = CAT[t] ?? CAT.Assumption
            return (
              <button key={t} className="topic-row" onClick={() => nav(`/practice/mcq?set=csat&subject=${encodeURIComponent(t)}`)}>
                <span className="icon-box gold"><Icon size={20} /></span>
                <span className="grow" style={{ textAlign: 'left' }}><b>{t}</b><small>{group}</small></span>
              </button>
            )
          })}
        </div>
      </div>

      <aside className="ca-rail">
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div className="csat-cover"><b>CSAT</b><span>PREPARATION</span><small>Practice sets and mock tests</small></div>
          <div className="col" style={{ padding: 16 }}>
            <b>Start your CSAT preparation</b>
            <Link to="/tests" className="btn btn-secondary">Take a CSAT mock test</Link>
          </div>
        </Card>
      </aside>
    </div>
  )
}
