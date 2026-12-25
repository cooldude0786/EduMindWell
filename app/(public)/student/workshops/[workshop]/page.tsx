import { notFound } from 'next/navigation'
import { MindsetWorkshopDetail } from '@/components/landing/MindsetWorkshopDetail'
import { getStudentWorkshop, studentWorkshopApproach, studentWorkshopFormats, studentWorkshops } from '@/lib/student-workshops'
import { mindsetWorkshopSource } from '@/lib/mindset-workshop-source'

export function generateStaticParams() {
  return studentWorkshops.map(({ slug }) => ({ workshop: slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getStudentWorkshop(workshop)
  return detail ? { title: `${detail.title} | EduMindWell` } : { title: 'Student Workshop | EduMindWell' }
}

export default async function StudentWorkshopDetailPage({ params }: { params: Promise<{ workshop: string }> }) {
  const { workshop } = await params
  const detail = getStudentWorkshop(workshop)
  if (!detail) notFound()

  return (
    <MindsetWorkshopDetail
      workshop={detail}
      audience="student"
      approach={studentWorkshopApproach}
      formats={studentWorkshopFormats}
      backHref="/student#workshops"
      backLabel="Mindset Workshops · Students"
      workshopLabel="Student development workshop"
      sourceContent={mindsetWorkshopSource[`student/${workshop}`]}
    />
  )
}
