import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { GROUPS, SUBJECTS, unitDone } from '../data/syllabus'
import { store, useStore, type User } from '../lib/store'
import { Segmented } from '../ui'

export function SubjectIcon({ name, size = 40 }: { name: string; size?: number }) {
  const I = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.BookOpen
  return <I size={size} strokeWidth={1.5} />
}

export default function Learn() {
  const done = useStore((s) => s.lessonsDone)
  const stage = useStore((s) => s.user?.stage ?? 'Both')
  const setStage = (st: User['stage']) => store.set((s) => ({ user: s.user ? { ...s.user, stage: st } : s.user }))
  const blurb = { Prelims: 'Fact-dense lessons, trap callouts, a practice sheet per unit, PYQ-first revision and a CSAT track.', Mains: 'Analytical lessons with keywords and dimensions, answer-writing prompts after each unit, and GS 1 to 4 plus Essay tracks.', Both: 'One integrated path. Each unit shows the Prelims layer and the Mains layer, so shared topics are taught once.' }[stage]
  return (
    <div className="page">
      <div><h1>Select Subject</h1><p className="muted" style={{ marginTop: 4 }}>Lessons and practice sheets are always free.</p></div>
      <div className="path-banner"><div style={{ maxWidth: 560 }}><b>Your learning path: {stage}</b><div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>{blurb} Switching keeps your completed lessons.</div></div><Segmented value={stage} options={['Prelims', 'Mains', 'Both'] as const} onChange={setStage} /></div>
      {GROUPS.map((g, gi) => (
        <section key={g}>
          <div className="subj-group">{g}</div>
          <div className="subj-grid">
            {SUBJECTS.filter((s) => s.group === g).map((s) => {
              const completed = s.units.filter((u) => unitDone(u, done)).length
              return (
                <Link key={s.id} to={`/learn/${s.id}`} className="subj">
                  <div className={`subj-cover g${gi}`}>
                    {s.mains && <span className="subj-tag">MAINS</span>}
                    <SubjectIcon name={s.icon} size={44} />
                    <b>{s.name}</b>
                  </div>
                  <div className="subj-foot">
                    <div className="progress"><span style={{ width: `${(completed / s.units.length) * 100}%` }} /></div>
                    <small>{s.units.length} units · {completed} completed</small>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
