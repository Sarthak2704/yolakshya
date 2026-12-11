export interface MCQ {
  id: string; subject: string; year?: string; q: string; options: string[]; answer: number
  explanation: string; trap: string; hook: string; crowd: number[]; topic?: string
}

export const SUBJECTS = ['Indian Polity', 'Economy', 'Geography', 'History', 'Environment'] as const

export const MCQS: MCQ[] = [
  { id: 'p1', subject: 'Indian Polity', year: 'Prelims 2024', q: 'Under which Article of the Constitution of India has the Supreme Court placed the Right to Privacy?', options: ['Article 15', 'Article 16', 'Article 19', 'Article 21'], answer: 3, explanation: 'Puttaswamy vs Union of India (2017) placed the Right to Privacy under Article 21, the Right to Life and Personal Liberty.', trap: 'Article 19 covers freedoms like speech, so it feels right. Privacy sits in Article 21.', hook: 'Privacy is personal liberty: Puttaswamy put it in 21.', crowd: [2, 1, 7, 90] },
  { id: 'p2', subject: 'Indian Polity', q: 'Which Amendment added the words "Socialist", "Secular" and "Integrity" to the Preamble?', options: ['24th Amendment', '42nd Amendment', '44th Amendment', '73rd Amendment'], answer: 1, explanation: 'The 42nd Amendment (1976), called the "Mini-Constitution", added these three words.', trap: 'The 44th Amendment (1978) reversed many 42nd changes, but not the Preamble words.', hook: '42 = the answer to everything, including the Preamble.', crowd: [6, 71, 17, 6] },
  { id: 'p3', subject: 'Indian Polity', q: 'Which Article is described by Dr. B.R. Ambedkar as the "heart and soul" of the Constitution?', options: ['Article 14', 'Article 19', 'Article 32', 'Article 368'], answer: 2, explanation: 'Article 32 gives the right to move the Supreme Court directly for enforcement of Fundamental Rights.', trap: 'Article 14 (equality) is foundational but not the one Ambedkar called the heart and soul.', hook: '32 = Supreme Court door to your rights.', crowd: [12, 9, 74, 5] },
  { id: 'p4', subject: 'Indian Polity', q: 'The Basic Structure doctrine was propounded in which case?', options: ['Golaknath case', 'Kesavananda Bharati case', 'Minerva Mills case', 'Maneka Gandhi case'], answer: 1, explanation: 'In Kesavananda Bharati (1973) a 13-judge bench held Parliament cannot alter the basic structure of the Constitution.', trap: 'Golaknath (1967) said Parliament cannot amend Fundamental Rights at all, a different holding.', hook: 'Kesavananda = Keeper of the structure.', crowd: [14, 68, 12, 6] },
  { id: 'e1', subject: 'Economy', q: 'Which institution sets the inflation target in India under the flexible inflation targeting framework?', options: ['RBI alone', 'Government in consultation with RBI', 'NITI Aayog', 'SEBI'], answer: 1, explanation: 'The Centre notifies the target (4% with a band of ±2%) in consultation with the RBI, which then conducts monetary policy to meet it.', trap: 'RBI implements the target but does not set it on its own.', hook: 'Government sets, RBI delivers.', crowd: [34, 52, 9, 5] },
  { id: 'e2', subject: 'Economy', q: 'GNP is equal to:', options: ['GDP minus net factor income from abroad', 'GDP plus net factor income from abroad', 'GDP plus depreciation', 'GDP minus indirect taxes'], answer: 1, explanation: 'GNP = GDP + net factor income from abroad (NFIA).', trap: 'Sign confusion: N in GNP = National, so income earned by nationals abroad is added.', hook: 'GNP = GDP + NFIA. National means add the nation abroad.', crowd: [18, 70, 8, 4] },
  { id: 'e3', subject: 'Economy', q: 'Repo rate is the rate at which:', options: ['Commercial banks lend to the public', 'RBI lends short-term funds to banks', 'Banks lend to each other', 'RBI borrows from banks'], answer: 1, explanation: 'Repo (repurchase) rate is the rate at which the RBI lends short-term money to banks against government securities.', trap: 'Reverse repo is the opposite: RBI borrows from banks.', hook: 'Repo = RBI gives, Reverse repo = RBI receives.', crowd: [10, 73, 9, 8] },
  { id: 'e4', subject: 'Economy', q: 'Which of the following is a direct tax?', options: ['GST', 'Customs duty', 'Corporate income tax', 'Excise duty'], answer: 2, explanation: 'Corporate income tax is paid directly by the entity on which it is levied and cannot be shifted.', trap: 'Many students pick GST as it is the most talked-about tax; it is indirect.', hook: 'Direct = burden stays where it lands.', crowd: [12, 6, 79, 3] },
  { id: 'g1', subject: 'Geography', q: 'Which of the following is NOT a factor influencing the Indian monsoon?', options: ['El Niño', 'Indian Ocean Dipole', 'Tibetan plateau heating', 'Gulf Stream'], answer: 3, explanation: 'The Gulf Stream is an Atlantic current. El Niño, the IOD and Tibetan heating all affect the Indian monsoon.', trap: 'All options sound oceanographic; only the Gulf Stream is in the Atlantic.', hook: 'Gulf Stream = Atlantic, not Indian.', crowd: [9, 15, 11, 65] },
  { id: 'g2', subject: 'Geography', q: 'The Tropic of Cancer does NOT pass through which Indian state?', options: ['Gujarat', 'Madhya Pradesh', 'Odisha', 'Chhattisgarh'], answer: 2, explanation: 'It passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. Odisha is not one.', trap: 'Odisha is on the eastern coast near the line, which makes it feel included.', hook: 'GRM-CJ-WTM: Gujarat Rajasthan MP Chhattisgarh Jharkhand WB Tripura Mizoram.', crowd: [8, 11, 55, 26] },
  { id: 'h1', subject: 'History', q: 'The Permanent Settlement of Bengal (1793) was introduced by:', options: ['Warren Hastings', 'Lord Cornwallis', 'Lord Wellesley', 'Lord Dalhousie'], answer: 1, explanation: 'Lord Cornwallis introduced the Permanent Settlement, fixing land revenue permanently with zamindars.', trap: 'Warren Hastings was Governor-General earlier and experimented with revenue farming.', hook: 'Cornwallis = Constant (permanent) revenue.', crowd: [16, 71, 7, 6] },
  { id: 'h2', subject: 'History', q: 'Who founded the Brahmo Samaj in 1828?', options: ['Dayanand Saraswati', 'Raja Ram Mohan Roy', 'Swami Vivekananda', 'Ishwar Chandra Vidyasagar'], answer: 1, explanation: 'Raja Ram Mohan Roy founded the Brahmo Sabha in 1828, later renamed Brahmo Samaj.', trap: 'Dayanand founded the Arya Samaj (1875), a frequently swapped pair.', hook: 'Ram Mohan Roy → Brahmo (1828); Dayanand → Arya (1875).', crowd: [14, 78, 4, 4] },
  { id: 'en1', subject: 'Environment', q: 'Which of the following is the primary greenhouse gas contributing to global warming?', options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Argon'], answer: 0, explanation: 'CO₂ is the largest contributor to anthropogenic warming by volume and persistence.', trap: 'Methane is more potent per molecule but CO₂ contributes most overall.', hook: 'Most abundant GHG from human activity = CO₂.', crowd: [88, 5, 4, 3] },
  { id: 'en2', subject: 'Environment', q: 'Ramsar Convention is related to the conservation of:', options: ['Wetlands', 'Forests', 'Coral reefs', 'Migratory birds only'], answer: 0, explanation: 'The Ramsar Convention (1971) is the intergovernmental treaty for the conservation and wise use of wetlands.', trap: 'Wetlands host migratory birds, but the convention covers wetlands as ecosystems.', hook: 'Ramsar = Rivers, swamps and wetlands.', crowd: [81, 7, 5, 7] },
  { id: 'en3', subject: 'Environment', q: 'The Montreal Protocol deals with:', options: ['Climate change', 'Ozone-depleting substances', 'Biodiversity', 'Hazardous waste'], answer: 1, explanation: 'The Montreal Protocol (1987) phases out substances that deplete the ozone layer, like CFCs.', trap: 'Kyoto Protocol is about climate change; Cartagena about biosafety.', hook: 'Montreal = Mend the ozone.', crowd: [20, 69, 6, 5] },
]

export interface MainsQ { id: string; paper: string; marks: number; words: number; q: string }
export const MAINS: MainsQ[] = [
  { id: 'm1', paper: 'GS 3', marks: 10, words: 150, q: 'Discuss the formation and effects of photochemical smog.' },
  { id: 'm2', paper: 'GS 2', marks: 10, words: 150, q: 'Examine the significance of the Preamble in interpreting the Constitution of India.' },
  { id: 'm3', paper: 'GS 2', marks: 15, words: 250, q: 'Critically analyse the role of the Governor in the Centre–State relations.' },
  { id: 'm4', paper: 'GS 3', marks: 10, words: 150, q: 'What are the challenges to inclusive growth in India? Suggest measures to address them.' },
  { id: 'm5', paper: 'GS 1', marks: 15, words: 250, q: 'Discuss the role of the Indian National Congress moderates in shaping the freedom struggle.' },
]

export interface Lesson { id: string; title: string; mins: number; body: { h?: string; p?: string; list?: string[]; mistake?: string }[] }
export interface Unit { id: string; subject: string; title: string; lessons: Lesson[]; mcqs: number }

export const UNITS: Unit[] = [
  {
    id: 'polity-3', subject: 'Indian Polity', title: 'Unit 3 · Preamble of the Constitution', mcqs: 13,
    lessons: [
      { id: 'polity-3-1', title: 'Text of the Preamble', mins: 3, body: [
        { p: 'The Preamble opens the Constitution of India, yet it was written last. The Constituent Assembly adopted it on 26 November 1949, after the rest of the Constitution.' },
        { h: 'The Four Components', list: ['Source of authority: "We, the people of India". Power flows from the people.', 'Nature of the State: Sovereign, socialist, secular, democratic and republican.', 'Objectives: Justice, liberty, equality and fraternity.', 'Date of adoption: 26 November 1949.'] },
        { mistake: 'Students often think the Preamble guarantees economic liberty. In fact, it promises economic justice, but its liberty covers only thought, expression, belief, faith and worship.' },
      ]},
      { id: 'polity-3-2', title: 'Key Concepts in the Preamble', mins: 10, body: [
        { p: 'Each word of the Preamble carries a constitutional meaning that the Supreme Court has expanded over time.' },
        { h: 'Core terms', list: ['Sovereign: India is internally and externally free from outside control.', 'Socialist: commitment to reduce inequalities of income and wealth.', 'Secular: the State has no official religion and treats all faiths equally.', 'Democratic: government by the will of the people through elected representatives.', 'Republic: the head of state is elected, not hereditary.'] },
      ]},
      { id: 'polity-3-3', title: 'Significance of the Preamble', mins: 5, body: [
        { p: 'The Preamble is a modified version of the Objectives Resolution, moved by Jawaharlal Nehru and adopted on 22 January 1947.' },
        { h: 'The 42nd Amendment (1976)', list: ['Three words added: Socialist, Secular and Integrity.', '"Sovereign Democratic Republic" became "Sovereign Socialist Secular Democratic Republic".'] },
        { p: 'In Kesavananda Bharati (1973) the Supreme Court held that the Preamble is part of the Constitution and can be amended, but not its basic structure.' },
      ]},
    ],
  },
  {
    id: 'econ-1', subject: 'Economy', title: 'Unit 1 · Introduction to Economics', mcqs: 10,
    lessons: [
      { id: 'econ-1-1', title: 'What is an economy?', mins: 6, body: [
        { p: 'An economy is a system for producing, distributing and consuming goods and services. Economies are classified as agrarian, industrial or service-led by the largest contributor to output.' },
        { h: 'Three sectors', list: ['Primary: agriculture, mining, fishing.', 'Secondary: manufacturing and construction.', 'Tertiary: services such as banking, IT and tourism.'] },
      ]},
      { id: 'econ-1-2', title: 'Growth vs development', mins: 7, body: [
        { p: 'Growth is a quantitative rise in output, usually measured by GDP. Development also captures quality of life, such as health, education and equity, measured by indices like the HDI.' },
        { mistake: 'High GDP growth does not automatically mean high development; India has grown fast while still ranking mid-table on HDI.' },
      ]},
    ],
  },
  {
    id: 'geo-1', subject: 'Geography', title: 'Unit 1 · Indian Monsoon', mcqs: 8,
    lessons: [
      { id: 'geo-1-1', title: 'Origin of the monsoon', mins: 8, body: [
        { p: 'The monsoon is caused by seasonal reversal of winds due to differential heating of land and sea, and the northward shift of the ITCZ in summer.' },
        { h: 'Key influences', list: ['El Niño: usually weakens the monsoon.', 'Indian Ocean Dipole: a positive phase tends to help.', 'Tibetan plateau heating: strengthens the low-pressure trough.', 'Western Disturbances: affect winter rainfall in the north.'] },
      ]},
    ],
  },
  {
    id: 'hist-1', subject: 'History', title: 'Unit 1 · Modern India: Reform Movements', mcqs: 9,
    lessons: [
      { id: 'hist-1-1', title: '19th century social reform', mins: 9, body: [
        { p: 'Reformers such as Raja Ram Mohan Roy (Brahmo Samaj, 1828), Dayanand Saraswati (Arya Samaj, 1875) and Ishwar Chandra Vidyasagar challenged social evils like sati and child marriage.' },
        { mistake: 'Brahmo Samaj and Arya Samaj are frequently swapped; remember Ram Mohan Roy to Brahmo, Dayanand to Arya.' },
      ]},
    ],
  },
]

export interface News {
  id: string; title: string; summary: string; body: string; source: string
  tags: string[]; subject: string; prelims?: boolean; editorial?: boolean
}
const N = (id: string, title: string, summary: string, subject: string, tags: string[], extra: Partial<News> = {}): News => ({
  id, title, summary, subject, tags, source: 'Sample digest', body: summary + ' ' + 'Key points for UPSC: understand the background, the constitutional or policy framework involved, the stakeholders affected and the way forward. Link this with static syllabus topics to write balanced Mains answers and to spot likely Prelims facts.', ...extra,
})
// Sample content for the demo. Replace with a real news feed / CMS later.
export const NEWS: News[] = [
  N('n1', 'Cabinet Approves National Policy for Heritage Public-Private Partnerships', 'Cabinet approves a policy to mobilise private capital for heritage conservation and to upgrade monuments across the country.', 'Governance', ['GS 2 · Governance', 'GS 1 · Art & Culture'], { prelims: true }),
  N('n2', 'India and Bangladesh Navigate Complex Negotiations Ahead of Ganga Water Treaty Expiry', 'Talks on renewing the 1996 Ganga water sharing treaty gain urgency as hydrology and domestic politics complicate bilateral discussions.', 'International Relations', ['GS 2 · International Relations'], { prelims: true }),
  N('n3', 'Global Sea-Level Rise Threatens Coastal Habitats and Terrestrial Biodiversity', 'Rising seas threaten coastal ecosystems, with projections showing large areas at risk by 2100 and cascading effects on biodiversity.', 'Environment', ['GS 1 · Physical Geography', 'GS 3 · Environment & Ecology'], { prelims: true }),
  N('n4', 'Cabinet Approves Sagarmala 2.0 with a Major Outlay for Port-Led Development', 'The Union Cabinet approves the next phase of Sagarmala to boost coastal infrastructure, shipping and logistics.', 'Economy', ['GS 2 · Governance', 'GS 3 · Economy'], { prelims: true }),
  N('n5', 'Lok Sabha Expansion and the Constitutional Dilemmas of Delimitation', 'Debate grows on expanding the Lok Sabha while the freeze on delimitation based on population nears its end.', 'Polity', ['GS 2 · Polity'], { editorial: true, prelims: true }),
  N('n6', 'Health Survey Redefines Anaemia Diagnostics to Reshape Public Health Spending', 'A national survey using improved diagnostics across districts could change how anaemia programmes are targeted and funded.', 'Social Justice', ['GS 2 · Governance', 'GS 2 · Social Justice'], { prelims: true }),
  N('n7', 'India’s Push to Transform Sports Goods Manufacturing and Exports', 'A strategy for the sports goods sector aims to raise manufacturing capacity and exports through incentives and cluster development.', 'Economy', ['GS 2 · Governance', 'GS 3 · Economy'], { editorial: true, prelims: true }),
  N('n8', 'Addressing the Invisible Economic and Human Costs of Road Crashes', 'Road crashes impose a heavy toll in lives and a significant share of GDP, demanding better enforcement and safer design.', 'Governance', ['GS 3 · Governance', 'GS 2 · Social Justice'], { editorial: true, prelims: true }),
  N('n9', 'RBI Keeps Repo Rate Unchanged, Retains Neutral Stance', 'The Monetary Policy Committee keeps the repo rate unchanged, with inflation within the 4% ± 2% target band.', 'Economy', ['GS 3 · Economy'], { prelims: true }),
  N('n10', 'Establishing Clear Operational Command Chains for India’s Theatre Commands', 'Proposals for integrated theatre commands focus on clear command authority and the role of the Chief of Defence Staff.', 'Internal Security', ['GS 2 · Governance', 'GS 3 · Internal Security'], { editorial: true, prelims: true }),
  N('n11', 'Vulnerable Nations Face Deepening Crisis as Climate Adaptation Finance Talks Stall', 'Negotiations on adaptation finance stall at the climate conference, leaving vulnerable countries short of promised support.', 'Environment', ['GS 2 · International Relations', 'GS 3 · Environment & Ecology'], { editorial: true, prelims: true }),
  N('n12', 'India Adds New Ramsar Sites, Strengthening Wetland Conservation', 'New wetlands gain international recognition, supporting flood control, groundwater recharge and migratory birds.', 'Environment', ['GS 3 · Environment & Ecology'], { prelims: true }),
]

export const DAILY_TARGETS = [
  { id: 't-news', title: 'Read & practice today’s news', meta: '25 min · 4 articles', to: '/news', icon: 'news' },
  { id: 't-mcq', title: 'Practice 5 Prelims MCQs', meta: '10 min · Mixed subjects', to: '/practice/mcq', icon: 'mcq' },
  { id: 't-mains', title: 'Daily answer writing', meta: 'One timed Mains question', to: '/writing', icon: 'mains' },
  { id: 't-daily', title: 'Daily practice (revise mistakes)', meta: '10 questions · ~15 min', to: '/daily-practice', icon: 'mcq' },
  { id: 't-lesson', title: 'Finish one lesson', meta: 'Indian Polity · Unit 3', to: '/learn', icon: 'learn' },
] as const
