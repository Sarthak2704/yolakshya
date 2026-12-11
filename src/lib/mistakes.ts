import type { MCQ } from '../data/content'
import { ALL_MCQS } from '../data/tests'
import { store, today, type Mistake } from './store'

/** Per-topic accuracy used by the progress dashboard and weak-area engine. */
export function trackAnswer(q: MCQ, ok: boolean) {
  const k = q.topic ?? q.subject
  store.set((s) => ({ topicStats: { ...s.topicStats, [k]: { a: (s.topicStats[k]?.a ?? 0) + 1, c: (s.topicStats[k]?.c ?? 0) + (ok ? 1 : 0) } } }))
}

export const INTERVALS = [1, 3, 7, 21]
const plus = (d: number) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10) }

export type Ctx = { ms?: number; guessed?: boolean; late?: boolean }

export function classify(q: MCQ, chosen: number | null, c: Ctx = {}): Mistake['type'] {
  if (chosen === null) return 'Skipped'
  if (c.guessed) return 'Guess'
  if (c.late) return 'Time pressure'
  if (c.ms !== undefined && c.ms < 4000) return 'Careless / misread'
  const top = q.crowd.reduce((b, v, i) => (i !== q.answer && v > (q.crowd[b] ?? 0) ? i : b), q.answer === 0 ? 1 : 0)
  return chosen === top ? 'Concept confusion' : 'Knowledge gap'
}

/** Add or update a mistake for a wrong, skipped or guessed question. */
export function recordMistake(q: MCQ, chosen: number | null, source: string, c: Ctx = {}) {
  const s = store.get()
  const type = classify(q, chosen, c)
  const ex = s.mistakes.find((m) => m.qid === q.id)
  if (ex) {
    store.set({ mistakes: s.mistakes.map((m) => (m.qid === q.id ? { ...m, chosen, type, status: 'Open', step: 0, next: plus(1), reviews: m.reviews + 1, source } : m)) })
    return
  }
  const m: Mistake = {
    id: crypto.randomUUID(), qid: q.id, q: q.q, options: q.options, answer: q.answer, chosen, explanation: q.explanation, trap: q.trap,
    topic: q.topic ?? q.subject, subject: q.subject, source, type, status: 'Open', step: 0, next: plus(1), reviews: 0, note: '', at: new Date().toISOString(),
  }
  store.set({ mistakes: [m, ...s.mistakes] })
}

/** Spaced revision: two correct answers in a row = Mastered; a wrong answer resets. */
export function reviewMistake(qid: string, correct: boolean) {
  store.set((s) => ({
    mistakes: s.mistakes.map((m) => {
      if (m.qid !== qid) return m
      if (!correct) return { ...m, step: 0, status: 'Open' as const, next: plus(1), reviews: m.reviews + 1 }
      const step = m.step + 1
      return { ...m, step, reviews: m.reviews + 1, status: step >= 2 ? ('Mastered' as const) : ('Revising' as const), next: plus(INTERVALS[Math.min(step, INTERVALS.length - 1)]) }
    }),
  }))
}

export const dueMistakes = () => store.get().mistakes.filter((m) => m.status !== 'Mastered' && m.next <= today())

/** Weakness score per subject = error share weighted by recency. */
export function weakTopics(): { name: string; count: number }[] {
  const by: Record<string, number> = {}
  store.get().mistakes.filter((m) => m.status !== 'Mastered').forEach((m) => { by[m.topic] = (by[m.topic] ?? 0) + 1 })
  return Object.entries(by).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)
}

export function insights(): string[] {
  const ms = store.get().mistakes
  if (!ms.length) return []
  const out: string[] = []
  const types: Record<string, number> = {}
  ms.forEach((m) => { types[m.type] = (types[m.type] ?? 0) + 1 })
  const topType = Object.entries(types).sort((a, b) => b[1] - a[1])[0]
  out.push(`Your most common mistake type is “${topType[0]}” (${topType[1]} of ${ms.length}).`)
  const w = weakTopics()[0]
  if (w) out.push(`Weakest area right now: ${w.name} (${w.count} open mistakes). Revise it first.`)
  if (ms.filter((m) => m.type === 'Concept confusion').length >= 2) out.push('You often pick the “trap” option. Read the trap line for each question before moving on.')
  return out
}

export interface SetItem { q: MCQ; kind: 'due' | 'weak' | 'path' | 'strong' }

/** Daily set: 40% due mistakes, 30% weak-topic new, 20% path, 10% strong-topic challenge. */
export function buildDailySet(n = 10, mode: 'daily' | 'mistakes' | 'personal' = 'daily'): SetItem[] {
  const s = store.get()
  const byId = (id: string) => ALL_MCQS.find((m) => m.id === id)
  const seen = new Set<string>()
  const out: SetItem[] = []
  const add = (q: MCQ | undefined, kind: SetItem['kind']) => { if (q && !seen.has(q.id)) { seen.add(q.id); out.push({ q, kind }) } }
  const due = dueMistakes().map((m) => byId(m.qid))
  if (mode === 'mistakes') {
    s.mistakes.filter((m) => m.status !== 'Mastered').forEach((m) => add(byId(m.qid), 'due'))
    return out.slice(0, n)
  }
  const weak = weakTopics().map((w) => w.name)
  const pool = ALL_MCQS.filter((m) => !seen.has(m.id))
  due.slice(0, Math.ceil(n * 0.4)).forEach((q) => add(q, 'due'))
  pool.filter((m) => weak.includes(m.topic ?? m.subject)).slice(0, Math.ceil(n * 0.3)).forEach((q) => add(q, 'weak'))
  if (mode === 'personal') {
    s.mistakes.filter((m) => m.status !== 'Mastered').forEach((m) => add(byId(m.qid), 'due'))
  }
  const answeredWrong = new Set(s.mistakes.map((m) => m.qid))
  ALL_MCQS.filter((m) => !answeredWrong.has(m.id)).sort(() => 0.5 - Math.random()).slice(0, Math.ceil(n * 0.3)).forEach((q) => add(q, 'path'))
  ALL_MCQS.filter((m) => !seen.has(m.id)).sort(() => 0.5 - Math.random()).forEach((q) => { if (out.length < n) add(q, 'strong') })
  return out.slice(0, n)
}
