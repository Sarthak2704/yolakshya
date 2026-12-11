/* Approximate locations for the demo map (schematic plot, not survey data). Replace with a licensed, officially verified GIS layer. */
export type Layer = 'Rivers' | 'Ramsar sites' | 'Tiger reserves' | 'Ports' | 'Dams'
export interface Feature { id: string; layer: Layer; name: string; lat: number; lon: number; fact: string; tags: string[]; to?: [number, number] }
const f = (id: string, layer: Layer, name: string, lat: number, lon: number, fact: string, tags: string[], to?: [number, number]): Feature => ({ id, layer, name, lat, lon, fact, tags, to })
export const LAYERS: Layer[] = ['Rivers', 'Ramsar sites', 'Tiger reserves', 'Ports', 'Dams']
export const FEATURES: Feature[] = [
  f('r1', 'Rivers', 'Ganga (mouth)', 21.6, 88.1, 'Flows into the Bay of Bengal through the Sundarbans delta. Rises as Bhagirathi at Gangotri.', ['bay of bengal', 'east', 'himalayan']),
  f('r2', 'Rivers', 'Godavari (mouth)', 16.7, 82.3, 'Largest peninsular river, called Dakshin Ganga. Drains into the Bay of Bengal.', ['bay of bengal', 'east', 'peninsular']),
  f('r3', 'Rivers', 'Krishna (mouth)', 15.7, 80.9, 'Rises in the Western Ghats near Mahabaleshwar and flows east into the Bay of Bengal.', ['bay of bengal', 'east', 'peninsular']),
  f('r4', 'Rivers', 'Mahanadi (mouth)', 20.3, 86.7, 'Forms a delta in Odisha; Hirakud dam is on this river.', ['bay of bengal', 'east', 'peninsular']),
  f('r5', 'Rivers', 'Cauvery (mouth)', 11.3, 79.8, 'Flows through Karnataka and Tamil Nadu, ending in the Bay of Bengal.', ['bay of bengal', 'east', 'peninsular']),
  f('r6', 'Rivers', 'Narmada (mouth)', 21.7, 72.6, 'West-flowing rift valley river that drains into the Arabian Sea through an estuary.', ['arabian sea', 'west', 'peninsular']),
  f('r7', 'Rivers', 'Tapi (mouth)', 21.1, 72.7, 'West-flowing rift valley river that reaches the Arabian Sea near Surat.', ['arabian sea', 'west', 'peninsular']),
  f('w1', 'Ramsar sites', 'Chilika Lake', 19.7, 85.3, 'Largest brackish water lagoon in Asia, in Odisha. Ramsar site since 1981.', ['odisha', 'east', 'lagoon']),
  f('w2', 'Ramsar sites', 'Loktak Lake', 24.5, 93.8, 'Home of the floating phumdis and Keibul Lamjao, the only floating national park.', ['manipur', 'northeast']),
  f('w3', 'Ramsar sites', 'Sundarbans Wetland', 21.9, 89.0, 'Largest mangrove delta; habitat of the Royal Bengal tiger.', ['west bengal', 'east', 'mangrove']),
  f('w4', 'Ramsar sites', 'Keoladeo Ghana', 27.2, 77.5, 'Bird sanctuary at Bharatpur, Rajasthan. Known for migratory birds.', ['rajasthan', 'north']),
  f('w5', 'Ramsar sites', 'Wular Lake', 34.3, 74.6, 'One of the largest freshwater lakes in Asia, in Jammu and Kashmir.', ['kashmir', 'north']),
  f('t1', 'Tiger reserves', 'Jim Corbett', 29.5, 78.8, 'First national park of India (1936); Project Tiger started here in 1973.', ['uttarakhand', 'north']),
  f('t2', 'Tiger reserves', 'Ranthambore', 26.0, 76.5, 'Famous for tigers and the fort in Rajasthan.', ['rajasthan', 'north']),
  f('t3', 'Tiger reserves', 'Kanha', 22.3, 80.6, 'Madhya Pradesh reserve linked with Kipling’s Jungle Book setting.', ['madhya pradesh', 'central']),
  f('t4', 'Tiger reserves', 'Bandipur', 11.7, 76.6, 'Part of the Nilgiri Biosphere Reserve in Karnataka.', ['karnataka', 'south']),
  f('t5', 'Tiger reserves', 'Sundarbans Tiger Reserve', 21.9, 88.9, 'Only mangrove tiger habitat of this size.', ['west bengal', 'east', 'mangrove']),
  f('p1', 'Ports', 'JNPT / Mumbai', 18.95, 72.95, 'Largest container port of India on the west coast.', ['west', 'arabian sea', 'maharashtra']),
  f('p2', 'Ports', 'Kandla (Deendayal)', 23.0, 70.2, 'Major port in Gujarat, a tidal port.', ['west', 'arabian sea', 'gujarat']),
  f('p3', 'Ports', 'Chennai', 13.1, 80.3, 'One of the oldest major ports on the east coast.', ['east', 'bay of bengal', 'tamil nadu']),
  f('p4', 'Ports', 'Visakhapatnam', 17.7, 83.3, 'Deepest landlocked harbour on the east coast.', ['east', 'bay of bengal', 'andhra pradesh']),
  f('p5', 'Ports', 'Kochi', 9.97, 76.27, 'Natural harbour on the Malabar coast, near the international shipping route.', ['west', 'arabian sea', 'kerala']),
  f('p6', 'Ports', 'Paradip', 20.3, 86.6, 'Deep-water port in Odisha handling ore and coal.', ['east', 'bay of bengal', 'odisha']),
  f('d1', 'Dams', 'Bhakra Nangal', 31.4, 76.4, 'Gravity dam on the Sutlej, forming Gobind Sagar.', ['himachal', 'north']),
  f('d2', 'Dams', 'Hirakud', 21.5, 83.9, 'Longest earthen dam in the world, on the Mahanadi in Odisha.', ['odisha', 'east']),
  f('d3', 'Dams', 'Sardar Sarovar', 21.8, 73.7, 'On the Narmada in Gujarat; one of the largest dams by volume.', ['gujarat', 'west']),
  f('d4', 'Dams', 'Tehri', 30.4, 78.5, 'Tallest dam in India, on the Bhagirathi in Uttarakhand.', ['uttarakhand', 'north']),
  f('d5', 'Dams', 'Nagarjuna Sagar', 16.6, 79.3, 'Among the largest masonry dams, on the Krishna.', ['telangana', 'south']),
]
export const LAYER_COLOR: Record<Layer, string> = { Rivers: '#2f6fb0', 'Ramsar sites': '#2f7d5b', 'Tiger reserves': '#C8904B', Ports: '#0A2857', Dams: '#8a4b6a' }

/** Turn a plain-language request into layer + tag filters. Never invents geometry. The real version asks the LLM for a structured query. */
export function interpret(q: string): { layers: Layer[]; tags: string[]; text: string } | null {
  const s = q.toLowerCase(); const layers: Layer[] = []; const tags: string[] = []
  if (/river|flow|drain/.test(s)) layers.push('Rivers')
  if (/ramsar|wetland|lake/.test(s)) layers.push('Ramsar sites')
  if (/tiger|reserve/.test(s)) layers.push('Tiger reserves')
  if (/port|harbour/.test(s)) layers.push('Ports')
  if (/dam|reservoir/.test(s)) layers.push('Dams')
  for (const t of ['bay of bengal', 'arabian sea', 'east', 'west', 'north', 'south', 'central', 'northeast', 'odisha', 'gujarat', 'rajasthan', 'uttarakhand', 'mangrove', 'peninsular', 'himalayan']) if (s.includes(t)) tags.push(t)
  if (!layers.length && !tags.length) return null
  return { layers, tags, text: `Showing ${layers.length ? layers.join(', ').toLowerCase() : 'all layers'}${tags.length ? ` matching: ${tags.join(', ')}` : ''}.` }
}
