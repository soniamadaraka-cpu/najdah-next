// News & blogs. Newest first. Text is copied from Najdah's "Website comments" document.
// In paragraphs, **double stars** make words bold. `cta` adds a donate box at the end of a post.
const img = (path: string) => `/images/${path}.webp`

export const posts = [
  {
    slug: 'qurbani-2026',
    category: 'Charity & Community Development',
    label: 'Qurbani 2026',
    title: 'Qurbani 2026: Sharing the Blessings of Sacrifice and Hope',
    excerpt:
      'With support from Çare Solidarity Association, Najdah’s Qurbani Programme brought the blessings of Eid to over 200,000 vulnerable people in Mandera County.',
    homeText: 'Fresh Qurbani meat reached over 200,000 vulnerable people in Mandera, and the joy of Eid with it.',
    image: img('food-security/img_7460'),
    body: [
      'Eid-ul-Adha is a sacred reminder of faith, obedience, sacrifice, and compassion. Inspired by the spirit of Prophet Ibrahim’s willingness to sacrifice in devotion to Allah, Qurbani is more than the distribution of meat, it is an act of sharing, solidarity, and caring for those in need. In Mandera County, where recurrent drought, poverty, food insecurity, and limited livelihood opportunities continue to affect vulnerable families, the Najdah Qurbani Programmes, with generous support from Çare Solidarity Association brought the blessings of Eid to communities facing the extreme hardship.',
      'For the Qurbani 2026, Najdah Organization successfully supported over 200,000 vulnerable people. Among those reached were drought-affected households, orphaned children, widows, elderly people, persons living with disabilities, and key institutions including schools, security institutions and colleges. Fresh Qurbani meat reached communities and institutions through a coordinated process involving local administrators, community leaders, religious leaders, and community representatives, ensuring transparency, inclusion, and equitable access. The intervention transformed the spirit of sacrifice into a tangible expression of compassion, helping families experience the joy and dignity of Eid despite the challenges they face.',
      'To further ease the burden on elderly people, persons with disabilities, orphans, poor households, and religious leaders, Najdah in partnership with CARE solidarity distributed a multi-purpose cash support. Together, these interventions strengthened social solidarity and enabled vulnerable families to meet essential needs and celebrate Eid with dignity. The success of Qurbani 2026 demonstrates what is possible when generosity, faith, community action, and humanitarian partnership come together.',
    ],
  },
  {
    slug: 'orphan-school-fees',
    category: 'Education',
    label: 'Education',
    title: 'A scholarship, a uniform, and an orphan’s school fee',
    excerpt:
      'For a child who has lost a parent, staying in school can become a daily struggle. A school fee paid on time can keep their dreams alive.',
    homeText: '$50 keeps an orphan in school for a whole term and keeps their dreams alive.',
    image: img('education/school-building'),
    body: [
      'For a child who has lost a parent, staying in school can become a daily struggle. School fees, uniforms, books, and other basic requirements can place an impossible burden on vulnerable families. Through **Najdah Organization’s Orphans School and Madrasa Support Program**, we connect the generosity of individual donors with children who need a helping hand to continue their education.',
      'A school fee paid on time, a new uniform, or a scholarship can mean more than just meeting an educational need, it can restore a child’s confidence, protect their right to learn, and keep their dreams alive while contributing to their general empowerment. Every contribution gives an orphan the opportunity to remain in school, learn alongside their peers, and build a brighter future.',
      '**Your support can change a child’s story.** By sponsoring an orphan’s education, you are not simply paying school fees; you are investing in hope, dignity, and a better future. Together, we can ensure that losing a parent does not mean losing the chance to learn and dream.',
      '**$50** can clear a child’s school fees for an entire term, while **$100** can cover their school fees and provide essential books for the term.',
    ],
    cta: { title: 'Give today. Support a child’s education.', amount: 50, type: 'Orphan Support' },
  },
]

export const newsPath = (slug: string) => `/news/${slug}`
