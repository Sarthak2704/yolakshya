/** Demo cohort for ranked mocks. The real version is computed on the server from all ranked attempts (PRD F9). */
function rng(seed: number) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 } }
const N = 1200

export function cohort(testId: string, max: number): number[] {
  let seed = 7
  for (const c of testId) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647
  const r = rng(seed || 7)
  return Array.from({ length: N }, () => {
    const u = (r() + r() + r() + r()) / 4 // approx normal
    return Math.max(0, Math.round((0.18 + u * 0.7) * max * 100) / 100)
  }).sort((a, b) => b - a)
}

export function standing(testId: string, max: number, score: number) {
  const c = cohort(testId, max)
  const better = c.filter((x) => x > score).length
  const rank = better + 1
  const below = c.filter((x) => x < score).length
  const percentile = Math.round((below / c.length) * 1000) / 10
  const avg = Math.round((c.reduce((a, b) => a + b, 0) / c.length) * 100) / 100
  const bins = Array.from({ length: 10 }, (_, i) => c.filter((x) => x >= (i * max) / 10 && x < ((i + 1) * max) / 10 + (i === 9 ? 1 : 0)).length)
  return { rank, total: c.length + 1, percentile, avg, top: c[0], bins, cohort: c }
}

const NICKS = ['AshokaFan', 'PolityPro', 'GeoGuru', 'EcoEagle', 'SteelFrame', 'LBSNAA2027', 'NoteNinja', 'MapMaster', 'PYQPilot', 'EthicsEcho']
export const nickFor = (i: number) => `${NICKS[i % NICKS.length]}${(i * 37) % 90 + 10}`
