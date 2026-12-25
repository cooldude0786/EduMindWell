export type StudentWorkshop = {
  slug: string
  title: string
  description: string
  image: string
  imageAlt: string
  sourceNote: string
}

export const studentWorkshops: StudentWorkshop[] = [
  {
    slug: 'time-management-goal-setting',
    title: 'Time Management and Goal Setting',
    description: 'Helping students manage their time effectively, set meaningful goals, prioritise tasks, and develop habits that support academic and personal success.',
    image: '/student-workshops/time-management-goal-setting.jpg',
    imageAlt: 'Student planning study time at a desk with books and a clock',
    sourceNote: 'The supplied source names this topic and provides the description above; it does not provide separate objectives or activities.',
  },
  {
    slug: 'personality-development',
    title: 'Personality Development',
    description: 'Helping students understand themselves better, develop self-awareness, improve communication, build positive personality traits, and present themselves with greater confidence.',
    image: '/student-workshops/personality-development.jpg',
    imageAlt: 'Students discussing and collaborating during a classroom workshop',
    sourceNote: 'The supplied source names this topic and provides the description above; it does not provide separate objectives or activities.',
  },
  {
    slug: 'managing-exam-stress',
    title: 'Managing Exam Stress',
    description: 'Practical techniques to help students understand and manage exam-related stress, pressure, anxiety, and negative thoughts while developing a calm and focused mindset.',
    image: '/student-workshops/managing-exam-stress.jpg',
    imageAlt: 'Student following a revision schedule while preparing at a desk',
    sourceNote: 'The supplied source names this topic and provides the description above; it does not provide separate objectives or activities.',
  },
  {
    slug: 'emotional-intelligence',
    title: 'Emotional Intelligence',
    description: 'The supplied student section does not include a dedicated description for Emotional Intelligence. The broader student workshop introduction focuses on emotional awareness, confidence, resilience, and a positive approach towards academics and personal growth.',
    image: '/student-workshops/emotional-intelligence.jpg',
    imageAlt: 'Students sharing ideas and listening to one another in a group discussion',
    sourceNote: 'A dedicated Emotional Intelligence section was not present in the supplied source document.',
  },
  {
    slug: 'resilience-building',
    title: 'Resilience Building',
    description: 'Helping students understand and manage their emotions, develop empathy, handle challenges constructively, and build emotional resilience.',
    image: '/student-workshops/resilience-building.jpg',
    imageAlt: 'Student reflecting on schoolwork in a classroom',
    sourceNote: 'This description is preserved from the source topic “Emotional Intelligence & Resilience Building.” The source does not provide separate objectives or activities.',
  },
  {
    slug: 'building-emotional-resilience-shifting-from-victim-to-victor-mindset',
    title: 'Building Emotional Resilience – Shifting from Victim to Victor Mindset',
    description: 'Helping participants identify unhelpful thought patterns, take ownership of their responses, develop emotional strength, and shift from a victim mindset to an empowered mindset.',
    image: '/student-workshops/building-emotional-resilience.jpg',
    imageAlt: 'Teacher supporting a student during a one-to-one classroom conversation',
    sourceNote: 'The supplied source places this topic under Teachers / Professionals rather than Students; student-specific material was not supplied.',
  },
]

export const studentWorkshopApproach = ['Activities', 'Real-Life Case Studies', 'Guided Meditations', 'Group Discussions', 'Reflective Exercises']

export const studentWorkshopFormats = [
  { title: '1-Hour Session', description: 'A focused and engaging session introducing participants to a specific mindset or life-skill topic.' },
  { title: '2–3 Hour Workshop', description: 'A deeper experiential workshop incorporating activities, discussions, reflection, and practical application.' },
  { title: 'Full-Day Workshop', description: 'An immersive experience covering one or multiple topics through a combination of learning and experiential activities.' },
  { title: 'Multi-Day Workshop Series', description: 'A customized learning journey designed around the specific objectives and requirements of the institution or organization.' },
]

export function getStudentWorkshop(slug: string) {
  return studentWorkshops.find((workshop) => workshop.slug === slug)
}
