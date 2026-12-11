/**
 * AI service layer. Currently a local mock so the product works offline with no API key.
 * To go live: replace the bodies below with calls to your backend (which should call the
 * Claude API — never ship an API key in the browser). The function signatures are the contract.
 */

export interface MainsResult {
  marks: number
  outOf: number
  breakdown: { label: string; score: number; max: number; note: string }[]
  strengths: string[]
  improvements: string[]
  modelAnswer: string
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

const STOP = new Set('the a an of and or to in on for with is are was were be by as at it this that from which their its into than then'.split(' '))
const kw = (q: string) => q.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w))

export async function evaluateMains(question: string, answer: string, marks: number, wordLimit: number): Promise<MainsResult> {
  await delay(1800)
  const words = answer.trim().split(/\s+/).filter(Boolean)
  const wc = words.length
  const paras = answer.split(/\n\s*\n|\n/).filter((p) => p.trim().length > 20).length
  const keys = Array.from(new Set(kw(question)))
  const lower = answer.toLowerCase()
  const hits = keys.filter((k) => lower.includes(k)).length
  const coverage = keys.length ? hits / keys.length : 0.5
  const lenRatio = Math.min(wc / wordLimit, 1.3)
  const lenScore = lenRatio < 0.5 ? lenRatio * 1.2 : lenRatio > 1.15 ? 0.8 : Math.min(lenRatio, 1)
  const hasIntro = /^(.{0,200})(is|are|refers|defined|means|has been)/i.test(answer.trim())
  const hasConclusion = /(way forward|conclusion|therefore|thus|to sum up|in conclusion|hence)/i.test(lower)
  const examples = (answer.match(/\b(article|act|case|committee|report|scheme|amendment|20\d\d|19\d\d)\b/gi) || []).length

  const content = Math.min(1, coverage * 0.7 + Math.min(examples / 4, 1) * 0.3)
  const structure = Math.min(1, (hasIntro ? 0.3 : 0) + (hasConclusion ? 0.3 : 0) + Math.min(paras / 4, 1) * 0.4)
  const rel = Math.min(1, lenScore)
  const raw = wc < 20 ? 0.05 : content * 0.5 + structure * 0.3 + rel * 0.2
  const total = Math.round(raw * marks * 2) / 2

  const part = (f: number, m: number) => Math.round(f * m * 2) / 2
  const strengths: string[] = []
  const improvements: string[] = []
  if (coverage > 0.5) strengths.push('Addresses the core terms of the question directly.')
  if (hasIntro) strengths.push('Opens with a clear definition or context.')
  if (hasConclusion) strengths.push('Ends with a conclusion / way forward.')
  if (examples >= 3) strengths.push('Backs claims with specific facts, articles, cases or schemes.')
  if (!strengths.length) strengths.push('You attempted the full question — keep building the habit.')
  if (coverage <= 0.5) improvements.push('Use more keywords from the question in your answer so the examiner sees direct relevance.')
  if (!hasIntro) improvements.push('Begin with a one or two line definition or context before the main body.')
  if (!hasConclusion) improvements.push('Close with a short conclusion or way forward — it earns easy marks.')
  if (examples < 3) improvements.push('Add 2–3 concrete examples: constitutional articles, committee reports, landmark cases or government schemes.')
  if (wc < wordLimit * 0.6) improvements.push(`You wrote ${wc} words against a ${wordLimit}-word limit. Develop the points further.`)
  if (wc > wordLimit * 1.2) improvements.push(`You wrote ${wc} words against a ${wordLimit}-word limit. Be more concise.`)
  if (paras < 3) improvements.push('Break the answer into short paragraphs or bullet points for readability.')

  return {
    marks: Math.min(total, marks),
    outOf: marks,
    breakdown: [
      { label: 'Content & relevance', score: part(content, marks * 0.5), max: marks * 0.5, note: `${hits}/${keys.length} key terms covered` },
      { label: 'Structure', score: part(structure, marks * 0.3), max: marks * 0.3, note: `${paras} paragraphs · intro ${hasIntro ? '✓' : '✗'} · conclusion ${hasConclusion ? '✓' : '✗'}` },
      { label: 'Word limit', score: part(rel, marks * 0.2), max: marks * 0.2, note: `${wc} / ${wordLimit} words` },
    ],
    strengths,
    improvements,
    modelAnswer:
      'Introduction: Define the central term and place it in context with a current or constitutional hook.\n\nBody: Cover causes / features, effects / significance, and challenges in separate short paragraphs. Support each with one example (article, case, scheme or data).\n\nConclusion: Offer a balanced way forward linked to constitutional values or sustainable development.\n\n(Demo mode: connect the Claude API in src/lib/ai.ts to generate a full, question-specific model answer.)',
  }
}

const KB: { k: string[]; a: string }[] = [
  { k: ['fundamental rights', 'part iii'], a: 'Fundamental Rights (Part III, Articles 12–35) are the basic rights guaranteed to every citizen, enforceable by courts. The six groups are: Right to Equality (14–18), Freedom (19–22), Against Exploitation (23–24), Freedom of Religion (25–28), Cultural & Educational Rights (29–30) and Constitutional Remedies (32).\n\nMemory hook: "E-F-E-R-C-R". Dr. Ambedkar called Article 32 the "heart and soul" of the Constitution.' },
  { k: ['preamble'], a: 'The Preamble states the source of authority ("We, the people"), the nature of the State (Sovereign, Socialist, Secular, Democratic, Republic) and its objectives (Justice, Liberty, Equality, Fraternity). It was amended once, by the 42nd Amendment (1976), adding Socialist, Secular and Integrity. In Kesavananda Bharati (1973) the Supreme Court held it is part of the Constitution.' },
  { k: ['inflation', 'cpi'], a: 'Inflation is a sustained rise in the general price level. In India it is measured by CPI (consumer prices, used by the RBI for its 4% ±2% target) and WPI (wholesale prices). Demand-pull inflation comes from excess demand; cost-push comes from higher input costs.' },
  { k: ['gdp', 'gnp'], a: 'GDP is the total market value of final goods and services produced within a country. GNP = GDP + net factor income from abroad. India reports GDP at constant (real) prices to strip out inflation.' },
  { k: ['monsoon'], a: 'The Indian monsoon is a seasonal reversal of winds driven by differential heating of land and sea, with the ITCZ shifting north in summer. Key influences: El Niño, Indian Ocean Dipole, Western Disturbances and the Tibetan plateau heating.' },
  { k: ['federal', 'federalism'], a: 'India is quasi-federal: a strong Centre with federal features — written Constitution, division of powers via the Seventh Schedule (Union, State, Concurrent lists), independent judiciary and bicameralism. S.R. Bommai (1994) made federalism a basic feature.' },
  { k: ['article 21', 'privacy'], a: 'Article 21 protects life and personal liberty. Through judicial expansion (Maneka Gandhi 1978, Puttaswamy 2017) it now includes privacy, dignity, livelihood and a clean environment.' },
]

export async function askDoubt(question: string): Promise<string> {
  await delay(1100)
  const q = question.toLowerCase()
  const hit = KB.find((e) => e.k.some((k) => q.includes(k)))
  if (hit) return hit.a
  return `Good question. Here is a framework for "${question.trim().slice(0, 80)}":\n\n1. Definition — state what it is in one line.\n2. Constitutional / legal basis — the article, act or case.\n3. Significance — why it matters for governance.\n4. Current relevance — one recent development.\n\n(Demo mode: this answer is a template. Connect the Claude API in src/lib/ai.ts to get real, question-specific answers.)`
}

export async function summarizeNews(title: string, body: string): Promise<string> {
  await delay(900)
  const sentences = body.split(/(?<=\.)\s+/)
  return `• ${sentences.slice(0, 2).join('\n• ')}\n\nWhy it matters for UPSC: ${title} links to governance and policy themes frequently tested in GS Paper 2/3.`
}
