import { useState } from 'react'
import { Badge, Button, Card, Field, Logo, Progress, Segmented, PlanPill } from '../ui'

const BRAND = [
  ['Ink', '#0A1215'], ['Midnight Navy', '#0A2857'], ['Steel Blue', '#254A72'], ['Olive', '#565141'],
  ['Sand', '#A38C65'], ['Sunrise Gold', '#C8904B'], ['Stone', '#787467'], ['Paper', '#F9F9F8'],
]

export default function DesignSystem() {
  const [seg, setSeg] = useState<'One' | 'Two'>('One')
  return (
    <div className="page">
      <div><h1>YoLakshya Design System</h1><p className="muted">Derived from the BrightPath AI education branding: midnight navy, steel blue and a sunrise-gold doorway of light. Tokens live in <code>src/styles/tokens.css</code>.</p></div>

      <Card className="col"><h4>Logo</h4>
        <div className="row wrap" style={{ gap: 32 }}>
          <Logo size={56} />
          <div style={{ background: 'var(--navy-900)', padding: 16, borderRadius: 12 }}><Logo size={40} light /></div>
          <Logo size={44} text={false} />
        </div>
      </Card>

      <Card className="col"><h4>Brand palette</h4>
        <div className="grid grid-4">{BRAND.map(([n, c]) => <div key={c} className="swatch" style={{ background: c, color: ['#F9F9F8', '#A38C65', '#C8904B'].includes(c) ? '#0A1215' : '#fff' }}>{n}<br />{c}</div>)}</div>
      </Card>

      <Card className="col"><h4>Typography</h4>
        <h1>Display — Fraunces 36</h1><h2>Heading — Fraunces 28</h2><h3>Subheading — Fraunces 22</h3>
        <p>Body — Plus Jakarta Sans 16. The quick brown fox jumps over the lazy dog.</p>
        <p className="muted" style={{ fontSize: 'var(--fs-sm)' }}>Caption — Plus Jakarta Sans 14, muted.</p>
      </Card>

      <Card className="col"><h4>Buttons</h4>
        <div className="row wrap">
          <Button>Primary</Button><Button variant="accent">Accent</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button>
          <Button variant="accent" cost="3 free left">With note</Button><Button disabled>Disabled</Button><Button size="sm">Small</Button><Button size="lg">Large</Button>
        </div>
      </Card>

      <div className="grid grid-2">
        <Card className="col"><h4>Badges & pills</h4>
          <div className="row wrap"><Badge>Default</Badge><Badge tone="gold">Gold</Badge><Badge tone="navy">Navy</Badge><Badge tone="success">Success</Badge><Badge tone="danger">Danger</Badge></div>
          <PlanPill label="Premium" premium />
          <Progress value={64} /><Progress value={40} tone="navy" />
        </Card>
        <Card className="col"><h4>Inputs</h4>
          <Field label="Label"><input className="input" placeholder="Placeholder" /></Field>
          <Segmented value={seg} options={['One', 'Two'] as const} onChange={setSeg} />
        </Card>
      </div>

      <Card className="col"><h4>Callouts</h4>
        <div className="callout callout-info"><b>Explanation</b>Info callout for explanations.</div>
        <div className="callout callout-trap"><b>Trap</b>Danger callout to warn about common mistakes.</div>
        <div className="callout callout-hook"><b>Memory hook</b>Gold callout for mnemonics.</div>
      </Card>
    </div>
  )
}
