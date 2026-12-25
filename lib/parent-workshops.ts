export type ParentWorkshop = {
  slug: string
  title: string
  sourceTitle: string
  tagline: string
  ageRange: string
  description: string
  image: string
  imageAlt: string
  sourceNote: string
}

export const parentWorkshops: ParentWorkshop[] = [
  {
    slug: 'parenting-the-toddler-through-subconscious-programming',
    title: 'Parenting the Toddler: Through Subconscious Programming',
    sourceTitle: 'Training the Subconscious Mind of Your Toddler',
    tagline: "Understanding the early developmental years and how parents can consciously create a positive environment.",
    ageRange: 'Ages 2–6 Years',
    description: "Understanding the early developmental years and how parents can consciously create a positive environment that influences a child's beliefs, emotional patterns, behaviour, and overall development.",
    image: '/parent-toddler.png',
    imageAlt: 'A mother reading with her toddler at home',
    sourceNote: 'The supplied source provides this workshop description and age range. It does not provide separate learning objectives or activities for this topic.',
  },
  {
    slug: 'parenting-young-minds-identify-reflect-connect',
    title: 'Parenting Young Minds: Identify, Reflect & Connect',
    sourceTitle: 'Parenting Young Minds',
    tagline: 'Helping parents understand the emotional, behavioural, and developmental needs of children during the growing years.',
    ageRange: 'Ages 7–12 Years',
    description: 'Helping parents understand the emotional, behavioural, and developmental needs of children during the growing years while developing healthier communication and parenting approaches.',
    image: '/parent-young-minds.png',
    imageAlt: 'A parent listening to her child indoors at a table',
    sourceNote: 'The supplied source provides this workshop description and age range. It does not provide separate learning objectives or activities for this topic.',
  },
  {
    slug: 'parenting-the-new-age-child',
    title: 'Parenting the New-Age Child',
    sourceTitle: 'Parenting the New-Age Child',
    tagline: "Understanding teenagers in today's rapidly changing world and strengthening parent-child communication.",
    ageRange: 'Ages 13–17 Years',
    description: "Understanding teenagers in today's rapidly changing world, strengthening parent-child communication, managing emotional challenges, and building a supportive relationship based on trust and understanding.",
    image: '/parent-new-age.png',
    imageAlt: 'A parent listening to her teenage child indoors',
    sourceNote: 'The supplied source provides this workshop description and age range. It does not provide separate learning objectives or activities for this topic.',
  },
]

export const parentWorkshopApproach = ['Activities', 'Real-Life Case Studies', 'Guided Meditations', 'Group Discussions', 'Reflective Exercises']

export const parentWorkshopFormats = [
  { title: '1-Hour Session', description: 'A focused and engaging session introducing participants to a specific mindset or life-skill topic.' },
  { title: '2–3 Hour Workshop', description: 'A deeper experiential workshop incorporating activities, discussions, reflection, and practical application.' },
  { title: 'Full-Day Workshop', description: 'An immersive experience covering one or multiple topics through a combination of learning and experiential activities.' },
  { title: 'Multi-Day Workshop Series', description: 'A customized learning journey designed around the specific objectives and requirements of the institution or organization.' },
]

export function getParentWorkshop(slug: string) {
  return parentWorkshops.find((workshop) => workshop.slug === slug)
}
