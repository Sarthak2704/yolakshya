/* Optional subject catalogue (PRD F14). Overlap and effort are indicative editorial estimates, not official data. */
export interface Optional {
  id: string; name: string; group: 'Humanities & Social' | 'Science & Technology' | 'Management & Law' | 'Literature'
  overlap: number; size: 'Small' | 'Medium' | 'Large'; dynamic: boolean; built: boolean
  p1: string[]; p2: string[]; background: string[]
}
const o = (id: string, name: string, group: Optional['group'], overlap: number, size: Optional['size'], dynamic: boolean, built: boolean, p1: string[], p2: string[], background: string[]): Optional =>
  ({ id, name, group, overlap, size, dynamic, built, p1, p2, background })

export const OPTIONALS: Optional[] = [
  o('geo', 'Geography', 'Humanities & Social', 70, 'Large', true, true, ['Geomorphology', 'Climatology', 'Oceanography', 'Biogeography', 'Human & settlement geography'], ['Physical setting of India', 'Resources & agriculture', 'Industry & transport', 'Regional planning'], ['Geography', 'Science', 'Any']),
  o('hist', 'History', 'Humanities & Social', 65, 'Large', false, true, ['Ancient India', 'Medieval India'], ['Modern India', 'World history'], ['History', 'Arts', 'Any']),
  o('pol', 'Political Science & International Relations', 'Humanities & Social', 75, 'Medium', true, true, ['Political theory', 'Indian government & politics'], ['Comparative politics', 'International relations'], ['Political Science', 'Arts', 'Law', 'Any']),
  o('pubad', 'Public Administration', 'Humanities & Social', 70, 'Medium', true, true, ['Administrative theory', 'Indian administration'], ['Comparative administration', 'Public policy'], ['Public Administration', 'Arts', 'Any']),
  o('soc', 'Sociology', 'Humanities & Social', 60, 'Medium', false, true, ['Fundamentals of sociology', 'Sociological thinkers'], ['Indian society: structure and change'], ['Sociology', 'Arts', 'Any']),
  o('anth', 'Anthropology', 'Humanities & Social', 35, 'Large', false, false, ['Physical anthropology', 'Archaeological anthropology'], ['Indian anthropology', 'Tribal India'], ['Anthropology', 'Science']),
  o('phil', 'Philosophy', 'Humanities & Social', 40, 'Medium', false, false, ['Western philosophy'], ['Indian philosophy', 'Socio-political philosophy'], ['Philosophy', 'Arts']),
  o('psy', 'Psychology', 'Humanities & Social', 30, 'Medium', false, false, ['Foundations of psychology'], ['Psychology in India'], ['Psychology', 'Science']),
  o('eco', 'Economics', 'Humanities & Social', 70, 'Large', true, false, ['Micro & macro economics'], ['Indian economy'], ['Economics', 'Commerce']),
  o('law', 'Law', 'Management & Law', 50, 'Large', true, false, ['Constitutional & administrative law'], ['Law of contracts, torts, criminal law'], ['Law']),
  o('mgmt', 'Management', 'Management & Law', 35, 'Medium', false, false, ['Management & organisational behaviour'], ['Finance, marketing, HR'], ['Management', 'Commerce']),
  o('comm', 'Commerce & Accountancy', 'Management & Law', 30, 'Medium', false, false, ['Accounting & auditing'], ['Business, finance & management'], ['Commerce']),
  o('agri', 'Agriculture', 'Science & Technology', 40, 'Large', false, false, ['Agronomy & soil science'], ['Plant breeding, extension'], ['Agriculture', 'Science']),
  o('math', 'Mathematics', 'Science & Technology', 5, 'Large', false, false, ['Linear algebra, calculus'], ['Algebra, real analysis, mechanics'], ['Mathematics', 'Engineering']),
  o('phys', 'Physics', 'Science & Technology', 5, 'Large', false, false, ['Mechanics, thermal physics'], ['Quantum mechanics, solid state'], ['Physics', 'Engineering']),
  o('chem', 'Chemistry', 'Science & Technology', 5, 'Large', false, false, ['Inorganic & physical chemistry'], ['Organic chemistry'], ['Chemistry']),
  o('bot', 'Botany', 'Science & Technology', 25, 'Large', false, false, ['Plant diversity, physiology'], ['Ecology, genetics'], ['Botany', 'Biology']),
  o('zoo', 'Zoology', 'Science & Technology', 25, 'Large', false, false, ['Animal diversity, physiology'], ['Ecology, genetics'], ['Zoology', 'Biology']),
  o('med', 'Medical Science', 'Science & Technology', 10, 'Large', false, false, ['Human anatomy, physiology'], ['Medicine, surgery, public health'], ['Medicine']),
  o('lit-h', 'Hindi Literature', 'Literature', 15, 'Large', false, false, ['History of Hindi literature'], ['Poetry and prose texts'], ['Hindi']),
  o('lit-e', 'English Literature', 'Literature', 15, 'Large', false, false, ['Literary history'], ['Texts and criticism'], ['English']),
]

export const QUIZ: { q: string; options: { t: string; tags: string[] }[] }[] = [
  { q: 'What was your graduation background?', options: [{ t: 'Humanities / Arts', tags: ['Humanities & Social'] }, { t: 'Science / Engineering', tags: ['Science & Technology'] }, { t: 'Commerce / Law / Management', tags: ['Management & Law'] }, { t: 'Language / Literature', tags: ['Literature'] }] },
  { q: 'Which do you prefer?', options: [{ t: 'Static, stable syllabus', tags: ['static'] }, { t: 'Current-affairs linked topics', tags: ['dynamic'] }] },
  { q: 'How much time can you give the optional?', options: [{ t: 'Less (3 to 4 months)', tags: ['Small', 'Medium'] }, { t: 'A lot (6+ months)', tags: ['Large'] }] },
  { q: 'Do you want overlap with GS?', options: [{ t: 'Yes, as much as possible', tags: ['overlap'] }, { t: 'No, I want a separate subject', tags: ['nooverlap'] }] },
]

export function rank(answers: string[][]): { o: Optional; score: number; why: string[] }[] {
  const flat = answers.flat()
  return OPTIONALS.map((x) => {
    let score = 10; const why: string[] = []
    if (flat.includes(x.group)) { score += 30; why.push('Matches your background') }
    if (flat.includes('static') && !x.dynamic) { score += 12; why.push('Stable, mostly static syllabus') }
    if (flat.includes('dynamic') && x.dynamic) { score += 12; why.push('Links to current affairs') }
    if (flat.includes(x.size)) { score += 10; why.push(`${x.size} syllabus fits your time`) }
    if (flat.includes('overlap')) { score += x.overlap / 5; if (x.overlap >= 60) why.push(`About ${x.overlap}% overlap with GS`) }
    if (flat.includes('nooverlap') && x.overlap < 40) { score += 8; why.push('Separate from GS') }
    if (x.built) { score += 6; why.push('Full content available on YoLakshya') }
    return { o: x, score, why }
  }).sort((a, b) => b.score - a.score)
}
