import { notFound } from 'next/navigation'
import { ProfessionalWorkshopDetail } from '@/components/landing/ProfessionalWorkshopDetail'
import { getProfessionalWorkshop, professionalWorkshops } from '@/lib/professional-workshops'

export function generateStaticParams() {
  return Object.keys(professionalWorkshops).map((workshop) => ({ workshop }))
}

export async function generateMetadata({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getProfessionalWorkshop(workshop)

  return detail
    ? { title: `${detail.title} | EduMindWell` }
    : { title: 'Professional Workshop | EduMindWell' }
}

export default async function ProfessionalWorkshopPage({
  params,
}: {
  params: Promise<{ workshop: string }>
}) {
  const { workshop } = await params
  const detail = getProfessionalWorkshop(workshop)

  if (!detail) notFound()

  return <ProfessionalWorkshopDetail workshop={detail} />
}
