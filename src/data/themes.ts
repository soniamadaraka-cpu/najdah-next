// The eight programmes on "Our work". Each one has its own page at /our-work/<slug>.
// All wording (tagline, introduction, approaches, closing section) is copied from Najdah's
// website content document; `text` is the short line on the Our work pillars.
// Photos come from the project folders (see images.js); swap any path to change a picture.
export type Theme = {
  slug: string
  title: string
  text: string
  hero: string
  tagline: string
  intro: string[]
  lead: string | null
  approaches: { title: string; text: string }[]
  closingTitle: string | null
  closing: string[]
}

export const themes: Theme[] = [
  {
    "slug": "education",
    "title": "Education",
    "text": "Access, scholarships, and mentorship for vulnerable children",
    "hero": "/images/education/school-building.webp",
    "tagline": "Expanding Access to Education and Creating Opportunities for Every Child",
    "intro": [
      "Children and young people in vulnerable communities across Northeastern Kenya continue to face barriers to education due to poverty, displacement, drought, limited household resources, and other social and economic challenges. These barriers can lead to absenteeism, dropout, and reduced opportunities for children to reach their full potential.",
      "Najdah Organization for Relief and Development's Education Program seeks to improve access to quality and inclusive education while supporting vulnerable children and young people to remain in school, develop their potential, and prepare for their future."
    ],
    "lead": "Najdah works with communities, schools, education authorities, families, and partners to promote educational opportunities through:",
    "approaches": [
      {
        "title": "Access to education",
        "text": "Supporting vulnerable children to enrol in, remain in, and successfully complete their education."
      },
      {
        "title": "Orphans' scholarships",
        "text": "Providing targeted educational support and scholarships to orphaned and vulnerable children facing financial barriers to schooling."
      },
      {
        "title": "School feeding programmes",
        "text": "Supporting school feeding initiatives that improve children's nutrition, encourage attendance, and create a more supportive learning environment."
      },
      {
        "title": "Mentorship and career guidance",
        "text": "Providing mentorship, career talks, life-skills education, and guidance to help young people make informed decisions about education, careers, and their future."
      },
      {
        "title": "Community engagement",
        "text": "Working with parents, teachers, community leaders, and other stakeholders to promote the value of education and address barriers that keep children out of school."
      }
    ],
    "closingTitle": "Investing in Education, Investing in the Future",
    "closing": [
      "Najdah believes that education is a powerful pathway out of poverty and a foundation for resilient and empowered communities. By supporting access, retention, nutrition, mentorship, and opportunities for vulnerable children and young people, we seek to ensure that no child is left behind because of their circumstances.",
      "Through our Education Program, Najdah works toward communities where every child has the opportunity to learn, grow, and build a better future."
    ]
  },
  {
    "slug": "human-child-rights",
    "title": "Human & Child Rights",
    "text": "Protection, dignity, and safe environments for children",
    "hero": "/images/community/img_7834.webp",
    "tagline": "Protecting Rights, Promoting Dignity, and Creating Safe Environments for Children",
    "intro": [
      "Children and vulnerable individuals in Northeastern Kenya can face barriers to their rights and wellbeing due to poverty, harmful cultural practices, limited access to education, displacement, and other forms of vulnerability. Najdah Organization for Relief and Development is committed to promoting dignity, equality, protection, and the rights of every child and community member.",
      "The Human and Child Rights Program focuses on strengthening awareness and protection of children's rights, promoting safe and supportive environments, and addressing practices that can harm children's health, education, dignity, and future opportunities."
    ],
    "lead": "Najdah works with children, families, communities, schools, leaders, government institutions, and other partners to promote and protect rights through:",
    "approaches": [
      {
        "title": "Children's rights awareness",
        "text": "Promoting awareness of children's rights, protection mechanisms, and the responsibilities of families and communities to safeguard children."
      },
      {
        "title": "Child protection",
        "text": "Supporting community-based approaches to prevent and respond to abuse, neglect, exploitation, violence, and other forms of harm against children."
      },
      {
        "title": "Education support",
        "text": "Promoting children's right to education and supporting vulnerable children facing barriers to accessing and remaining in school."
      },
      {
        "title": "Early childhood development",
        "text": "Supporting children's early learning, development, protection, and wellbeing during the critical early years."
      },
      {
        "title": "Prevention of harmful cultural practices",
        "text": "Raising awareness and working with communities and influential leaders to prevent practices that negatively affect children, including Female Genital Mutilation (FGM) and child marriage."
      },
      {
        "title": "Community dialogue and engagement",
        "text": "Working with parents, elders, religious leaders, women, youth, teachers, and other stakeholders to promote positive social norms and child-centred approaches to protection."
      },
      {
        "title": "Referral and coordination",
        "text": "Strengthening linkages between communities and relevant protection, health, education, legal, and social services for children and vulnerable individuals in need of support."
      }
    ],
    "closingTitle": "Protecting Children, Strengthening Communities",
    "closing": [
      "Najdah believes that every child has the right to safety, education, health, dignity, and the opportunity to reach their full potential. Protecting these rights requires meaningful engagement with children, families, communities, institutions, and local leadership.",
      "Through this program, Najdah works to promote safer communities, strengthen child protection systems, challenge harmful practices, and ensure that children can grow and develop in an environment free from violence, exploitation, discrimination, and harmful practices."
    ]
  },
  {
    "slug": "water-sanitation-hygiene",
    "title": "Water, Sanitation & Hygiene",
    "text": "Safe water and dignified sanitation for underserved communities",
    "hero": "/images/community/water-trucking.webp",
    "tagline": "Expanding Access to Safe Water, Improved Sanitation, and Healthy Communities",
    "intro": [
      "Across Northeastern Kenya, particularly in Mandera County, communities continue to face significant challenges in accessing safe water, adequate sanitation, and essential hygiene services. Recurrent droughts, floods, water scarcity, poverty, climate change, and limited infrastructure disproportionately affect women, children, pastoralist communities, older persons, persons with disabilities, and other vulnerable groups. These challenges increase exposure to waterborne diseases, undermine dignity, affect school attendance, and place additional burdens on already vulnerable households.",
      "The Water, Sanitation and Hygiene (WASH) Program is a core component of Najdah Organization for Relief and Development's humanitarian and development work. The program seeks to ensure that vulnerable and underserved communities have equitable and sustainable access to safe water, dignified sanitation, and appropriate hygiene practices.",
      "Our work contributes directly to Sustainable Development Goal 6 (SDG 6): Clean Water and Sanitation, while also supporting progress in health, education, gender equality, livelihoods, protection, and community resilience. In humanitarian settings, Najdah integrates WASH interventions within the Humanitarian-Development-Peace Nexus, responding to immediate needs while strengthening long-term community capacity and resilience."
    ],
    "lead": null,
    "approaches": [],
    "closingTitle": null,
    "closing": []
  },
  {
    "slug": "peacebuilding",
    "title": "Peacebuilding",
    "text": "Dialogue, reconciliation, and social cohesion across the Horn of Africa",
    "hero": "/images/community/img_7388.webp",
    "tagline": "Building Peace, Strengthening Communities, and Promoting Social Cohesion",
    "intro": [
      "In the ASAL regions of Kenya and across the Horn of Africa, communities continue to experience recurring conflicts, violence, and insecurity. These conflicts often affect relationships between neighbouring communities, disrupt livelihoods, limit access to essential services, and make it difficult for humanitarian and development organizations to reach people in need.",
      "The Peacebuilding Program is a core initiative of Najdah Organization for Relief and Development, focused on promoting peaceful, inclusive, and harmonious communities across East Africa. Guided by our mission of “Humanity for All,” Najdah believes that every person has the right to live in safety, dignity, and peace. No community or individual should suffer because of violence or conflict.",
      "Najdah recognizes that peace, humanitarian action, and development are closely inter-connected. Conflict can destroy livelihoods, displace families, increase poverty, and prevent people from accessing humanitarian assistance and development opportunities. For this reason, our work follows the Humanitarian-Development-Peace Triple Nexus, addressing immediate humanitarian needs while also supporting long-term peace, resilience, and community development."
    ],
    "lead": "Najdah works with communities, local leaders, government institutions, and other partners to prevent and reduce conflict and strengthen peaceful relationships. Our peacebuilding activities include:",
    "approaches": [
      {
        "title": "Community dialogue and conflict prevention",
        "text": "Bringing together communities, elders, leaders, and other stakeholders to discuss sources of conflict, build trust, and find peaceful solutions."
      },
      {
        "title": "Inter-community peacebuilding",
        "text": "Supporting dialogue and reconciliation between communities affected by conflict, including communities competing over natural resources, grazing areas, water, and other shared resources."
      },
      {
        "title": "Engagement with elders and traditional leaders",
        "text": "Working with respected community elders and traditional conflict-resolution structures to promote reconciliation, peaceful coexistence, and locally led solutions."
      },
      {
        "title": "Women and youth participation",
        "text": "Strengthening the role of women and young people as peacebuilders and supporting their meaningful participation in decisions affecting their communities."
      },
      {
        "title": "Interfaith peace initiatives",
        "text": "Bringing together faith leaders and communities to promote tolerance, understanding, peaceful coexistence, and respect for diversity."
      },
      {
        "title": "Preventing violent extremism",
        "text": "Supporting community-based approaches that strengthen social cohesion, resilience, positive engagement of young people, and peaceful alternatives to violence and radicalization."
      },
      {
        "title": "Community security and collaboration",
        "text": "Working with county and national government institutions, security actors, elders, and communities to support peaceful approaches to conflict prevention, including community-led efforts around disarmament and improved security."
      },
      {
        "title": "Peace education and awareness",
        "text": "Promoting knowledge, attitudes, and behaviours that encourage tolerance, dialogue, non-violence, and peaceful conflict resolution."
      }
    ],
    "closingTitle": "Working Together for Lasting Peace",
    "closing": [
      "Najdah believes that lasting peace must be locally owned and community led. We therefore work closely with elders, women, youth, religious leaders, community groups, government institutions, and other partners to create spaces where people can listen to one another, resolve differences peacefully, and work together for a better future.",
      "Through these efforts, Najdah seeks to strengthen peace, social cohesion, community resilience, and peaceful coexistence across the ASAL regions of Kenya and the wider Horn of Africa.",
      "Our vision is simple: communities where people live together peacefully, resolve differences without violence, and have the opportunity to live with dignity and hope."
    ]
  },
  {
    "slug": "health-nutrition",
    "title": "Health & Nutrition",
    "text": "Preventive care and nutrition for children and vulnerable households",
    "hero": "/images/community/dsc07072.webp",
    "tagline": "Improving Health, Preventing Disease, and Protecting Vulnerable Lives",
    "intro": [
      "Communities across Northeastern Kenya continue to face barriers to quality healthcare, preventive services, and adequate nutrition. Children, pregnant and lactating women, older persons, and vulnerable households are particularly affected by preventable diseases, malnutrition, and limited access to essential health services.",
      "Najdah Organization for Relief and Development's Health and Nutrition Program focuses on improving access to essential healthcare, strengthening disease prevention, responding to health emergencies, and promoting better nutrition among vulnerable communities."
    ],
    "lead": "Najdah works with communities, health facilities, government institutions, and partners to promote healthier and more resilient communities through:",
    "approaches": [
      {
        "title": "Child healthcare",
        "text": "Supporting access to essential child health services, health education, immunization awareness, growth monitoring, and early identification of health concerns."
      },
      {
        "title": "Disease prevention and control",
        "text": "Supporting community awareness, prevention, screening, referral, and response activities for tuberculosis (TB) and other communicable diseases."
      },
      {
        "title": "Emergency disease outbreak response",
        "text": "Supporting timely community-based response to disease outbreaks through awareness, surveillance support, referral, hygiene promotion, and coordination with relevant health authorities."
      },
      {
        "title": "Child nutrition support",
        "text": "Promoting prevention and early identification of malnutrition and supporting appropriate nutrition interventions for children and other vulnerable groups."
      },
      {
        "title": "Public health awareness",
        "text": "Conducting community health education and awareness on disease prevention, hygiene, nutrition, maternal and child health, and healthy practices."
      },
      {
        "title": "Community health promotion",
        "text": "Working with community health structures and local health actors to strengthen health-seeking behaviour, early referral, and access to essential services."
      }
    ],
    "closingTitle": "Healthier Communities, Stronger Futures",
    "closing": [
      "Najdah believes that every person deserves access to essential healthcare and the opportunity to live a healthy and dignified life. By combining preventive health, community awareness, disease control, nutrition support, and emergency response, we work to reduce avoidable illness and strengthen community resilience.",
      "Through our Health and Nutrition Program, Najdah seeks to contribute to healthier children, stronger families, and more resilient communities across Mandera and the wider Northeastern region of Kenya."
    ]
  },
  {
    "slug": "food-security-livelihoods",
    "title": "Food Security & Livelihoods",
    "text": "Food relief, cash aid, and resilient livelihoods for families in crisis",
    "hero": "/images/food-security/img_6183.webp",
    "tagline": "Strengthening Food Security, Protecting Livelihoods, and Building Resilience",
    "intro": [
      "In Northeastern Kenya, particularly in Mandera County, recurrent droughts, floods, livestock diseases, poverty, and limited economic opportunities continue to threaten household food security and livelihoods. These challenges disproportionately affect pastoralist communities and other vulnerable households, increasing their dependence on humanitarian assistance.",
      "Najdah Organization for Relief and Development's Food Security and Livelihoods Program combines immediate food assistance with longer-term interventions that help vulnerable households protect their livelihoods, increase food production, and strengthen resilience to recurrent shocks."
    ],
    "lead": "Najdah works with communities, government institutions, and partners to improve food security and strengthen household resilience through:",
    "approaches": [
      {
        "title": "Food assistance",
        "text": "Providing food support to vulnerable households during droughts, disasters, displacement, and other emergencies, including seasonal and Ramadan food assistance."
      },
      {
        "title": "Agricultural training and support",
        "text": "Providing communities with practical agricultural knowledge, inputs, tools, and equipment to improve food production and strengthen climate-resilient livelihoods."
      },
      {
        "title": "Social protection",
        "text": "Supporting vulnerable households through appropriate cash transfer and other social protection interventions that help meet essential needs, protect livelihoods, and reduce vulnerability during periods of crisis."
      },
      {
        "title": "Livestock support and vaccination",
        "text": "Supporting pastoralist communities through livestock vaccination and other animal health interventions to protect productive assets, reduce livestock losses, and safeguard household livelihoods."
      },
      {
        "title": "Livelihood resilience",
        "text": "Promoting savings groups, climate-smart livelihood practices, livestock restocking, and diversified income opportunities to help households recover from shocks and build sustainable self-reliance."
      }
    ],
    "closingTitle": "From Assistance to Resilience",
    "closing": [
      "Najdah believes that sustainable food security requires more than addressing immediate hunger. Our approach connects humanitarian assistance with livelihood recovery, social protection, agricultural development, and livestock resilience, helping communities move from repeated crisis toward greater self-reliance.",
      "Through these efforts, Najdah seeks to contribute to SDG 1 (No Poverty), SDG 2 (Zero Hunger), SDG 8 (Decent Work and Economic Growth), and SDG 13 (Climate Action) while strengthening the resilience and dignity of vulnerable communities across Kenya and in the Horn of Africa."
    ]
  },
  {
    "slug": "emergency-response",
    "title": "Emergency Response",
    "text": "Rapid relief when drought, floods, or conflict strike",
    "hero": "/images/community/img_6759.webp",
    "tagline": "Anticipating Crisis, Responding Early, and Protecting Vulnerable Communities",
    "intro": [
      "Communities across Northeastern Kenya, particularly in Mandera County, are highly exposed to recurrent droughts, floods, disease outbreaks, displacement, conflict, and other emergencies. These shocks can rapidly affect food security, livelihoods, health, water access, and the overall wellbeing of vulnerable households.",
      "Najdah Organization for Relief and Development's Emergency Response Program focuses on strengthening community preparedness, anticipating emerging risks, and providing timely, coordinated assistance when crises occur. Our approach combines Disaster Risk Reduction (DRR), Anticipatory Action, early response, and emergency assistance to reduce the impact of disasters and protect lives and livelihoods."
    ],
    "lead": "Najdah works with communities, government institutions, local leaders, and humanitarian partners to strengthen preparedness and emergency response through:",
    "approaches": [
      {
        "title": "Community-Based Disaster Risk Reduction",
        "text": "Supporting communities to identify risks, develop preparedness measures, strengthen local response capacity, and reduce the impact of disasters."
      },
      {
        "title": "Anticipatory Action",
        "text": "Using early warning information and risk assessments to take timely action before predictable hazards, particularly drought and floods, reach critical levels."
      },
      {
        "title": "Drought Emergency Response",
        "text": "Providing timely assistance to vulnerable households affected by severe drought, including support for food security, water access, livelihoods, and other urgent needs."
      },
      {
        "title": "Rapid Emergency Response",
        "text": "Mobilizing appropriate assistance during sudden-onset emergencies, including floods, displacement, disease outbreaks, and other humanitarian crises."
      },
      {
        "title": "Emergency Preparedness and Coordination",
        "text": "Working with community structures, county authorities, and humanitarian partners to strengthen preparedness, coordination, information sharing, and timely response."
      },
      {
        "title": "Protection of Lives and Livelihoods",
        "text": "Prioritizing interventions that protect vulnerable people, productive assets, essential services, and community resilience during emergencies."
      }
    ],
    "closingTitle": "From Response to Resilience",
    "closing": [
      "Najdah recognizes that effective emergency response begins before a crisis occurs. By strengthening preparedness, acting on early warnings, and supporting communities to anticipate and withstand shocks, we seek to reduce humanitarian needs and prevent emergencies from becoming prolonged crises.",
      "Through this approach, Najdah works to ensure that vulnerable communities are better prepared, better protected, and able to recover more quickly when disasters occur across Mandera and the wider Northeastern region of Kenya."
    ]
  },
  {
    "slug": "charity-community-development",
    "title": "Charity & Community Development",
    "text": "Qurbani, orphans, older persons and community facilities",
    "hero": "/images/food-security/img_7460.webp",
    "tagline": "Supporting Vulnerable People, Strengthening Communities, and Restoring Dignity",
    "intro": [
      "Across Northeastern Kenya, many vulnerable households continue to face poverty, limited access to essential services, and inadequate community infrastructure. Najdah Organization for Relief and Development supports communities through charitable assistance and community development initiatives designed to address immediate needs while strengthening dignity, inclusion, and community wellbeing."
    ],
    "lead": "Najdah works with communities, local leaders, partners, and charitable institutions to support vulnerable individuals and strengthen community facilities through:",
    "approaches": [
      {
        "title": "Qurbani Programmes",
        "text": "Providing meat to vulnerable households during Eid Al-Adha, with priority given to low-income families, orphans, older persons, and other vulnerable groups."
      },
      {
        "title": "Orphans and vulnerable children",
        "text": "Supporting orphaned and vulnerable children with essential needs and assistance that contribute to their wellbeing, protection, education, and dignity."
      },
      {
        "title": "Support for older persons",
        "text": "Providing targeted assistance to older persons facing poverty, social isolation, and limited access to essential household needs."
      },
      {
        "title": "Mosque construction and rehabilitation",
        "text": "Supporting the construction, renovation, and improvement of mosques to provide safe and functional spaces for worship and community activities."
      },
      {
        "title": "Islamic institutions and community facilities",
        "text": "Supporting appropriate community and Islamic institutions that contribute to education, social cohesion, spiritual wellbeing, and community development."
      }
    ],
    "closingTitle": "Building Caring and Inclusive Communities",
    "closing": [
      "Najdah believes that charity is most meaningful when it reaches people with dignity, fairness, and compassion. Our community development efforts therefore seek to ensure that vulnerable individuals are not left behind while strengthening institutions and facilities that serve the wider community.",
      "Through these initiatives, Najdah contributes to stronger, more inclusive, and resilient communities where vulnerable people can live with dignity and hope."
    ]
  }
]

export const themePath = (slug: string) => `/our-work/${slug}`
