import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin-nav'
import { LessonEditor, type UnitOption } from '@/components/content/lesson-editor'
import { ProblemsManager, type ProblemRecord } from '@/components/content/problems-manager'
import { PastExamsManager, type PastExamRecord } from '@/components/content/past-exams-manager'

export const dynamic = 'force-dynamic'

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const user = await requireAdmin()
  const { id } = await params
  const admin = createAdminClient()

  const [{ data: lesson }, { data: rawUnits }, { data: problems }, { data: frqs }] =
    await Promise.all([
      admin
        .from('lessons')
        .select('id, unit_id, title, ap_topic, concept_note, sim_type, estimated_minutes, xp_reward, order_num')
        .eq('id', id)
        .single(),
      admin
        .from('units')
        .select('id, title, order_num, subjects ( title )')
        .order('order_num'),
      admin
        .from('problems')
        .select('id, lesson_id, question, options, correct_index, explanation, difficulty, concept')
        .eq('lesson_id', id)
        .order('created_at', { ascending: true }),
      admin
        .from('past_exam_questions')
        .select('id, lesson_id, year, exam_type, question_ref, points, difficulty, question_text, diagram_url, rubric')
        .eq('lesson_id', id)
        .order('year', { ascending: false }),
    ])

  if (!lesson) {
    notFound()
  }

  const units: UnitOption[] = (rawUnits ?? []).map((u) => {
    const subj = Array.isArray(u.subjects) ? u.subjects[0] : u.subjects
    return {
      id: u.id,
      title: u.title,
      order_num: u.order_num,
      subject_title: subj?.title ?? 'Subject',
      next_lesson_order: 1,
    }
  })

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav email={user.email ?? ''} active="content" />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/content"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Curriculum Content
          </Link>
          <span className="font-mono text-xs text-slate-400">Lesson ID: {lesson.id}</span>
        </div>

        <LessonEditor units={units} lesson={lesson} />

        <ProblemsManager
          lessonId={lesson.id}
          problems={(problems ?? []) as ProblemRecord[]}
        />

        <PastExamsManager
          lessonId={lesson.id}
          frqs={(frqs ?? []) as PastExamRecord[]}
        />
      </main>
    </div>
  )
}
