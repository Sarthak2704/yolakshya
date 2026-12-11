import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, ClipboardCheck, Flame, Newspaper, Sparkles, PenLine, Target } from 'lucide-react'
import { Badge, Button, Card, Progress } from '../ui'
import { isPremium, store, streak, today, useStore } from '../lib/store'
import { DAILY_TARGETS } from '../data/content'
import { nextLesson, totalLessonCount } from '../data/syllabus'

const QUICK = [
  { to: '/practice', title: 'GS Practice', desc: 'Practice with traps & memory hooks', icon: ClipboardCheck, cost: 'Free' },
  { to: '/mains', title: 'Mains Evaluation', desc: 'Marks + feedback in 60 seconds', icon: PenLine, cost: '2 free / month' },
  { to: '/doubts', title: 'Ask YoLearn', desc: 'Your AI mentor, 24x7', icon: Sparkles, cost: '5 free / day' },
  { to: '/daily-practice', title: 'Daily Practice', desc: 'Revise your mistakes + weak topics', icon: ClipboardCheck, cost: 'Free' },
  { to: '/writing', title: 'Daily Writing', desc: 'One timed answer, first eval free', icon: PenLine, cost: 'Streak' },
  { to: '/interview', title: 'Interview Prep', desc: 'DAF map and AI mock panel', icon: Sparkles, cost: 'Premium' },
  { to: '/refer', title: 'Refer & Earn', desc: 'Earn free Premium days', icon: Sparkles, cost: 'Up to 90 days' },
  { to: '/news', title: 'Daily News', desc: 'Editorials simplified for UPSC', icon: Newspaper, cost: 'Free to read' },
]

export default function Dashboard() {
  const s = useStore((x) => x)
  const nav = useNavigate()
  const done = s.targetsDone[today()] ?? []
  const pct = (done.length / DAILY_TARGETS.length) * 100
  const acc = s.mcqAnswered ? Math.round((s.mcqCorrect / s.mcqAnswered) * 100) : 0
  const totalLessons = totalLessonCount()
  const resume = nextLesson(s.lessonsDone)

  return (
    <div className="page">
      <Card tone="navy" style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
        <div className="row between wrap" style={{ gap: 20 }}>
          <div style={{ maxWidth: 520 }}>
            <Badge tone="gold"><Flame size={12} /> {streak(s.activeDays)} day streak</Badge>
            <h2 style={{ marginTop: 12 }}>Your journey to LBSNAA starts today</h2>
            <p style={{ color: '#b4c2d8', marginTop: 8 }}>{isPremium(s) ? 'Premium is active.' : 'You are on the free plan.'} Finish today’s targets to keep your streak alive.</p>
            <div className="row" style={{ marginTop: 16 }}>
              <Button variant="accent" onClick={() => nav('/targets')}>Today’s targets <ArrowRight size={16} /></Button>
              {resume && <Button variant="secondary" onClick={() => nav(`/learn/${resume.subject.id}/${resume.lesson.id}`)}>Resume lesson</Button>}
            </div>
          </div>
          <div style={{ minWidth: 200, color: '#fff' }}>
            <div className="stat"><span className="v" style={{ color: '#fff' }}>{done.length}/{DAILY_TARGETS.length}</span><span className="l" style={{ color: '#b4c2d8' }}>targets done today</span></div>
            <div style={{ marginTop: 10 }}><Progress value={pct} /></div>
          </div>
        </div>
      </Card>

      <div className="grid grid-4">
        {[
          { v: s.mcqAnswered, l: 'MCQs attempted' },
          { v: `${acc}%`, l: 'Accuracy' },
          { v: s.mainsEvaluated, l: 'Answers evaluated' },
          { v: `${s.lessonsDone.length}/${totalLessons}`, l: 'Lessons completed' },
        ].map((x) => <Card key={x.l}><div className="stat"><span className="v">{x.v}</span><span className="l">{x.l}</span></div></Card>)}
      </div>

      <div>
        <h3 style={{ marginBottom: 12 }}>Start practicing</h3>
        <div className="grid grid-4">
          {QUICK.map(({ to, title, desc, icon: Icon, cost }) => (
            <Link key={to} to={to}>
              <Card hover style={{ height: '100%' }}>
                <div className="icon-box"><Icon size={22} /></div>
                <h4 style={{ marginTop: 12 }}>{title}</h4>
                <p className="muted" style={{ fontSize: 'var(--fs-sm)', margin: '4px 0 12px' }}>{desc}</p>
                <Badge tone="gold">{cost}</Badge>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-2">
        <Card>
          <div className="row between"><h4><Target size={16} style={{ verticalAlign: -2 }} /> Your targets</h4><Link to="/targets" className="muted" style={{ fontSize: 'var(--fs-sm)' }}>View all</Link></div>
          <div style={{ marginTop: 8 }}>
            {DAILY_TARGETS.map((t) => (
              <Link key={t.id} to={t.to} className="target">
                <span className={`check ${done.includes(t.id) ? 'done' : ''}`}>{done.includes(t.id) && '✓'}</span>
                <div className="grow"><b style={{ fontSize: 'var(--fs-sm)' }}>{t.title}</b><div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>{t.meta}</div></div>
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <h4><BookOpen size={16} style={{ verticalAlign: -2 }} /> Continue learning</h4>
          {resume ? (
            <div style={{ marginTop: 12 }}>
              <Badge tone="navy">{resume.subject.name} · {resume.unit.title}</Badge>
              <h3 style={{ margin: '10px 0 4px' }}>{resume.lesson.title}</h3>
              <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{resume.lesson.mins} min read · free</p>
              <Progress value={(s.lessonsDone.length / totalLessons) * 100} tone="navy" />
              <Button style={{ marginTop: 16 }} onClick={() => nav(`/learn/${resume.subject.id}/${resume.lesson.id}`)}>Continue</Button>
            </div>
          ) : <p className="muted" style={{ marginTop: 12 }}>You’ve completed every lesson. More coming soon!</p>}
        </Card>
      </div>

      <div className="row muted" style={{ fontSize: 'var(--fs-xs)' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => { if (confirm('Reset all demo data and restart onboarding?')) store.reset() }}>Reset demo data</button>
      </div>
    </div>
  )
}
