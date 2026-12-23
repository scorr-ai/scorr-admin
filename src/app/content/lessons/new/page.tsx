import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin-nav'
import { LessonEditor, type UnitOption } from '@/components/content/lesson-editor'

export const dynamic = 'force-dynamic'

export default async function NewLessonPage({
  searchParams,
}: {
  searchParams: Promise<{ unitId?: string }>
}) {
  const user = await requireAdmin()
  const { unitId } = await searchParams
  const admin = createAdminClient()

  const { data: rawUnits } = await admin
    .from('units')
    .select(`
      id, title, order_num,
      subjects ( title ),
      lessons ( order_num )
    `)
    .order('order_num')

  const units: UnitOption[] = (rawUnits ?? []).map((u) => {
    const subj = Array.isArray(u.subjects) ? u.subjects[0] : u.subjects
    const lessonOrders = (u.lessons ?? []).map((l: { order_num: number }) => l.order_num)
    const maxOrder = lessonOrders.length > 0 ? Math.max(...lessonOrders) : 0
    return {
      id: u.id,
      title: u.title,
      order_num: u.order_num,
      subject_title: subj?.title ?? 'Subject',
      next_lesson_order: maxOrder + 1,
    }
  })

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav email={user.email ?? ''} active="content" />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <Link
          href="/content"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Curriculum Content
        </Link>

        {units.length > 0 ? (
          <LessonEditor units={units} defaultUnitId={unitId} />
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Create a Subject and Unit on the Content page before adding a lesson.
          </div>
        )}
      </main>
    </div>
  )
}
