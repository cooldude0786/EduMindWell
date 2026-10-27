import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { notFound } from 'next/navigation'
import { getParentWorkshop, parentWorkshopApproach, parentWorkshopFormats, parentWorkshops } from '@/lib/parent-workshops'

export function generateStaticParams() { return parentWorkshops.map(({ slug }) => ({ workshop: slug })) }

export async function generateMetadata({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getParentWorkshop(workshop)
  return detail ? { title: `${detail.title} | EduMindWell` } : { title: 'Parenting Workshop | EduMindWell' }
}

export default async function ParentWorkshopDetailPage({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getParentWorkshop(workshop)
  if (!detail) notFound()

  return <div className="bg-white text-slate-900"><div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 sm:py-16">
    <nav aria-label="Breadcrumb" className="text-sm font-semibold text-slate-500"><Link href="/" className="hover:text-blue-600">Home</Link><span className="mx-2">→</span><Link href="/parent" className="hover:text-blue-600">Parenting workshops</Link><span className="mx-2">→</span><span className="text-slate-900">{detail.title}</span></nav>
    <section className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Parenting workshop</p><h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl">{detail.title}</h1><p className="mt-6 text-xl leading-8 text-slate-600">{detail.tagline}</p><p className="mt-5 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">{detail.ageRange}</p><div className="mt-8"><Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-blue-700">Enquire About This Workshop <ArrowRight className="h-4 w-4" /></Link></div></div><div className="relative min-h-72 overflow-hidden rounded-[2rem] bg-slate-100"><Image src={detail.image} alt={detail.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 42vw, 100vw" /></div></section>
    <div className="mt-20 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]"><section><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Workshop introduction</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{detail.sourceTitle}</h2><p className="mt-5 text-lg leading-8 text-slate-600">{detail.description}</p><p className="mt-6 border-l-2 border-amber-200 pl-4 text-sm leading-7 text-slate-500">The supplied source document provides this workshop description and age range. It does not provide separate learning objectives, activities, benefits, or intended-audience copy for this topic.</p></section><section><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">The EduMindWell approach</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Interactive and experiential</h2><ul className="mt-6 space-y-4">{parentWorkshopApproach.map((item) => <li key={item} className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />{item}</li>)}</ul><p className="mt-6 leading-7 text-slate-600">Our approach goes beyond theoretical learning, encouraging participants to experience, reflect, apply, and transform.</p></section></div>
    <section className="mt-20"><p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Duration and delivery options</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Choose a format that fits your audience</h2><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{parentWorkshopFormats.map((format) => <article key={format.title} className="rounded-3xl border border-slate-200 p-6"><h3 className="font-bold text-slate-950">{format.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{format.description}</p></article>)}</div><p className="mt-6 leading-7 text-slate-600">The workshops can be customized based on the age group, audience, objectives, duration, and specific requirements of the school, institution, or organization.</p></section>
    <section className="mt-20 flex flex-col gap-7 rounded-[2rem] bg-slate-950 px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between"><div><h2 className="text-3xl font-bold sm:text-4xl">Looking for a workshop designed for your audience?</h2><p className="mt-4 max-w-2xl leading-7 text-slate-300">Contact us to receive detailed workshop inclusions, learning outcomes, session plans, and commercials.</p></div><Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-blue-50">Enquire Now <ArrowRight className="h-4 w-4" /></Link></section>
    <Link href="/parent#workshops" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft className="h-4 w-4" /> Back to parenting workshops</Link>
  </div></div>
}
