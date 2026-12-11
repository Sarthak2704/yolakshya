import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

/** YoLakshya DLS primitives. Styles live in styles/components.css. */

export function Logo({ size = 36, text = true, light = false }: { size?: number; text?: boolean; light?: boolean }) {
  return (
    <span className="row" style={{ gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
        <rect width="64" height="64" rx="16" fill={light ? '#163a6a' : '#0A2857'} />
        <path d="M5 54 L25 22 L35 37 L44 26 L59 54 Z" fill="#254A72" />
        <path d="M5 54 L25 22 L31 31 L18 54 Z" fill="#0A1215" opacity=".28" />
        <path d="M25 54 V39 a7 7 0 0 1 14 0 V54 Z" fill="#C8904B" />
        <circle cx="46" cy="14" r="4" fill="#E3BD8A" />
      </svg>
      {text && (
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: size * 0.58, color: light ? '#fff' : 'var(--navy-800)', letterSpacing: '-0.02em' }}>
          Yo<span style={{ color: 'var(--gold-500)' }}>Lakshya</span>
        </span>
      )}
    </span>
  )
}

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost'
interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant; size?: 'sm' | 'md' | 'lg'; block?: boolean; cost?: string
}
export function Button({ variant = 'primary', size = 'md', block, cost, className = '', children, ...rest }: BtnProps) {
  const cls = ['btn', `btn-${variant}`, size !== 'md' && `btn-${size}`, block && 'btn-block', className].filter(Boolean).join(' ')
  return (
    <button className={cls} {...rest}>
      {children}
      {cost !== undefined && <span className="cost">{cost}</span>}
    </button>
  )
}

export function Card({ tone, hover, className = '', ...rest }: HTMLAttributes<HTMLDivElement> & { tone?: 'navy' | 'gold'; hover?: boolean }) {
  return <div className={['card', tone && `card-${tone}`, hover && 'card-hover', className].filter(Boolean).join(' ')} {...rest} />
}

export function Badge({ tone, children }: { tone?: 'gold' | 'navy' | 'success' | 'danger'; children: ReactNode }) {
  return <span className={['badge', tone && `badge-${tone}`].filter(Boolean).join(' ')}>{children}</span>
}

export function Progress({ value, tone = 'gold' }: { value: number; tone?: 'gold' | 'navy' }) {
  return (
    <div className={`progress ${tone === 'navy' ? 'progress-navy' : ''}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <div className="field"><label>{label}</label>{children}</div>
}

export function Segmented<T extends string>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="tablist">
      {options.map((o) => (
        <button key={o} role="tab" aria-selected={o === value} className={o === value ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  )
}

export function PlanPill({ label, premium }: { label: string; premium?: boolean }) {
  return (
    <span className="token-pill" title="Your YoLakshya plan">
      <span className="token-coin">{premium ? '★' : 'Y'}</span>{label}
    </span>
  )
}

export function Modal({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  )
}
