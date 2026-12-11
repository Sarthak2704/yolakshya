import { isPremium, store, today, useStore } from './store'

/**
 * Access control (PRD section 4.2). No tokens: the plan decides.
 * Free tier = open learning and practice; AI-heavy features have small free allowances; some are premium only.
 * Edit LIMITS to change what is free. Real entitlements must live on the server.
 */
export type Feature =
  | 'ai' | 'liveCall' | 'mains' | 'test' | 'modelAnswer' | 'shorts' | 'newsMcq' | 'summary'
  | 'interview' | 'dafMap' | 'personalTest' | 'aiMap' | 'mapQuiz' | 'pdf' | 'peerReview' | 'doubtPost' | 'variants'

interface Limit { label: string; free: number; per: 'day' | 'month' }
export const LIMITS: Record<Feature, Limit> = {
  ai: { label: 'AI tutor & Ask YoLearn messages', free: 5, per: 'day' },
  liveCall: { label: 'AI live call', free: 0, per: 'month' },
  mains: { label: 'Answer evaluations', free: 2, per: 'month' },
  test: { label: 'Ranked mock tests', free: 1, per: 'month' },
  modelAnswer: { label: 'Mains model answers', free: 5, per: 'month' },
  shorts: { label: 'Shorts', free: 5, per: 'day' },
  newsMcq: { label: 'Current-affairs MCQs', free: 5, per: 'day' },
  summary: { label: 'AI news summary', free: 0, per: 'month' },
  interview: { label: 'Mock interviews', free: 0, per: 'month' },
  dafMap: { label: 'DAF question map', free: 0, per: 'month' },
  personalTest: { label: 'Personalised tests', free: 0, per: 'month' },
  aiMap: { label: 'AI map views', free: 0, per: 'month' },
  mapQuiz: { label: 'Map quizzes', free: 0, per: 'month' },
  pdf: { label: 'PDF downloads', free: 0, per: 'month' },
  peerReview: { label: 'Peer review', free: 0, per: 'month' },
  doubtPost: { label: 'Community doubts', free: 3, per: 'month' },
  variants: { label: 'AI-generated variants', free: 0, per: 'month' },
}

const period = (l: Limit) => (l.per === 'day' ? today() : today().slice(0, 7))
function used(f: Feature) {
  const u = store.get().usage[f]
  return u && u.p === period(LIMITS[f]) ? u.n : 0
}
export const remaining = (f: Feature) => Math.max(0, LIMITS[f].free - used(f))

/** Hook text such as "3 left today" / "Premium" / "Unlimited". */
export function useAllowance(f: Feature): string {
  const prem = useStore(isPremium)
  const u = useStore((s) => s.usage[f])
  const l = LIMITS[f]
  if (prem) return 'Included'
  if (l.free === 0) return 'Premium'
  const n = u && u.p === period(l) ? u.n : 0
  return `${Math.max(0, l.free - n)} free left ${l.per === 'day' ? 'today' : 'this month'}`
}

/** Check access for a feature and count the use. Returns false and opens the upgrade modal if not allowed. */
export function spend(f: Feature, _note?: string): boolean {
  void _note
  const l = LIMITS[f]
  const s = store.get()
  if (!isPremium(s)) {
    if (l.free === 0 || used(f) >= l.free) {
      store.set({ paywallOpen: true, paywallReason: l.free === 0 ? `${l.label} is a Premium feature.` : `You have used your ${l.free} free ${l.label.toLowerCase()} ${l.per === 'day' ? 'for today' : 'for this month'}.` })
      return false
    }
  }
  store.set((st) => ({ usage: { ...st.usage, [f]: { p: period(l), n: used(f) + 1 } } }))
  store.markActive()
  return true
}

export const allowed = (f: Feature) => isPremium(store.get()) || remaining(f) > 0
export function gate(f: Feature, reason?: string): boolean {
  if (isPremium(store.get())) return true
  store.set({ paywallOpen: true, paywallReason: reason ?? `${LIMITS[f].label} is a Premium feature.` })
  return false
}
