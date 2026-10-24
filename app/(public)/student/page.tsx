import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Brain,
  HeartHandshake,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'

const workshopPrice = '₹3,000 per student'

const workshops = [
  {
    icon: Target,
    title: 'Time Management and Goal Setting',
    description: 'Helping students manage time, set meaningful goals, prioritise tasks, and build supportive habits.',
    slug: 'time-management-goal-setting',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    icon: Sparkles,
    title: 'Personality Development',
    description: 'Confidence, communication, and self-awareness.',
    slug: 'personality-development',
    color: 'bg-indigo-50 text-indigo-700',
  },
  {
    icon: ShieldCheck,
    title: 'Managing Exam Stress',
    description: 'Healthy coping strategies and exam confidence.',
    slug: 'managing-exam-stress',
    color: 'bg-cyan-50 text-cyan-700',
  },
  {
    icon: Brain,
    title: 'Emotional Intelligence',
    description: 'Emotional awareness, empathy, and relationships.',
    slug: 'emotional-intelligence',
    color: 'bg-violet-50 text-violet-700',
  },
  {
    icon: RefreshCw,
    title: 'Resilience Building',
    description: 'Adaptability and learning from setbacks.',
    slug: 'resilience-building',
    color: 'bg-sky-50 text-sky-700',
  },
  {
    icon: Lightbulb,
    title: 'Building Emotional Resilience – Shifting from Victim to Victor Mindset',
    description: 'Identifying unhelpful thought patterns, taking ownership of responses, and developing emotional strength.',
    slug: 'building-emotional-resilience-shifting-from-victim-to-victor-mindset',
    color: 'bg-amber-50 text-amber-700',
  },
]

export const metadata = {
  title: 'Student Mindset Workshops | EduMindWell',
  description:
    'Practical, interactive workshops that help students build confidence, resilience, and future-ready skills.',
}

export default function StudentPage() {
  return (
    <div className="overflow-hidden bg-white text-slate-900">
      <section className="relative pb-20 lg:pb-24">
        <div className="relative isolate mx-auto grid min-h-[650px] max-w-7xl grid-cols-1 overflow-hidden rounded-[2rem] bg-[#f7fbfc] md:grid-cols-[0.9fr_1.1fr] lg:block lg:min-h-[610px]">
          <div className="relative hidden md:col-start-2 md:row-start-1 md:block md:h-full md:min-h-[650px] md:w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:min-h-0 lg:w-[62%]">
            <Image
              src="/student-workshop-hero-final.png"
              alt="Students collaborating during an EduMindWell workshop"
              fill
              priority
              className="student-hero-image object-cover object-center"
              sizes="(min-width: 1024px) 62vw, 100vw"
            />
          </div>
          <div className="relative z-20 col-start-1 row-start-1 mx-auto flex min-h-[650px] max-w-7xl flex-col justify-between px-4 py-10 sm:px-8 sm:py-14 lg:min-h-[610px] lg:px-14 lg:py-20">
            <div className="max-w-xl lg:max-w-[43%]">
              <p className="mb-4 text-[9px] font-bold uppercase tracking-[0.22em] text-blue-600 sm:mb-5 sm:text-xs sm:tracking-[0.3em]">
                EduMindWell · Student Development
              </p>
              <div className="mb-4 flex items-center gap-3 text-blue-500">
                <span className="h-px w-8 bg-blue-300" />
                <Lightbulb className="h-5 w-5" />
              </div>
              <h1 className="max-w-xl text-2xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-4xl md:text-4xl lg:text-[3.35rem]">
                Building Confident, Resilient &amp; Future-Ready Minds
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-6 text-slate-600 sm:mt-7 sm:text-lg sm:leading-8">
                Help students develop practical skills to manage academic pressure,
                build confidence, understand emotions, and navigate life&apos;s challenges.
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:mt-9 sm:flex-row">
                <Link
                  href="#workshops"
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Explore Our Workshops
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Connect with Us
                </Link>
              </div>
              <p className="mt-5 text-sm font-semibold text-slate-700">
                Workshop investment: <span className="text-blue-700">{workshopPrice}</span>
              </p>
            </div>

            <div className="grid max-w-4xl gap-3 border-t border-slate-300/70 pt-4 lg:grid-cols-3 lg:max-w-[46%] lg:gap-0 lg:border-t-0 lg:pt-0">
              <div className="flex items-center gap-3 text-slate-800 sm:pr-6 lg:border-r lg:border-slate-300/70">
                <Target className="h-5 w-5 shrink-0 text-blue-600" />
                <span><strong className="block text-sm text-slate-800">Practical Skills</strong><small className="text-xs text-slate-500">Make progress visible</small></span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 sm:px-6 lg:border-r lg:border-slate-300/70">
                <HeartHandshake className="h-5 w-5 shrink-0 text-cyan-600" />
                <span><strong className="block text-sm text-slate-800">Emotional Well-being</strong><small className="text-xs text-slate-500">Build confidence &amp; resilience</small></span>
              </div>
              <div className="flex items-center gap-3 text-slate-800 sm:pl-6">
                <Users className="h-5 w-5 shrink-0 text-amber-600" />
                <span><strong className="block text-sm text-slate-950">Interactive Learning</strong><small className="text-xs font-medium text-slate-800 drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)]">Real-life activities &amp; discussion</small></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="workshops" className="px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">
                Student development
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Explore our workshops
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">
              Each experience gives students a practical framework, a safe space to
              reflect, and a next step they can take forward.
            </p>
          </div>

          <div className="mt-8 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
            {workshopPrice}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workshops.map((workshop) => {
              const Icon = workshop.icon
              return (
                <Link
                  key={workshop.slug}
                  href={`/student/workshops/${workshop.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${workshop.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-7 text-xl font-bold leading-snug text-slate-900">
                    {workshop.title}
                  </h3>
                  <p className="mt-3 min-h-14 leading-7 text-slate-600">{workshop.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-blue-600">
                    Explore workshop
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 sm:pb-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] bg-slate-950 px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-300">
              For schools &amp; parents
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Give students a stronger foundation for what comes next.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-300">
              Bring practical mindset workshops to your school, community, or family
              and help young people grow with confidence and clarity.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50"
          >
            Enquire About Workshops
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
