// Najdah's partners and their logos (from Najdah's website content document).
// Logos live in public/partners/; originals in brand/partners/.
const logo = (slug: string) => `/partners/${slug}.png`

export const partners = [
  { name: 'Amref Health Africa', note: 'International partner', logo: logo('amref') },
  { name: 'Qatar Charity', logo: logo('qatar-charity') },
  { name: 'Care Solidarity and Development Turkey', logo: logo('care') },
  { name: 'Hayrat Humanitarian Aid', logo: logo('hayrat') },
  { name: 'HAK İnsani Yardım Derneği', logo: logo('hak') },
  { name: 'Eğitim Kültür Derneği (Turkey)', logo: logo('egitim-kultur') },
  { name: 'Beka Derneği (Turkey)', logo: logo('beka') },
  { name: 'Lamu County Government', logo: logo('lamu-county') },
  { name: 'Mandera County Government', logo: logo('mandera-county') },
]
