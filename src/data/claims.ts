// Content that makes factual claims to donors.
// - On your computer and on the Vercel review copy, everything shows exactly as in the design
//   (with the design's sample figures), so Najdah can review the layout they approved.
// - On the LIVE site, each block stays hidden until Najdah confirms it is accurate
//   (set `confirmed: true` and put in the real figures), so no made-up numbers or stories go public.
export const SHOW_DESIGN_SAMPLES = process.env.NEXT_PUBLIC_DEV === 'true' || process.env.NEXT_PUBLIC_PREVIEW === 'true'
export const visible = (block: { confirmed: boolean }) => block.confirmed || SHOW_DESIGN_SAMPLES

export const claims = {
  // Home: numbers under the hero
  homeStats: {
    confirmed: false,
    items: [
      { value: '120K+', label: 'People reached' },
      { value: '8', label: 'Programme areas' },
      { value: '340', label: 'Water points built' },
      { value: '8,200', label: 'Orphans supported' },
    ],
  },
  // Contact: numbers in the pink band
  contactStats: {
    confirmed: false,
    items: [
      { value: '340', label: 'Water points built' },
      { value: '8,200', label: 'Orphans supported' },
      { value: '52K', label: 'School meals / term' },
      { value: '18', label: 'Counties served' },
    ],
  },
  // Home: urgent appeal card. Show `raised`/`goal` only when they are real, current figures.
  appeal: {
    confirmed: true,
    title: 'El Niño rains in Kenya',
    text: 'Heavy rains are coming. Your gift provides food stocks and emergency kits before the floods arrive.',
    donateType: 'Humanitarian Relief',
    raised: 204300, // amount raised so far (update as donations come in)
    goal: 300000, // appeal target
    design: null, // no sample figures: the El Niño appeal shows a progress bar only with real figures
  },
  // Home: field stories. Only real people, told with their (or their guardian's) permission.
  stories: { confirmed: true }, // the stories now come from News & blogs (data/news.js)
  // Home: community testimonials. Real quotes only, with permission.
  testimonials: [], // e.g. [{ quote: '…', name: 'Fatuma', role: 'Parent, Wajir' }]
}

// Media that only appears once the file exists
export const media = {
  storyVideo: null, // e.g. '/najdah-story.mp4'
  annualReport: null, // e.g. '/najdah-annual-report-2025.pdf'
}
