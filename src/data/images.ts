// Every photo on the site is picked here, so swapping one is a one-line change.
// Files are generated from the project photo folders by `npm run images`.
// Hero photos: one clear, still photo per page (Najdah preferred this to slideshows).
// Adding more photos to an array turns that hero back into a slideshow.
const img = (path: string) => `/images/${path}.webp`

export const images = {
  // Home
  homeHero: [img('community/img_6759')], // TODO: swap for the photo Najdah is sending
  workWater: img('community/water-trucking'), // water delivery photo sent by Najdah
  workEducation: img('education/school-building'), // school building photo sent by Najdah
  workAgriculture: img('agriculture/img_1990'),
  workLivelihood: img('food-security/img_7442'),

  // About us
  aboutHero: [img('agriculture/img_1583')],
  aboutVideo: img('community/dsc07072'), // Najdah staff with women at a community gathering

  // Our work
  workHero: img('food-security/img_6183'),

  // Our partners
  partnersHero: [img('community/img_7388')],
  partnersBanner: img('community/img_7409'),

  // Contact
  contactHero: [img('community/img_7834')],
}

// Short descriptions of each photo for screen readers (alt text).
// Photos used purely as background behind text keep an empty alt instead.
const ALT: Record<string, string> = {
  'agriculture/img_1505': 'Najdah staff in high-visibility vests on dry land',
  'agriculture/img_1521': 'Two Najdah staff beside a Mazingira Day 2025 banner',
  'agriculture/img_1561': 'Najdah staff and local officials holding tree seedlings',
  'agriculture/img_1583': 'Participants in Najdah vests holding seedlings at a tree-growing event',
  'agriculture/img_1693': 'Najdah volunteers walking through a school compound',
  'agriculture/img_1714': 'Najdah volunteers and community members at a tree-growing event',
  'agriculture/img_1757': 'Volunteers planting trees in a school compound',
  'agriculture/img_1803': 'Students and Najdah volunteers gathered outdoors',
  'agriculture/img_1966': 'Tree seedlings in a wheelbarrow at a nursery',
  'agriculture/img_1970': 'Najdah volunteers tending young trees',
  'agriculture/img_1981': 'Volunteers with tree seedlings in a nursery',
  'agriculture/img_1984': 'Volunteers sorting seedlings among young trees',
  'agriculture/img_1986': 'A volunteer tending seedlings',
  'agriculture/img_1990': 'Two Najdah volunteers crouching among tree seedlings',
  'agriculture/img_1991': 'Volunteers with seedlings in a tree nursery',
  'agriculture/img_1996': 'Volunteers arranging seedlings in a nursery',
  'agriculture/img_1997': 'A volunteer planting a tree seedling',
  'agriculture/img_2010': 'Najdah volunteers walking among young trees',
  'child-rights/dsc00995': 'Children playing football on a dusty field',
  'child-rights/dsc00996': 'Children playing football together',
  'child-rights/dsc00999': 'Children running across an open field',
  'child-rights/img_6083': 'A boy reading among his classmates',
  'community/water-trucking': 'A man filling water barrels from a hose at a Najdah water delivery',
  'community/dsc07055': 'Women seated at a community meeting under a Najdah banner',
  'community/dsc07056': 'Women at a community meeting beneath a Najdah banner',
  'community/dsc07062': 'A Najdah staff member handing out papers to women at a meeting',
  'community/dsc07072': 'Najdah staff speaking with women at a community gathering',
  'community/img_6759': 'A relief worker handing food supplies to women',
  'community/img_7388': 'A large crowd at an outdoor community gathering',
  'community/img_7389': 'Community members seated at an outdoor gathering',
  'community/img_7409': 'Najdah staff at a large outdoor community gathering',
  'community/img_7410': 'Najdah staff among community members at an outdoor gathering',
  'community/img_7834': 'Elders at a meeting under a Najdah banner',
  'community/img_7858': 'A Najdah staff member with community members in a classroom',
  'community/img_7862': 'Community members gathered in a hall with a Najdah banner',
  'community/img_7866': 'A Najdah staff member speaking at a blackboard',
  'community/img_7868': 'A Najdah staff member addressing a class',
  'education/school-building': 'A two-storey school building with arched windows and a green roof',
  'education/dsc00985': 'Girls reading together',
  'education/img_0300': 'Children holding up their books',
  'education/img_0387': 'A girl reading a book',
  'education/img_0395': 'Girls holding up their books in class',
  'education/img_0400': 'Boys reading together in class',
  'education/img_6065': 'Children reading together',
  'education/img_6083': 'A boy reading among his classmates',
  'education/img_6131': 'Boys reading together',
  'education/img_6132': 'Students reading at their desks',
  'education/img_6134': 'Children with their books',
  'education/img_6137': 'Children and adults at an outdoor gathering',
  'food-security/img_6183': 'Rows of food sacks ready for distribution',
  'food-security/img_7442': 'Goats and cattle for Qurbani in an open field',
  'food-security/img_7447': 'A Najdah staff member with Qurbani livestock',
  'food-security/img_7454': 'A Najdah staff member standing among livestock',
  'food-security/img_7460': 'Najdah staff with a Qurbani Program 2026 banner beside livestock',
  'food-security/img_7461': 'Najdah staff with a Qurbani Program 2026 banner in a field',
  'food-security/img_7477': 'Najdah staff overseeing livestock in a field',
}

// '/images/education/img_6131.webp' -> 'Boys reading together'
export const altFor = (src: string) => ALT[src.replace(/^\/images\//, '').replace(/\.webp$/, '')] ?? ''
