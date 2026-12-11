import { UNITS as BODIES, type Lesson } from './content'

/**
 * Subject → Unit → learning path (lessons + practice sheets).
 * Unit and lesson titles are a scaffold; full lesson notes exist only where listed in content.ts.
 * Add real notes by giving a lesson an id that matches an entry in UNITS (content.ts) or by extending `bodyFor`.
 */
export interface PathItem { type: 'lesson' | 'sheet'; id: string; title: string; mins?: number; mcqs?: number }
export interface SUnit { id: string; title: string; items: PathItem[] }
export interface Subject { id: string; name: string; group: string; mains?: boolean; icon: string; units: SUnit[] }

type L = string | [id: string, title: string, mins: number]

function unit(sid: string, idx: number, title: string, lessons?: L[]): SUnit {
  const ls: [string, string, number][] = (lessons ?? [`Introduction to ${title}`, 'Key concepts', 'Revision & common mistakes']).map((l, i) =>
    typeof l === 'string' ? [`${sid}-u${idx + 1}-l${i + 1}`, l, 6 + ((i * 3 + idx) % 9)] : l)
  const items: PathItem[] = []
  let sheets = 0
  ls.forEach(([id, t, m], i) => {
    items.push({ type: 'lesson', id, title: t, mins: m })
    if ((i + 1) % 3 === 0 && i !== ls.length - 1) items.push({ type: 'sheet', id: `${sid}-u${idx + 1}-s${++sheets}`, title: `Practice Sheet ${sheets}`, mcqs: 8 + ((i * 5) % 10) })
  })
  items.push({ type: 'sheet', id: `${sid}-u${idx + 1}-s${++sheets}`, title: `Practice Sheet ${sheets}`, mcqs: 10 + ((idx * 3) % 9) })
  return { id: `${sid}-u${idx + 1}`, title, items }
}

function subject(id: string, name: string, group: string, icon: string, units: (string | [string, L[]])[], mains = false): Subject {
  return { id, name, group, icon, mains, units: units.map((u, i) => (typeof u === 'string' ? unit(id, i, u) : unit(id, i, u[0], u[1]))) }
}

export const GROUPS = ['Economy, Polity & Governance', 'Geography, Environment & Science', 'History & Culture', 'Society & Ethics'] as const

export const SUBJECTS: Subject[] = [
  subject('polity', 'Indian Polity', GROUPS[0], 'Landmark', [
    'Historical Background', 'Features of the Constitution',
    ['Preamble of the Constitution', [['polity-3-1', 'Text of the Preamble', 3], ['polity-3-2', 'Key Concepts in the Preamble', 10], ['polity-3-3', 'Significance of the Preamble', 5]]],
    'Union and its Territory', 'Citizenship', 'Fundamental Rights', 'Directive Principles & Fundamental Duties', 'Union Executive', 'Parliament', 'Judiciary',
  ]),
  subject('economy', 'Economy', GROUPS[0], 'TrendingUp', [
    ['Introduction to Economics', [['econ-1-1', 'What is an economy?', 6], ['econ-1-2', 'Growth vs development', 7]]],
    'National Income', 'Money and Banking', 'Inflation', 'Fiscal Policy and Budget', 'External Sector', 'Agriculture and Food Security',
  ]),
  subject('ir', 'International Relations', GROUPS[0], 'Globe', ['India’s Foreign Policy', 'India and its Neighbourhood', 'Major Powers and Groupings', 'International Organisations', 'Global Agreements']),
  subject('social', 'Social Issues & Schemes', GROUPS[0], 'HeartHandshake', ['Women and Child Welfare', 'Education and Health Schemes', 'Poverty and Livelihood', 'Vulnerable Sections']),
  subject('governance', 'Governance', GROUPS[0], 'Scale', ['Good Governance', 'E-Governance', 'Accountability and Transparency', 'Civil Services', 'Local Governance'], true),
  subject('security', 'Internal Security', GROUPS[0], 'ShieldCheck', ['Challenges to Internal Security', 'Left Wing Extremism', 'Border Management', 'Cyber Security', 'Terrorism and Organised Crime'], true),

  subject('env', 'Environment & Ecology', GROUPS[1], 'Trees', ['Ecology Basics', 'Biodiversity', 'Climate Change', 'Pollution', 'Protected Areas', 'Environmental Conventions']),
  subject('igeo', 'Indian Geography', GROUPS[1], 'Map', [
    ['Climate: The Indian Monsoon', [['geo-1-1', 'Origin of the monsoon', 8]]],
    'Physiography', 'Drainage Systems', 'Soils and Natural Vegetation', 'Agriculture', 'Minerals and Industries',
  ]),
  subject('pgeo', 'Physical Geography', GROUPS[1], 'Mountain', ['Universe and Earth', 'Geomorphology', 'Climatology', 'Oceanography']),
  subject('scitech', 'Science & Technology', GROUPS[1], 'Atom', ['Space Technology', 'Biotechnology', 'Defence Technology', 'IT and Emerging Technologies']),
  subject('wgeo', 'World Geography', GROUPS[1], 'Compass', ['Continents and Oceans', 'Major Landforms', 'Resources and Industries']),
  subject('disaster', 'Disaster Management', GROUPS[1], 'Flame', ['Types of Disasters', 'Disaster Management Framework', 'Preparedness and Mitigation', 'Case Studies'], true),

  subject('ancient', 'Ancient History', GROUPS[2], 'Hourglass', [
    ['Pre-Historic Time', ['Sources of Pre History', 'Pre-Historic Society', 'Prehistoric Art', 'Palaeolithic Age', 'Mesolithic Age', 'Neolithic Age', 'Chalcolithic Age', 'Megalithic Culture']],
    'Indus Valley Civilisation', 'Vedic Age', 'Mahajanapadas and Rise of Magadha', 'Mauryan Empire', 'Post-Mauryan Period', 'Gupta Age',
  ]),
  subject('medieval', 'Medieval History', GROUPS[2], 'Castle', ['Early Medieval India', 'Delhi Sultanate', 'Vijayanagara and Bahmani', 'Mughal Empire', 'Bhakti and Sufi Movements']),
  subject('modern', 'Modern History', GROUPS[2], 'Flag', [
    ['Reform Movements', [['hist-1-1', '19th century social reform', 9]]],
    'Advent of Europeans', 'British Expansion', 'Revolt of 1857', 'Freedom Struggle: Moderates', 'Gandhian Era', 'Towards Independence',
  ]),
  subject('culture', 'Art & Culture', GROUPS[2], 'Palette', ['Architecture', 'Sculpture and Painting', 'Performing Arts', 'Literature and Languages', 'Festivals and Heritage']),
  subject('whist', 'World History', GROUPS[2], 'Library', ['Industrial Revolution', 'French and American Revolutions', 'World Wars', 'Decolonisation'], true),

  subject('ethics', 'Ethics', GROUPS[3], 'Scale', ['Ethics and Human Interface', 'Attitude and Aptitude', 'Emotional Intelligence', 'Moral Thinkers', 'Probity in Governance', 'Case Studies'], true),
]

export const getSubject = (id?: string) => SUBJECTS.find((s) => s.id === id)
export const lessonsOf = (u: SUnit) => u.items.filter((i) => i.type === 'lesson')
export const unitDone = (u: SUnit, done: string[]) => lessonsOf(u).every((l) => done.includes(l.id))
export const totalLessonCount = () => SUBJECTS.reduce((a, s) => a + s.units.reduce((b, u) => b + lessonsOf(u).length, 0), 0)

export function nextLesson(done: string[]) {
  for (const s of SUBJECTS) for (const u of s.units) for (const l of lessonsOf(u)) if (!done.includes(l.id)) return { subject: s, unit: u, lesson: l }
  return null
}

/** Full notes, where written. Everything else shows a placeholder until content is added. */
export function bodyFor(id: string): Lesson | null {
  return BODIES.flatMap((u) => u.lessons).find((l) => l.id === id) ?? null
}
