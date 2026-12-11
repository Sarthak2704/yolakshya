import { Check, Crown, Lock } from 'lucide-react'
import { Badge, Button, Card } from '../ui'
import { PLANS, daysLeft, isPremium, store, useStore, type PlanId } from '../lib/store'
import { LIMITS, type Feature } from '../lib/access'

const ROWS: [string, string, string][] = [
  ['Learn lessons, subject books, summaries, mind maps', 'All, unlimited reading', 'Same + PDF downloads'],
  ['PYQs and topic-wise GS and CSAT practice', 'All questions with explanations', 'Plus full-length timed papers'],
  ['Mistake notebook and daily practice', 'Capture, view and revise', 'Plus personalised tests and insights'],
  ['Current affairs', 'Daily digest, 5 MCQs a day', 'Compilations, archive, unlimited MCQs, AI summary'],
  ['Mains PYQs', 'All questions, 5 model answers a month', 'All model answers'],
  ['Ask YoLearn and AI tutor', '5 messages a day', 'Unlimited (fair use)'],
  ['Answer evaluation and daily writing', '2 evaluations a month', 'Unlimited, handwritten upload'],
  ['Ranked mock tests and test series', '1 ranked mock a month', 'All mocks, rankings, analysis'],
  ['Interview prep', 'Practice question bank', 'Mock interviews, DAF question map, reports'],
  ['Maps and Shorts', 'Basic maps, 5 Shorts a day', 'AI maps, map quizzes, unlimited Shorts'],
  ['Optional subject', 'Selection guide and samples', 'Full preparation content'],
  ['Community', 'Read, 3 doubts a month', 'Unlimited posts, answers, peer review'],
]

export default function Plans() {
  const s = useStore((x) => x)
  const prem = isPremium(s)
  const paid = daysLeft(s.premiumUntil)
  const bonus = daysLeft(s.bonusUntil)
  const used = (Object.keys(LIMITS) as Feature[]).filter((f) => LIMITS[f].free > 0)

  function buy(p: PlanId) {
    if (confirm(`DEMO checkout: this activates ${PLANS[p].name} on this device only. No payment is taken. Continue?`)) store.subscribePlan(p)
  }

  return (
    <div className="page">
      <div><h2>Subscription & Plans</h2><p className="muted">Open learning for everyone. Premium adds unlimited AI, ranked mocks, interviews and more.</p></div>

      <Card tone="navy" className="row between wrap" style={{ padding: 24 }}>
        <div>
          <div style={{ color: '#b4c2d8' }}>Your plan</div>
          <h2 style={{ color: '#fff', margin: '4px 0' }}>{s.plan && paid > 0 ? PLANS[s.plan].name : bonus > 0 ? 'Premium (referral bonus)' : 'Free'}</h2>
          <div style={{ color: '#b4c2d8', fontSize: 'var(--fs-sm)' }}>
            {paid > 0 && <>Paid access: {paid} days left. </>}{bonus > 0 && <>Referral bonus: {bonus} days left. </>}{!prem && 'Upgrade any time. Cancel any time.'}
          </div>
        </div>
        {s.plan && paid > 0 && <Button variant="secondary" onClick={() => confirm('Cancel auto-renew and remove paid plan (demo)?') && store.cancelPlan()}>Cancel plan</Button>}
      </Card>

      <div className="grid grid-2">
        <Card className="col" style={{ borderColor: 'var(--border-strong)' }}>
          <Badge>Free</Badge><h2>₹0</h2><p className="muted">Open learning and practice, small AI allowance.</p>
          <Button variant="secondary" disabled>{prem ? 'Included' : 'Current plan'}</Button>
        </Card>
        <div className="grid grid-2" style={{ gap: 12 }}>
          <Card tone="gold" className="col"><Badge tone="navy">Monthly</Badge><h2>₹299<small className="muted" style={{ fontSize: 'var(--fs-sm)' }}> / month</small></h2><p className="muted">Auto-renew, cancel anytime.</p><Button variant="primary" onClick={() => buy('monthly')}><Crown size={16} /> Choose monthly</Button></Card>
          <Card tone="gold" className="col" style={{ outline: '2px solid var(--gold-500)' }}><Badge tone="navy">Best value · save 30%</Badge><h2>₹2,499<small className="muted" style={{ fontSize: 'var(--fs-sm)' }}> / year</small></h2><p className="muted">About ₹208 a month. Saves ₹1,089.</p><Button variant="accent" onClick={() => buy('yearly')}><Crown size={16} /> Choose yearly</Button></Card>
        </div>
      </div>
      <p className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Demo mode: checkout is simulated. Real payments (UPI AutoPay, cards, net banking), GST invoices and refunds are added with the backend.</p>

      <Card>
        <h4>Free vs Premium</h4>
        <div className="tbl-wrap" style={{ marginTop: 12 }}>
          <table className="tbl"><thead><tr><th>Capability</th><th>Free</th><th>Premium</th></tr></thead>
            <tbody>{ROWS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td>{b}</td><td><Check size={14} style={{ verticalAlign: -2, color: 'var(--success)' }} /> {c}</td></tr>)}</tbody></table>
        </div>
      </Card>

      {!prem && (
        <Card>
          <h4>Your free allowances</h4>
          <div style={{ marginTop: 8 }}>
            {used.map((f) => {
              const u = s.usage[f]; const cur = u && u.p === (LIMITS[f].per === 'day' ? new Date().toISOString().slice(0, 10) : new Date().toISOString().slice(0, 7)) ? u.n : 0
              return <div key={f} className="target"><div className="grow">{LIMITS[f].label}</div><Badge tone="gold">{Math.max(0, LIMITS[f].free - cur)} / {LIMITS[f].free} left {LIMITS[f].per === 'day' ? 'today' : 'this month'}</Badge></div>
            })}
            <div className="target"><div className="grow">Premium-only features</div><Badge><Lock size={10} /> {(Object.keys(LIMITS) as Feature[]).filter((f) => LIMITS[f].free === 0).length} features</Badge></div>
          </div>
        </Card>
      )}
    </div>
  )
}
