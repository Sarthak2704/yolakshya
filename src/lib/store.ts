import { useSyncExternalStore } from 'react'
import type { MainsResult } from './ai'

export const PLANS = {
  monthly: { name: 'Premium Monthly', price: 299, label: '₹299 / month', days: 30 },
  yearly: { name: 'Premium Yearly', price: 2499, label: '₹2,499 / year', days: 365 },
} as const
export type PlanId = keyof typeof PLANS

export interface User { name: string; stage: 'Prelims' | 'Mains' | 'Both'; language: 'English' | 'Hindi'; joined: string }
export interface Mistake {
  id: string; qid: string; q: string; options: string[]; answer: number; chosen: number | null
  explanation: string; trap: string; topic: string; subject: string; source: string
  type: 'Knowledge gap' | 'Concept confusion' | 'Careless / misread' | 'Time pressure' | 'Guess' | 'Skipped'
  status: 'Open' | 'Revising' | 'Mastered'; step: number; next: string; reviews: number; note: string; at: string
}
export interface Invite { id: string; name: string; status: 'Joined' | 'Qualified'; at: string }
export interface Grant { at: string; days: number; reason: string }
export interface Answer { id: string; text: string; by: string; kind: 'ai' | 'verified' | 'peer'; at: string }
export interface Post { id: string; title: string; body: string; tags: string[]; by: string; at: string; votes: number; answers: Answer[]; accepted?: string }
export interface InterviewRun { id: string; at: string; mode: string; level: string; qa: { q: string; a: string }[]; report: { dims: { label: string; score: number; note: string }[]; strengths: string[]; priorities: string[]; fillers: number; words: number } }
export interface Daf { hometown: string; education: string; optional: string; hobbies: string; work: string; achievements: string }

export interface State {
  user: User | null
  plan: PlanId | null
  premiumUntil: string | null
  bonusUntil: string | null
  usage: Record<string, { p: string; n: number }>
  paywallOpen: boolean
  paywallReason: string
  mcqAnswered: number
  mcqCorrect: number
  mainsEvaluated: number
  doubtsAsked: number
  lessonsDone: string[]
  targetsDone: Record<string, string[]>
  activeDays: string[]
  doubts: { role: 'me' | 'ai'; text: string }[]
  testAttempts: Record<string, { score: number; max: number; correct: number; total: number; at: string; mins?: number; ranked?: boolean }>
  evaluations: { id: string; question: string; paper: string; answer: string; at: string; result: MainsResult }[]
  referral: { code: string; invites: Invite[]; grants: Grant[] }
  optional: string | null
  mistakes: Mistake[]
  practiceDone: Record<string, number>
  writingDays: string[]
  freezesUsed: Record<string, number>
  daf: Daf | null
  interviews: InterviewRun[]
  posts: Post[]
  peerReviews: { id: string; answerId: string; marks: number; comment: string; at: string }[]
  reviewCredits: number
  sharedEvals: string[]
  leaderboard: { optIn: boolean; nick: string }
  topicStats: Record<string, { a: number; c: number }>
  watchedShorts: string[]
  savedShorts: string[]
  mapQuiz: { done: number; correct: number }
}

const KEY = 'yolakshya:v2'
const initial: State = {
  user: null, plan: null, premiumUntil: null, bonusUntil: null, usage: {}, paywallOpen: false, paywallReason: '',
  mcqAnswered: 0, mcqCorrect: 0, mainsEvaluated: 0, doubtsAsked: 0, lessonsDone: [], targetsDone: {}, activeDays: [], doubts: [],
  testAttempts: {}, evaluations: [], referral: { code: '', invites: [], grants: [] }, optional: null, mistakes: [], practiceDone: {},
  writingDays: [], freezesUsed: {}, daf: null, interviews: [], posts: [], peerReviews: [], reviewCredits: 0, sharedEvals: [], leaderboard: { optIn: false, nick: '' }, topicStats: {}, watchedShorts: [], savedShorts: [],
  mapQuiz: { done: 0, correct: 0 },
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...initial, ...JSON.parse(raw), paywallOpen: false }
  } catch { /* ignore */ }
  return initial
}

let state: State = load()
const listeners = new Set<() => void>()
function commit(next: State) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
  listeners.forEach((l) => l())
}

export const today = () => new Date().toISOString().slice(0, 10)
export const addDays = (iso: string | null, days: number) => {
  const base = iso && new Date(iso) > new Date() ? new Date(iso) : new Date()
  base.setDate(base.getDate() + days)
  return base.toISOString()
}
export const daysLeft = (iso: string | null) => (iso ? Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)) : 0)
export const isPremium = (s: State) => daysLeft(s.premiumUntil) > 0 || daysLeft(s.bonusUntil) > 0

export const store = {
  get: () => state,
  set(patch: Partial<State> | ((s: State) => Partial<State>)) {
    commit({ ...state, ...(typeof patch === 'function' ? patch(state) : patch) })
  },
  subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l) } },
  markActive() {
    const d = today()
    if (!state.activeDays.includes(d)) commit({ ...state, activeDays: [...state.activeDays, d] })
  },
  signUp(user: Omit<User, 'joined'>, optional: string | null = null, refCode = '') {
    const code = 'YOLA-' + user.name.replace(/[^a-z]/gi, '').slice(0, 4).toUpperCase().padEnd(4, 'X') + Math.floor(100 + Math.random() * 900)
    const welcome = refCode.trim().length >= 6
    commit({
      ...initial, user: { ...user, joined: today() }, optional, activeDays: [today()],
      referral: { code, invites: [], grants: welcome ? [{ at: new Date().toISOString(), days: 7, reason: `Welcome reward (code ${refCode.trim().toUpperCase()})` }] : [] },
      bonusUntil: welcome ? addDays(null, 7) : null,
    })
  },
  subscribePlan(plan: PlanId) { commit({ ...state, plan, premiumUntil: addDays(state.premiumUntil, PLANS[plan].days) }) },
  cancelPlan() { commit({ ...state, plan: null, premiumUntil: null }) },
  completeTarget(id: string) {
    const d = today()
    const cur = state.targetsDone[d] ?? []
    if (cur.includes(id)) return
    commit({ ...state, targetsDone: { ...state.targetsDone, [d]: [...cur, id] } })
  },
  reset() { commit({ ...initial }) },
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(store.subscribe, () => selector(state))
}

export function streak(days: string[]): number {
  const set = new Set(days)
  let n = 0
  const d = new Date()
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1)
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1) }
  return n
}
