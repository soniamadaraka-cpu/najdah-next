// `name` is the English name (also the key); `label` is the name shown, in the visitor's language
export type Place = { name: string; label?: string; role?: string; coords: [number, number] }

// Head office: 5th Floor, Consolidated Bank Building, off Koinange Street (pin on Koinange Street)
export const headquarters: Place = { name: 'Nairobi', role: 'Headquarters, Koinange Street', coords: [-1.2861, 36.8197] }

export const fieldOffices: Place[] = [
  { name: 'Wajir', coords: [1.7471, 40.0573] },
  { name: 'Garissa', coords: [-0.4532, 39.6461] },
  { name: 'Tana River', coords: [-1.4989, 40.0284] },
  { name: 'Mandera', coords: [3.9366, 41.867] },
  { name: 'Isiolo', coords: [0.3546, 37.5822] },
  { name: 'Lamu', coords: [-2.2717, 40.902] },
  { name: 'Marsabit', coords: [2.3284, 37.9899] },
]

// Shown on the Our work map only (not the Kenya field-office timeline).
// TODO(owners): what Najdah has in Mogadishu (office? programmes?) so the label can say so.
export const otherLocations: Place[] = [{ name: 'Mogadishu', role: 'Somalia', coords: [2.0469, 45.3182] }]
