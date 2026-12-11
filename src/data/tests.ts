import { MCQS, type MCQ } from './content'

/* Original sample questions written for the demo. Replace with the verified question bank later. */
const q = (id: string, subject: string, topic: string, qs: string, options: string[], answer: number, explanation: string, trap: string, hook: string, crowd: number[]): MCQ =>
  ({ id, subject, topic, q: qs, options, answer, explanation, trap, hook, crowd })

export const CA_MCQS: MCQ[] = [
  q('ca1', 'Current Affairs', 'Economy', 'The Monetary Policy Committee’s inflation target in India is:', ['2% ± 1%', '4% ± 2%', '5% ± 3%', '6% ± 2%'], 1, 'The flexible inflation targeting framework sets a 4% CPI target with a tolerance band of ±2%.', 'The upper band is 6%, which tempts people to pick the 6% option.', '4 in the middle, 2 on each side.', [8, 74, 8, 10]),
  q('ca2', 'Current Affairs', 'Environment', 'Which international convention is concerned with the conservation of wetlands?', ['Ramsar Convention', 'Basel Convention', 'Bonn Convention', 'Rotterdam Convention'], 0, 'The Ramsar Convention (1971) promotes the conservation and wise use of wetlands.', 'Bonn deals with migratory species and Basel with hazardous waste.', 'Ramsar = Rivers, swamps and wetlands.', [80, 6, 9, 5]),
  q('ca3', 'Current Affairs', 'Polity', 'Delimitation of constituencies in India is carried out by:', ['Election Commission', 'Delimitation Commission', 'Finance Commission', 'Parliament directly'], 1, 'The Delimitation Commission, set up under a Delimitation Act, redraws constituency boundaries; its orders have the force of law.', 'The Election Commission conducts elections but does not redraw boundaries.', 'Delimitation Commission draws lines.', [22, 64, 6, 8]),
  q('ca4', 'Current Affairs', 'Governance', 'Which Article provides for the Finance Commission?', ['Article 270', 'Article 275', 'Article 280', 'Article 282'], 2, 'Article 280 provides for the Finance Commission, constituted every five years.', 'Articles 270 and 275 deal with tax sharing and grants.', '280 = Finance Commission.', [18, 12, 60, 10]),
]

export const CSAT_MCQS: MCQ[] = [
  q('c1', 'CSAT', 'Number System', 'What is the smallest number greater than 1 that leaves remainder 1 when divided by 2, 3, 4, 5 and 6?', ['31', '61', '121', '181'], 1, 'LCM of 2, 3, 4, 5, 6 is 60, so the number is 60 + 1 = 61.', 'Picking a multiple of 30 like 31 works only for some divisors.', 'Remainder same everywhere = LCM + remainder.', [10, 68, 12, 10]),
  q('c2', 'CSAT', 'Number System', 'What is the sum of the first 20 natural numbers?', ['190', '200', '210', '420'], 2, 'Sum = n(n+1)/2 = 20 × 21 / 2 = 210.', '420 is n(n+1) without halving.', 'Half of n times n+1.', [12, 8, 74, 6]),
  q('c3', 'CSAT', 'Quantitative Aptitude', 'A train 120 m long crosses a pole in 6 seconds. Its speed in km/h is:', ['20', '54', '72', '120'], 2, 'Speed = 120 / 6 = 20 m/s = 20 × 18/5 = 72 km/h.', '20 is the speed in m/s; the question asks km/h.', 'm/s × 18/5 = km/h.', [14, 10, 70, 6]),
  q('c4', 'CSAT', 'Quantitative Aptitude', 'A price rises by 20% and then falls by 20%. The net change is:', ['No change', '4% decrease', '4% increase', '2% decrease'], 1, '1.2 × 0.8 = 0.96, so the price is 4% lower.', 'Equal percentage up and down does not cancel out.', 'Up x, down x → lose x²/100 percent.', [20, 62, 10, 8]),
  q('c5', 'CSAT', 'Permutation & Combination', 'In how many distinct ways can the letters of the word LEVEL be arranged?', ['30', '60', '120', '24'], 0, '5! / (2! × 2!) = 120 / 4 = 30, since L and E repeat twice.', '120 ignores the repeated letters.', 'Divide by factorial of each repeat.', [58, 14, 20, 8]),
  q('c6', 'CSAT', 'Seating Arrangement & Puzzles', 'In a row of 7 people, Ravi is 3rd from the left and Meena is 4th from the right. How many people sit between them?', ['0', '1', '2', '3'], 0, '4th from the right in a row of 7 is 4th from the left, so Meena is right next to Ravi.', 'Counting both positions from the same end avoids the mix-up.', 'Convert both to the same side first.', [44, 30, 16, 10]),
  q('c7', 'CSAT', 'Assumption', 'Statement: "Cities should expand public transport to reduce pollution." Which assumption is implicit? (I) Public transport causes less pollution per person. (II) Every citizen will immediately stop using private vehicles.', ['Only I', 'Only II', 'Both I and II', 'Neither'], 0, 'The argument depends on public transport being cleaner per person; nothing requires everyone to switch immediately.', 'Extreme words like "every" and "immediately" are rarely implicit assumptions.', 'Beware absolute words.', [66, 8, 14, 12]),
  q('c8', 'CSAT', 'Inference & Implication', 'Passage: "All reforms that are widely debated are not necessarily widely implemented." Which inference follows?', ['No debated reform is implemented', 'Some debated reforms may remain unimplemented', 'All implemented reforms were debated', 'Debate prevents implementation'], 1, 'The passage only says debate does not guarantee implementation, so some debated reforms may stay unimplemented.', 'Stronger statements go beyond what the passage says.', 'Pick the mildest valid inference.', [10, 64, 16, 10]),
]

export const ALL_MCQS: MCQ[] = [...MCQS, ...CA_MCQS, ...CSAT_MCQS]

export type McqSet = 'mcq' | 'pyq' | 'news' | 'ncert' | 'csat'
const NCERT_IDS = new Set(['p2', 'p3', 'e2', 'g1', 'g2', 'h2', 'en1', 'en2'])

export function bankFor(set: McqSet): MCQ[] {
  switch (set) {
    case 'csat': return CSAT_MCQS
    case 'news': return CA_MCQS
    case 'pyq': return MCQS.filter((m) => m.year)
    case 'ncert': return MCQS.filter((m) => NCERT_IDS.has(m.id))
    default: return MCQS
  }
}

/* ---------------- Tests ---------------- */
export interface TestDef {
  id: string; name: string; kind: 'class' | 'series'; type: 'GS' | 'CSAT' | 'Current Affairs'; subject: string
  topics: string; ids: string[]; mins: number
}
export const MARKS_PER_Q = { GS: 2, 'Current Affairs': 2, CSAT: 2.5 } as const
export const testMax = (t: TestDef) => t.ids.length * MARKS_PER_Q[t.type]

export const TESTS: TestDef[] = [
  { id: 't-polity', name: 'Constitution Test 1', kind: 'class', type: 'GS', subject: 'Indian Polity', topics: 'Preamble, Fundamental Rights, Basic Structure', ids: ['p1', 'p2', 'p3', 'p4'], mins: 5 },
  { id: 't-econ', name: 'Indian Economy Basics', kind: 'class', type: 'GS', subject: 'Economy', topics: 'GNP, Repo rate, Inflation, Taxes', ids: ['e1', 'e2', 'e3', 'e4'], mins: 5 },
  { id: 't-geo', name: 'Geography & Environment Mini Test', kind: 'class', type: 'GS', subject: 'Geography', topics: 'Monsoon, Tropic of Cancer, Ramsar, Montreal Protocol', ids: ['g1', 'g2', 'en1', 'en2', 'en3'], mins: 6 },
  { id: 't-hist', name: 'Modern History Quick Test', kind: 'class', type: 'GS', subject: 'History', topics: 'Permanent Settlement, Brahmo Samaj', ids: ['h1', 'h2'], mins: 3 },
  { id: 't-ca', name: 'Current Affairs Mini Mock', kind: 'class', type: 'Current Affairs', subject: 'Current Affairs', topics: 'Monetary policy, wetlands, delimitation, Finance Commission', ids: ['ca1', 'ca2', 'ca3', 'ca4'], mins: 5 },
  { id: 't-csat-q', name: 'CSAT Quant Sprint', kind: 'class', type: 'CSAT', subject: 'CSAT', topics: 'Number system, speed, percentages, permutations', ids: ['c1', 'c2', 'c3', 'c4', 'c5'], mins: 8 },
  { id: 's-gs1', name: 'Prelims GS Sample Mock 1', kind: 'series', type: 'GS', subject: 'All GS subjects', topics: 'Polity, Economy, Geography, History, Environment', ids: MCQS.map((m) => m.id), mins: 18 },
  { id: 's-csat1', name: 'CSAT Sample Mock 1', kind: 'series', type: 'CSAT', subject: 'CSAT', topics: 'Quantitative aptitude, reasoning, comprehension', ids: CSAT_MCQS.map((m) => m.id), mins: 15 },
]
export const getTest = (id?: string) => TESTS.find((t) => t.id === id)
export const questionsOf = (t: TestDef) => t.ids.map((id) => ALL_MCQS.find((m) => m.id === id)!).filter(Boolean)

/* ---------------- Mains question bank ---------------- */
export interface MainsQ { id: string; paper: 'GS 1' | 'GS 2' | 'GS 3' | 'GS 4' | 'Essay' | 'Optional'; subject: string; marks: number; words: number; q: string; hints: string[] }
export const MAINS_BANK: MainsQ[] = [
  { id: 'm1', paper: 'GS 3', subject: 'Environment', marks: 10, words: 150, q: 'Discuss the formation and effects of photochemical smog.', hints: ['Define: secondary pollutant from NOx and VOCs reacting in sunlight', 'Conditions: traffic emissions, sunlight, stagnant air', 'Effects: respiratory illness, crop damage, reduced visibility', 'Measures: emission norms, public transport, clean fuel'] },
  { id: 'm2', paper: 'GS 2', subject: 'Polity', marks: 10, words: 150, q: 'Examine the significance of the Preamble in interpreting the Constitution of India.', hints: ['Source of authority and nature of the State', 'Kesavananda Bharati: part of the Constitution', 'Guide to interpretation of ambiguous provisions', 'Limits: not enforceable on its own'] },
  { id: 'm3', paper: 'GS 2', subject: 'Polity', marks: 15, words: 250, q: 'Critically analyse the role of the Governor in Centre–State relations.', hints: ['Constitutional position: Articles 153–167', 'Discretionary powers and Article 356 reports', 'Judicial guidance: Bommai, Rameshwar Prasad', 'Reforms: Sarkaria and Punchhi commissions'] },
  { id: 'm4', paper: 'GS 3', subject: 'Economy', marks: 10, words: 150, q: 'What are the challenges to inclusive growth in India? Suggest measures to address them.', hints: ['Jobless growth, informality, regional disparities', 'Agrarian distress and low skills', 'Measures: skilling, MSME support, social security', 'Link with SDGs'] },
  { id: 'm5', paper: 'GS 1', subject: 'History', marks: 15, words: 250, q: 'Discuss the role of the moderates in shaping the Indian freedom struggle.', hints: ['Methods: petitions, prayers, constitutional agitation', 'Economic critique of colonial rule', 'Political education and institution building', 'Limits and the rise of extremists'] },
  { id: 'm6', paper: 'GS 1', subject: 'Indian Society', marks: 15, words: 250, q: 'Evaluate the impact of globalisation on Indian youth with reference to social, economic and cultural spheres.', hints: ['Social: individualism, nuclear families', 'Economic: gig economy, startups, consumerism', 'Cultural: hybrid culture, glocalisation', 'Way forward: skilling and cultural anchoring'] },
  { id: 'm7', paper: 'GS 1', subject: 'Indian Society', marks: 10, words: 150, q: 'Critically examine the challenges of demographic transition in contemporary India.', hints: ['Falling fertility and ageing population', 'Demographic dividend window', 'Regional variation between states', 'Policy: health, education, pension reform'] },
  { id: 'm8', paper: 'GS 1', subject: 'Geography', marks: 10, words: 150, q: 'Explain how the Himalayas influence the climate and drainage of the Indian subcontinent.', hints: ['Barrier to cold winds, trap monsoon moisture', 'Perennial rivers fed by glaciers', 'Soil formation in the Indo-Gangetic plain', 'Climate change threats'] },
  { id: 'm9', paper: 'GS 2', subject: 'Governance', marks: 10, words: 150, q: 'How has e-governance improved transparency and service delivery in India? Point out its limitations.', hints: ['Examples: DBT, Aadhaar-linked services, digital portals', 'Reduction in leakages and discretion', 'Digital divide and privacy concerns', 'Way forward: digital literacy and data protection'] },
  { id: 'm10', paper: 'GS 3', subject: 'Science & Technology', marks: 10, words: 150, q: 'Discuss the significance of space technology in India’s development and strategic interests.', hints: ['Remote sensing, communication, navigation', 'Disaster management and agriculture applications', 'Private participation and commercialisation', 'Strategic: surveillance and security'] },
  { id: 'm11', paper: 'GS 4', subject: 'Ethics', marks: 10, words: 150, q: 'What is meant by probity in governance? Discuss measures to promote it in public administration.', hints: ['Define: integrity, honesty, transparency in public life', 'Challenges: corruption, conflict of interest', 'Measures: Lokpal, RTI, citizens’ charters, codes of ethics', 'Role of values and leadership'] },
  { id: 'm12', paper: 'GS 4', subject: 'Ethics', marks: 10, words: 150, q: 'Distinguish between attitude and aptitude. How do they influence civil service performance?', hints: ['Definitions with examples', 'Attitude formation and change', 'Aptitude for public service: empathy, objectivity', 'Combined effect on decision making'] },
  { id: 'm13', paper: 'Essay', subject: 'Essay', marks: 125, words: 1000, q: 'Technology is a tool for inclusion, not a replacement for human values.', hints: ['Introduction with a contemporary hook', 'Dimensions: social, economic, ethical, political', 'Examples and counter-views', 'Balanced conclusion'] },
  { id: 'o1', paper: 'Optional', subject: 'Geography', marks: 15, words: 250, q: 'Explain how the Indian monsoon is influenced by the Tibetan plateau and the jet streams.', hints: ['Heating of the plateau and the low pressure trough', 'Shift of the subtropical westerly jet', 'Tropical easterly jet', 'Link to onset and withdrawal'] },
  { id: 'o2', paper: 'Optional', subject: 'Geography', marks: 15, words: 250, q: 'Discuss the factors responsible for the location of the iron and steel industry in India.', hints: ['Raw material orientation', 'Coal and iron ore belts', 'Ports and markets', 'Policy and brownfield expansion'] },
  { id: 'o3', paper: 'Optional', subject: 'Political Science & International Relations', marks: 15, words: 250, q: 'Critically examine the role of the judiciary in the Indian political system.', hints: ['Judicial review and basic structure', 'Public interest litigation', 'Concerns of overreach and pendency', 'Balance with legislature'] },
  { id: 'o4', paper: 'Optional', subject: 'History', marks: 15, words: 250, q: 'Assess the impact of the Bhakti movement on medieval Indian society.', hints: ['Challenge to ritualism and caste rigidity', 'Vernacular literature', 'Social reform and gender', 'Limits of the movement'] },
  { id: 'o5', paper: 'Optional', subject: 'Public Administration', marks: 15, words: 250, q: 'Evaluate the relevance of the New Public Management approach in the Indian context.', hints: ['Efficiency, outcomes and citizen charters', 'E-governance and PPPs', 'Equity concerns', 'Way forward: cooperative governance'] },
]
