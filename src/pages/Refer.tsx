import { useState } from 'react'
import { Copy, Gift, Users } from 'lucide-react'
import { Badge, Button, Card, Progress } from '../ui'
import { addDays, daysLeft, store, useStore, type Invite } from '../lib/store'

export const REF = { perReferral: 7, welcome: 7, perMonth: 30, perYear: 90, banked: 60, maxReferrals: 15, milestones: { 5: 7, 10: 14 } as Record<number, number> }

function sum(gr: { at: string; days: number; reason: string }[], pre: string) { return gr.filter((g) => g.at.startsWith(pre)).reduce((a, g) => a + g.days, 0) }

/** Grant bonus days honouring the monthly, yearly and stored-balance caps. Returns days actually granted. */
export function grantDays(want: number, reason: string): number {
  const s = store.get()
  const now = new Date().toISOString()
  const m = REF.perMonth - sum(s.referral.grants, now.slice(0, 7))
  const y = REF.perYear - sum(s.referral.grants, now.slice(0, 4))
  const bank = REF.banked - daysLeft(s.bonusUntil)
  const days = Math.max(0, Math.min(want, m, y, bank))
  if (days > 0) store.set({ bonusUntil: addDays(s.bonusUntil, days), referral: { ...s.referral, grants: [{ at: now, days, reason }, ...s.referral.grants] } })
  return days
}

export default function Refer() {
  const r = useStore((s) => s.referral)
  const bonus = useStore((s) => s.bonusUntil)
  const [copied, setCopied] = useState(false)
  const [msg, setMsg] = useState('')
  const now = new Date().toISOString()
  const earnedM = sum(r.grants, now.slice(0, 7)), earnedY = sum(r.grants, now.slice(0, 4))
  const qualified = r.invites.filter((i) => i.status === 'Qualified').length

  function invite() {
    const names = ['Riya', 'Karan', 'Neha', 'Aditya', 'Sana', 'Vikram', 'Isha', 'Rahul']
    const name = names[r.invites.length % names.length]
    const inv: Invite = { id: crypto.randomUUID(), name, status: 'Qualified', at: now }
    store.set({ referral: { ...r, invites: [inv, ...r.invites] } })
    if (qualified + 1 > REF.maxReferrals) { setMsg(`${name} joined, but you reached ${REF.maxReferrals} counted referrals this year, so no days were added.`); return }
    let g = grantDays(REF.perReferral, `Referral: ${name} qualified`)
    const bonusDays = REF.milestones[qualified + 1]
    if (bonusDays) g += grantDays(bonusDays, `Milestone: ${qualified + 1} referrals`)
    setMsg(g > 0 ? `${name} qualified. +${g} Premium days added.` : `${name} qualified, but a cap was reached (see below), so no days were added.`)
  }

  return (
    <div className="page ca">
      <div className="ca-main">
        <div><h2>Refer & Earn</h2><p className="muted">Invite friends. When a friend verifies, onboards and studies, you both earn free Premium days.</p></div>
        <Card tone="gold" className="row between wrap">
          <div className="row"><div className="icon-box gold"><Gift size={22} /></div><div><b>Your referral code</b><div style={{ fontSize: 'var(--fs-2xl)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>{r.code}</div></div></div>
          <Button variant="primary" onClick={() => { navigator.clipboard?.writeText(`Join YoLakshya with my code ${r.code} and get ${REF.welcome} free Premium days.`).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 1500) }}><Copy size={16} /> {copied ? 'Copied' : 'Copy invite'}</Button>
        </Card>
        <Card className="col">
          <h4>How it works</h4>
          <div className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Your friend gets <b>{REF.welcome} Premium days</b> on signup. You get <b>{REF.perReferral} days</b> for each friend who becomes qualified (verified phone, onboarding done, and a first lesson or 10 MCQs within 7 days). Milestones: 5 referrals = +7 days, 10 referrals = +14 days.</div>
          <div className="row"><Button variant="accent" onClick={invite}><Users size={16} /> Simulate a friend joining (demo)</Button></div>
          {msg && <div className="callout callout-info">{msg}</div>}
        </Card>
        <Card className="col">
          <h4>Invites</h4>
          {r.invites.length === 0 && <p className="muted">No invites yet.</p>}
          {r.invites.map((i) => <div key={i.id} className="target"><div className="grow">{i.name}<div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>{new Date(i.at).toLocaleDateString()}</div></div><Badge tone={i.status === 'Qualified' ? 'success' : undefined}>{i.status}</Badge></div>)}
        </Card>
        <Card className="col">
          <h4>Days earned</h4>
          {r.grants.length === 0 && <p className="muted">Nothing earned yet.</p>}
          {r.grants.map((g, k) => <div key={k} className="target"><div className="grow">{g.reason}<div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>{new Date(g.at).toLocaleDateString()}</div></div><b style={{ color: 'var(--success)' }}>+{g.days}</b></div>)}
        </Card>
      </div>
      <aside className="ca-rail">
        <Card className="col">
          <h4>Your caps</h4>
          <div><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>This month</span><b>{earnedM} / {REF.perMonth}</b></div><Progress value={(earnedM / REF.perMonth) * 100} /></div>
          <div><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>This year</span><b>{earnedY} / {REF.perYear}</b></div><Progress value={(earnedY / REF.perYear) * 100} tone="navy" /></div>
          <div><div className="row between" style={{ fontSize: 'var(--fs-sm)' }}><span>Banked days</span><b>{daysLeft(bonus)} / {REF.banked}</b></div><Progress value={(daysLeft(bonus) / REF.banked) * 100} /></div>
          <div className="muted" style={{ fontSize: 'var(--fs-xs)' }}>Counted referrals this year: {Math.min(r.invites.length, REF.maxReferrals)} / {REF.maxReferrals}. Bonus days have no cash value.</div>
        </Card>
      </aside>
    </div>
  )
}
