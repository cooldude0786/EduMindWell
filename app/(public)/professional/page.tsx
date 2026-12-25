import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  Clock,
  Sun,
  UsersRound,
} from 'lucide-react'

const professionalWorkshops = [
  {
    title: 'Emotional Intelligence and Relationship Skills',
    description:
      'Build self-awareness, empathy and communication habits that strengthen professional relationships.',
    image: '/professional-emotional-intelligence.jpg',
    imageAlt: 'Professionals discussing ideas together around a meeting table',
    slug: 'emotional-intelligence-and-relationship-skills',
  },
  {
    title: 'Team Bonding',
    description:
      'Create stronger team connections through trust, collaboration and shared purpose.',
    image: '/professional-team-bonding.jpg',
    imageAlt: 'A team collaborating around a table during a workshop',
    slug: 'team-bonding',
  },
  {
    title: 'Overcoming Limiting Beliefs',
    description:
      'Recognise unhelpful beliefs, shift perspective and move forward with greater confidence.',
    image: '/professional-limiting-beliefs.jpg',
    imageAlt: 'A professional arranging ideas on a wall of sticky notes',
    slug: 'overcoming-limiting-beliefs',
  },
  {
    title: 'Time and Priority Management',
    description:
      'Make focused choices, organise competing demands and protect time for meaningful progress.',
    image: '/professional-time-priority.jpg',
    imageAlt: 'A facilitator presenting to professionals in a meeting room',
    slug: 'time-and-priority-management',
  },
  {
    title: 'Creative Visualization for Goal Achievement',
    description:
      'Turn aspirations into clear direction by connecting imagination, intention and action.',
    image: '/professional-creative-visualization.jpg',
    imageAlt: 'A professional reflecting and writing in a journal',
    slug: 'creative-visualization-for-goal-achievement',
  },
  {
    title: 'Growth Mindset with Gratitude Journaling',
    description:
      'Develop a learning-oriented outlook and reflective practices that support steady growth.',
    image: '/professional-growth-gratitude.jpg',
    imageAlt: 'Professionals taking part in a guided mindfulness session',
    slug: 'growth-mindset-with-gratitude-journaling',
  },
]

const workshopFormats = [
  {
    title: '1-Hour Sessions',
    description: 'Focused learning on a specific topic.',
    icon: Clock,
    accent: 'bg-blue-50 text-blue-700',
  },
  {
    title: '2–3-Hour Workshops',
    description: 'Deeper exploration with additional activities, practice and reflection.',
    icon: CalendarClock,
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'Full-Day Programmes',
    description:
      'Structured learning experiences covering multiple aspects of a selected theme.',
    icon: Sun,
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    title: 'Multi-Day Programmes or Series',
    description:
      'Progressive learning designed to reinforce concepts and encourage practical application over time.',
    icon: CalendarDays,
    accent: 'bg-violet-50 text-violet-700',
  },
]

const participantExpectations = [
  {
    title: 'Interactive and Experiential Activities',
    description:
      'Hands-on exercises that invite participants to apply ideas, practise skills and learn through doing.',
    image: '/participant-interactive-activities.jpg',
    imageAlt: 'Professionals taking part in an interactive group activity',
  },
  {
    title: 'Real-Life Case Studies and Relatable Examples',
    description:
      'Familiar workplace scenarios that make concepts easier to understand and connect to daily experience.',
    image: '/participant-case-studies.jpg',
    imageAlt: 'A facilitator presenting a practical example to professionals',
  },
  {
    title: 'Guided Meditations and Relaxation Practices',
    description:
      'Simple guided practices that support calm, focus and awareness during the learning experience.',
    image: '/participant-guided-meditations.jpg',
    imageAlt: 'Professionals participating in a guided meditation session',
  },
  {
    title: 'Group Discussions and Collaborative Exercises',
    description:
      'Structured conversation and shared activities that help participants learn with and from one another.',
    image: '/participant-group-discussions.jpg',
    imageAlt: 'Professionals sharing ideas during a group discussion',
  },
  {
    title: 'Reflective Activities and Practical Takeaways',
    description:
      'Time to pause, consider learning and identify practical next steps to carry forward.',
    image: '/participant-reflective-activities.jpg',
    imageAlt: 'A professional reflecting and writing in a journal',
  },
  {
    title: 'Actionable Techniques for Everyday Life',
    description:
      'Practical methods participants can apply in everyday situations at work and beyond.',
    image: '/participant-actionable-techniques.png',
    imageAlt: 'A professional turning ideas into practical actions on a planning wall',
  },
]

export const metadata = {
  title: 'Professional Development Workshops | EduMindWell',
  description:
    'Professional development workshops that strengthen communication, emotional well-being, relationships, and performance.',
}

export default function ProfessionalPage() {
  return (
    <div className="overflow-hidden bg-slate-950 text-white">
      <section
        id="hero"
        aria-labelledby="professional-hero-title"
        className="relative isolate flex min-h-[calc(100svh-3rem)] overflow-hidden sm:min-h-[680px]"
      >
        <Image
          src="/professionals-engaging-exhibition.jpg"
          alt="Professionals engaging with an exhibition together"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[62%_center] sm:object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,0.94)_0%,rgba(2,6,23,0.78)_34%,rgba(2,6,23,0.34)_68%,rgba(2,6,23,0.12)_100%)] sm:bg-[linear-gradient(90deg,rgba(2,6,23,0.94)_0%,rgba(2,6,23,0.76)_38%,rgba(2,6,23,0.28)_72%,rgba(2,6,23,0.08)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/10 sm:hidden"
          aria-hidden="true"
        />

        <div className="mx-auto flex w-full max-w-7xl items-center px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-emerald-200 sm:text-sm sm:tracking-[0.32em]">
              <span className="h-px w-8 bg-emerald-300/80" aria-hidden="true" />
              EduMindWell · Professional development
            </p>

            <div className="mt-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-emerald-200 backdrop-blur-sm sm:mt-9">
              <UsersRound className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1
              id="professional-hero-title"
              className="mt-6 max-w-2xl text-4xl font-bold leading-[1.04] tracking-tight text-white sm:mt-7 sm:text-6xl lg:text-[4.25rem]"
            >
              Strengthening People Skills, Emotional Well-Being and Performance
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:mt-8 sm:text-lg sm:leading-8">
              Develop the mindset and interpersonal skills to communicate effectively,
              build meaningful professional relationships, navigate challenges and grow
              with confidence.
            </p>

            <Link
              href="#professional-workshops"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-950/25 transition hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:mt-10 sm:px-6"
            >
              Explore Professional Workshops
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="professional-workshops"
        aria-labelledby="professional-workshops-title"
        className="bg-[#fbfaf8] px-6 py-20 text-slate-900 sm:px-10 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
              The catalogue
            </p>
            <h2
              id="professional-workshops-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl"
            >
              Our Professional Development Workshops
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Explore workshops designed to strengthen professional skills, workplace
              relationships and personal growth.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {professionalWorkshops.map((workshop) => (
              <article
                key={workshop.slug}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={workshop.image}
                    alt={workshop.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold leading-snug text-slate-950">
                    {workshop.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                    {workshop.description}
                  </p>
                  <Link
                    href={`/professional/workshops/${workshop.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    Explore Workshop
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="workshop-format-title"
        className="bg-white px-6 py-20 text-slate-900 sm:px-10 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
              Designed around your needs
            </p>
            <h2
              id="workshop-format-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl"
            >
              Workshop Format and Customisation
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Flexible programmes designed around your organisation&apos;s learning
              objectives and requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {workshopFormats.map((format) => {
              const Icon = format.icon

              return (
                <article
                  key={format.title}
                  className="flex min-h-[230px] flex-col rounded-[1.5rem] border border-slate-200 bg-slate-50/70 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5 sm:p-7"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${format.accent}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-7 text-xl font-bold leading-snug text-slate-950">
                    {format.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {format.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="participants-expect-title"
        className="bg-[#fbfaf8] px-6 py-20 text-slate-900 sm:px-10 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">
              The learning experience
            </p>
            <h2
              id="participants-expect-title"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl"
            >
              What Participants Can Expect
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {participantExpectations.map((item) => (
              <article
                key={item.title}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-900/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold leading-snug text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="professional-cta-title"
        className="bg-[#0b3b32] px-6 py-20 text-white sm:px-10 sm:py-24"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-200">
              A meaningful next step
            </p>
            <h2
              id="professional-cta-title"
              className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            >
              Let&apos;s Create a Meaningful Learning Experience
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-50/85 sm:text-lg sm:leading-8">
              Every organisation has unique learning needs. Let&apos;s explore how
              EduMindWell can create a workshop experience aligned with your team&apos;s
              goals.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b3b32]"
          >
            Enquire About a Workshop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
