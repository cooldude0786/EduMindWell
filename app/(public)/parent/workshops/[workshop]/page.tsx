import { notFound } from 'next/navigation'
import { MindsetWorkshopDetail } from '@/components/landing/MindsetWorkshopDetail'
import { getParentWorkshop, parentWorkshopApproach, parentWorkshopFormats, parentWorkshops } from '@/lib/parent-workshops'
import { mindsetWorkshopSource } from '@/lib/mindset-workshop-source'

export function generateStaticParams() {
  return parentWorkshops.map(({ slug }) => ({ workshop: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getParentWorkshop(workshop)
  return detail ? { title: `${detail.title} | EduMindWell` } : { title: 'Parenting Workshop | EduMindWell' }
}

export default async function ParentWorkshopDetailPage({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getParentWorkshop(workshop)
  if (!detail) notFound()

  return (
    <MindsetWorkshopDetail
      workshop={detail}
      audience="parent"
      approach={parentWorkshopApproach}
      formats={parentWorkshopFormats}
      backHref="/parent#workshops"
      backLabel="Parenting workshops"
      workshopLabel="Parenting workshop"
      sourceContent={mindsetWorkshopSource[`parent/${workshop}`]}
    />
  )
}
