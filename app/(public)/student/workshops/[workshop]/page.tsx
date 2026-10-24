import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { notFound } from 'next/navigation'

const workshopPrice = '₹3,000 per student'

const approach = ['Activities', 'Real-Life Case Studies', 'Guided Meditations', 'Group Discussions', 'Reflective Exercises']

const formats = [
  { title: '1-Hour Session', description: 'A focused and engaging session introducing participants to a specific mindset or life-skill topic.' },
  { title: '2–3 Hour Workshop', description: 'A deeper experiential workshop incorporating activities, discussions, reflection, and practical application.' },
  { title: 'Full-Day Workshop', description: 'An immersive experience covering one or multiple topics through a combination of learning and experiential activities.' },
  { title: 'Multi-Day Workshop Series', description: 'A customized learning journey designed around the specific objectives and requirements of the institution or organization.' },
]

// Content inventory sourced from doc/Website content for Mindset.docx.
// The source contains descriptions and general formats, but no workshop-
// specific learning objectives, activities, or benefits.
const workshopDetails = {
  'time-management-goal-setting': {
    title: 'Time Management and Goal Setting',
    description: 'Helping students manage their time effectively, set meaningful goals, prioritize tasks, and develop habits that support academic and personal success.',
    image: '/student-workshops/time-management-goal-setting.jpg',
    imageAlt: 'Student planning study time at a desk with books and a clock',
    sourceNote: 'The supplied source names this topic and provides the description above; it does not provide separate objectives or activities.',
  },
  'personality-development': {
    title: 'Personality Development',
    description: 'Helping students understand themselves better, develop self-awareness, improve communication, build positive personality traits, and present themselves with greater confidence.',
    image: '/student-workshops/personality-development.jpg',
    imageAlt: 'Students discussing and collaborating during a classroom workshop',
    sourceNote: 'The supplied source names this topic and provides the description above; it does not provide separate objectives or activities.',
  },
  'managing-exam-stress': {
    title: 'Managing Exam Stress',
    description: 'Practical techniques to help students understand and manage exam-related stress, pressure, anxiety, and negative thoughts while developing a calm and focused mindset.',
    image: '/student-workshops/managing-exam-stress.jpg',
    imageAlt: 'Student following a revision schedule while preparing at a desk',
    sourceNote: 'The supplied source names this topic and provides the description above; it does not provide separate objectives or activities.',
  },
  'emotional-intelligence': {
    title: 'Emotional Intelligence',
    description: 'The supplied student section does not include a dedicated description for Emotional Intelligence. The broader student workshop introduction focuses on emotional awareness, confidence, resilience, and a positive approach towards academics and personal growth.',
    image: '/student-workshops/emotional-intelligence.jpg',
    imageAlt: 'Students sharing ideas and listening to one another in a group discussion',
    sourceNote: 'A dedicated Emotional Intelligence section was not present in the supplied source document.',
  },
  'resilience-building': {
    title: 'Resilience Building',
    description: 'Helping students understand and manage their emotions, develop empathy, handle challenges constructively, and build emotional resilience.',
    image: '/student-workshops/resilience-building.jpg',
    imageAlt: 'Student reflecting on schoolwork in a classroom',
    sourceNote: 'This description is preserved from the source topic “Emotional Intelligence & Resilience Building.” The source does not provide separate objectives or activities.',
  },
  'building-emotional-resilience-shifting-from-victim-to-victor-mindset': {
    title: 'Building Emotional Resilience – Shifting from Victim to Victor Mindset',
    description: 'Helping participants identify unhelpful thought patterns, take ownership of their responses, develop emotional strength, and shift from a victim mindset to an empowered mindset.',
    image: '/student-workshops/building-emotional-resilience.jpg',
    imageAlt: 'Teacher supporting a student during a one-to-one classroom conversation',
    sourceNote: 'The supplied source places this topic under Teachers / Professionals rather than Students; student-specific material was not supplied.',
  },
} as const

type WorkshopSlug = keyof typeof workshopDetails

export function generateStaticParams() {
  return Object.keys(workshopDetails).map((workshop) => ({ workshop }))
}

export async function generateMetadata({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = workshopDetails[workshop as WorkshopSlug]
  return detail ? { title: `${detail.title} | EduMindWell` } : { title: 'Student Workshop | EduMindWell' }
}

export default async function WorkshopDetailPage({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = workshopDetails[workshop as WorkshopSlug]
  if (!detail) notFound()

  return (
    <div className="bg-white text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link><span className="mx-2">→</span>
          <Link href="/student#workshops" className="hover:text-blue-600">Mindset Workshops · Students</Link><span className="mx-2">→</span>
          <span className="text-slate-900">{detail.title}</span>
        </nav>

        <section className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Student development workshop</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl">{detail.title}</h1>
            <p className="mt-6 text-xl leading-8 text-slate-600">{detail.description}</p>
            <p className="mt-5 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">Workshop investment: {workshopPrice}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-blue-700">Enquire About This Workshop <ArrowRight className="h-4 w-4" /></Link>
              <Link href="#content" className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600">Explore Workshop Content</Link>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-[2rem] bg-slate-100">
            <Image src={detail.image} alt={detail.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 42vw, 100vw" />
          </div>
        </section>

        <div id="content" className="mt-20 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <section>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Understanding the workshop</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">A practical, experiential learning experience</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">Our student workshops are designed to help young minds develop practical life skills, emotional awareness, confidence, resilience, and a positive approach towards academics and personal growth.</p>
            <p className="mt-5 text-lg leading-8 text-slate-600">{detail.description}</p>
            <p className="mt-6 border-l-2 border-blue-200 pl-4 text-sm leading-7 text-slate-500">{detail.sourceNote}</p>
          </section>
          <section>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">The EduMindWell approach</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Interactive and experiential</h2>
            <ul className="mt-6 space-y-4">{approach.map((item) => <li key={item} className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />{item}</li>)}</ul>
            <p className="mt-6 leading-7 text-slate-600">Our approach goes beyond theoretical learning, encouraging participants to experience, reflect, apply, and transform.</p>
          </section>
        </div>

        <section className="mt-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Duration and delivery options</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Choose a format that fits your audience</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{formats.map((format) => <article key={format.title} className="rounded-3xl border border-slate-200 p-6"><h3 className="font-bold text-slate-950">{format.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{format.description}</p></article>)}</div>
          <p className="mt-6 leading-7 text-slate-600">The workshops can be customized based on the age group, audience, objectives, duration, and specific requirements of the school, institution, or organization.</p>
        </section>

        <section className="mt-20 flex flex-col gap-7 rounded-[2rem] bg-slate-950 px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-3xl font-bold sm:text-4xl">Interested in this workshop?</h2><p className="mt-4 max-w-2xl leading-7 text-slate-300">Connect with EduMindWell to discuss this workshop and explore a suitable programme for your students.</p></div>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-blue-50">Enquire About This Workshop <ArrowRight className="h-4 w-4" /></Link>
        </section>

        <Link href="/student#workshops" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="h-4 w-4" /> Back to student workshops</Link>
      </div>
    </div>
  )
}
