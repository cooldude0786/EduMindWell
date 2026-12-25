import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, HeartHandshake, UsersRound } from 'lucide-react'
import { professionalWorkshopFormats, type ProfessionalWorkshop } from '@/lib/professional-workshops'

type ProfessionalWorkshopDetailProps = { workshop: ProfessionalWorkshop }

export function ProfessionalWorkshopDetail({ workshop }: ProfessionalWorkshopDetailProps) {
  return (
    <div className="bg-white text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-500">
          <Link href="/" className="hover:text-emerald-700">Home</Link>
          <span className="mx-2" aria-hidden="true">→</span>
          <Link href="/professional#professional-workshops" className="hover:text-emerald-700">Professional Workshops</Link>
          <span className="mx-2" aria-hidden="true">→</span>
          <span className="text-slate-900">{workshop.title}</span>
        </nav>

        <section aria-labelledby="workshop-detail-title" className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">Professional development workshop</p>
            <h1 id="workshop-detail-title" className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl">{workshop.title}</h1>
            <p className="mt-6 text-2xl font-semibold leading-9 text-slate-700">{workshop.tagline}</p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">{workshop.supportingTagline}</p>
            <Link href="/contact" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2">
              Enquire About This Workshop <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-[2rem] bg-slate-100 sm:min-h-[420px]">
            <Image src={workshop.image} alt={workshop.imageAlt} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </div>
        </section>

        <section aria-labelledby="workshop-overview-title" className="mt-20 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">Workshop overview</p>
            <h2 id="workshop-overview-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Emotional intelligence at work</h2>
            <div className="mt-5 space-y-5 text-lg leading-8 text-slate-600">{workshop.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
          <div className="rounded-[1.75rem] bg-emerald-50 p-7 sm:p-8">
            <HeartHandshake className="h-7 w-7 text-emerald-700" aria-hidden="true" />
            <p className="mt-5 text-lg font-semibold leading-8 text-emerald-950">EduMindWell&apos;s workshop is based on Daniel Goleman&apos;s five core components of emotional intelligence.</p>
          </div>
        </section>

        <section aria-labelledby="workshop-learning-title" className="mt-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">What will you learn?</p>
          <h2 id="workshop-learning-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950">The five components of emotional intelligence</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workshop.learningComponents.map((component) => <article key={component.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6"><CheckCircle2 className="h-6 w-6 text-emerald-700" aria-hidden="true" /><h3 className="mt-5 font-bold leading-7 text-slate-950">{component.title}</h3>{component.points.length > 0 && <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">{component.points.map((point) => <li key={point}>{point}</li>)}</ul>}<p className="mt-4 border-t border-slate-200 pt-4 text-sm font-semibold leading-6 text-slate-700">Practical outcome: {component.outcome}</p></article>)}
          </div>
        </section>

        <section aria-labelledby="workshop-activities-title" className="mt-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">Interactive activities and practical learning</p>
          <h2 id="workshop-activities-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Learn through realistic workplace situations</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workshop.activities.map((activity) => <article key={activity.title} className="rounded-3xl border border-slate-200 p-6"><h3 className="font-bold leading-7 text-slate-950">{activity.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{activity.description}</p></article>)}
          </div>
        </section>

        <section aria-labelledby="workshop-benefits-title" className="mt-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">Benefits for professionals</p>
          <h2 id="workshop-benefits-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Apply emotional intelligence in everyday professional life</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">{workshop.benefits.map((benefit) => <li key={benefit} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-5 text-slate-700"><HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" /><span>{benefit}</span></li>)}</ul>
        </section>

        <section aria-labelledby="workshop-audience-title" className="mt-20 rounded-[2rem] bg-slate-950 px-7 py-10 text-white sm:px-12 sm:py-14">
          <UsersRound className="h-8 w-8 text-emerald-300" aria-hidden="true" />
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-emerald-300">Who should attend?</p>
          <h2 id="workshop-audience-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Professionals across industries and experience levels</h2>
          <div className="mt-5 max-w-4xl space-y-4 text-lg leading-8 text-slate-300">{workshop.audience.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>

        <section aria-labelledby="workshop-experience-title" className="mt-20 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">The EduMindWell experience</p>
            <h2 id="workshop-experience-title" className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Practical, interactive and applicable</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">{workshop.approachIntro}</p>
            {workshop.approachClosing && <p className="mt-5 text-lg leading-8 text-slate-600">{workshop.approachClosing}</p>}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">{workshop.approach.map((item) => <li key={item} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-5 font-semibold text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />{item}</li>)}</ul>
          <div className="mt-12 lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">Duration and delivery options</p>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">Choose a format that fits your organisation</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{professionalWorkshopFormats.map((format) => <article key={format.title} className="rounded-3xl border border-slate-200 p-6"><h4 className="font-bold text-slate-950">{format.title}</h4><p className="mt-3 text-sm leading-7 text-slate-600">{format.description}</p></article>)}</div>
            <p className="mt-6 leading-7 text-slate-600">The workshops can be customized based on the age group, audience, objectives, duration, and specific requirements of the school, institution, or organization.</p>
          </div>
        </section>

        <section aria-labelledby="workshop-closing-title" className="mt-20 flex flex-col gap-7 rounded-[2rem] bg-[#0b3b32] px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-200">Closing statement</p><h2 id="workshop-closing-title" className="mt-4 text-3xl font-bold sm:text-4xl">{workshop.closingStatement}</h2><p className="mt-4 max-w-2xl leading-7 text-emerald-50/85">{workshop.closingSupport}</p></div>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-emerald-950 transition hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b3b32]">Enquire Now <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </section>

        <Link href="/professional#professional-workshops" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Back to professional workshops</Link>
      </div>
    </div>
  )
}
