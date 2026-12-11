import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TESTS, testMax } from '../data/tests'
import { useStore } from '../lib/store'
import { useAllowance } from '../lib/access'

export default function Tests() {
  const allow = useAllowance('test')
  const nav = useNavigate()
  const attempts = useStore((s) => s.testAttempts)
  const [tab, setTab] = useState<'class' | 'series'>('class')
  const [subject, setSubject] = useState('Subjects')
  const [att, setAtt] = useState('My attempts')
  const [type, setType] = useState('Test types')
  const [sort, setSort] = useState('Newest first')

  const subjects = useMemo(() => Array.from(new Set(TESTS.map((t) => t.subject))), [])
  const rows = useMemo(() => {
    let r = TESTS.filter((t) => t.kind === tab)
    if (subject !== 'Subjects') r = r.filter((t) => t.subject === subject)
    if (type !== 'Test types') r = r.filter((t) => t.type === type)
    if (att === 'Attempted') r = r.filter((t) => attempts[t.id])
    if (att === 'Not attempted') r = r.filter((t) => !attempts[t.id])
    if (sort === 'Name (A–Z)') r = [...r].sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === 'Oldest first') r = [...r].reverse()
    return r
  }, [tab, subject, type, att, sort, attempts])

  return (
    <div className="page" style={{ maxWidth: 1080 }}>
      <div className="ca-tabs">
        <button className={tab === 'class' ? 'on' : ''} onClick={() => setTab('class')}>Class Tests</button>
        <button className={tab === 'series' ? 'on' : ''} onClick={() => setTab('series')}>Test Series</button>
      </div>

      <div className="row between wrap">
        <div className="row wrap">
          <select className="select" style={{ width: 'auto' }} value={subject} onChange={(e) => setSubject(e.target.value)}><option>Subjects</option>{subjects.map((s) => <option key={s}>{s}</option>)}</select>
          <select className="select" style={{ width: 'auto' }} value={att} onChange={(e) => setAtt(e.target.value)}>{['My attempts', 'Attempted', 'Not attempted'].map((s) => <option key={s}>{s}</option>)}</select>
          <select className="select" style={{ width: 'auto' }} value={type} onChange={(e) => setType(e.target.value)}>{['Test types', 'GS', 'CSAT', 'Current Affairs'].map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <select className="select" style={{ width: 'auto' }} value={sort} onChange={(e) => setSort(e.target.value)}>{['Newest first', 'Oldest first', 'Name (A–Z)'].map((s) => <option key={s}>{s}</option>)}</select>
      </div>

      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Test name</th><th># Questions</th><th>Max marks</th><th>Time</th><th>Topics</th><th /></tr></thead>
          <tbody>
            {rows.map((t) => {
              const a = attempts[t.id]
              return (
                <tr key={t.id}>
                  <td><b style={{ fontWeight: 500 }}>{t.name}</b>{a && <div className="muted" style={{ fontSize: 12 }}>Last score: {a.score} / {a.max}</div>}</td>
                  <td>{t.ids.length}</td><td>{testMax(t)}</td><td>{t.mins} min</td><td className="muted">{t.topics}</td>
                  <td style={{ textAlign: 'right' }}><button className="btn btn-secondary btn-sm" onClick={() => nav(`/tests/${t.id}`)}>{a ? 'Reattempt' : 'Attempt Now'}</button></td>
                </tr>
              )
            })}
            {rows.length === 0 && <tr><td colSpan={6} className="muted" style={{ textAlign: 'center', padding: 32 }}>No tests match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Ranked mocks: {allow}. Sample tests built from the demo question bank; negative marking is one third of a correct answer.</p>
    </div>
  )
}
