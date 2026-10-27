import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { parentWorkshops } from '@/lib/parent-workshops'

export const metadata = {
  title: 'Parenting Workshops | EduMindWell',
  description: 'Parenting workshops for understanding, communication, emotional well-being, and healthy development.',
}

export default function ParentPage() {
  const featured = parentWorkshops[0]

  return (
    <div className="overflow-hidden bg-[#fbfaf8] text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white sm:min-h-[680px]">
        <Image src="/parent-hero.png" alt="A parent listening and talking with her child at home" fill priority className="-z-20 object-cover object-[68%_center] sm:object-center" sizes="100vw" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />
        <div className="mx-auto flex max-w-7xl items-end px-6 py-12 sm:min-h-[680px] sm:px-10 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-200">EduMindWell · Parenting workshops</p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight sm:mt-5 sm:text-6xl">Nurturing Young Minds, Building Strong Foundations</h1>
            <div className="mt-5 max-w-2xl space-y-3 text-sm leading-6 text-slate-200 sm:mt-7 sm:space-y-4 sm:text-lg sm:leading-8">
              <p>Parenting is a continuous journey of learning, understanding, and adapting to a child&apos;s evolving needs. Every stage of childhood brings new opportunities and challenges, from shaping early beliefs to navigating the complexities of adolescence.</p>
              <p className="sm:hidden">Our parenting workshops help families understand age-specific needs, strengthen communication, and support emotional well-being, confidence, and healthy development.</p>
              <p className="hidden sm:block">EduMindWell&apos;s parenting workshops help parents understand age-specific developmental needs, strengthen parent-child communication, and create a supportive environment that encourages emotional well-being, confidence, and healthy development.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 sm:py-28"><div className="mx-auto max-w-7xl"><div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_70px_rgba(15,23,42,0.08)] lg:grid-cols-[1.15fr_0.85fr]"><div className="relative min-h-[360px] lg:min-h-[520px]"><Image src={featured.image} alt={featured.imageAlt} fill className="object-cover" sizes="(min-width: 1024px) 57vw, 100vw" /></div><div className="flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-14"><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Featured workshop</p><h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">{featured.title}</h2><p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{featured.ageRange}</p><p className="mt-5 text-lg leading-8 text-slate-600">{featured.description}</p><Link href={`/parent/workshops/${featured.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">View Workshop <ArrowRight className="h-4 w-4" /></Link></div></div></div></section>

      <section id="workshops" className="px-6 pb-20 sm:px-10 sm:pb-28"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">The catalogue</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Explore Our Parenting Workshops</h2></div><div className="mt-10 grid gap-6 md:grid-cols-2">{parentWorkshops.map((workshop) => <article key={workshop.slug} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="relative aspect-[16/10]"><Image src={workshop.image} alt={workshop.imageAlt} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" /></div><div className="p-7 sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{workshop.ageRange}</p><h3 className="mt-3 text-2xl font-bold leading-tight text-slate-950">{workshop.title}</h3><p className="mt-4 leading-7 text-slate-600">{workshop.description}</p><Link href={`/parent/workshops/${workshop.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">View Workshop <ArrowRight className="h-4 w-4" /></Link></div></article>)}</div></div></section>

      <section className="px-6 pb-20 sm:px-10 sm:pb-28"><div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] bg-slate-950 px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-300">A supportive next step</p><h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s Support Your Parenting Journey</h2><p className="mt-4 leading-7 text-slate-300">Learn more about the parenting workshops and find an approach that fits your audience, age group, objectives, and available time.</p></div><Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50">Enquire About a Workshop <ArrowRight className="h-4 w-4" /></Link></div></section>
    </div>
  )
}
