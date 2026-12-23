import Link from 'next/link'
import { Plus, ChevronRight } from 'lucide-react'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin-nav'
import {
  SubjectFormButton,
  DeleteSubjectButton,
  UnitFormButton,
  DeleteUnitButton,
} from '@/components/content/subject-unit-controls'

export const dynamic = 'force-dynamic'

export default async function ContentBrowserPage() {
  const user = await requireAdmin()
  const admin = createAdminClient()

  const { data: subjects } = await admin
    .from('subjects')
    .select(`
      id, slug, title, description, ap_exam_date, total_units,
      units (
        id, subject_id, order_num, title, description, total_lessons,
        lessons (
          id, order_num, title, ap_topic, sim_type, xp_reward,
          problems (count),
          past_exam_questions (count)
        )
      )
    `)
    .order('title')

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav email={user.email ?? ''} active="content" />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Curriculum Content</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage subjects, units, lessons, practice questions, and past exam FRQs directly in Supabase.
            </p>
          </div>
          <SubjectFormButton variant="add" />
        </div>

        {subjects && subjects.length > 0 ? (
          subjects.map((subj) => {
            const sortedUnits = [...(subj.units ?? [])].sort(
              (a, b) => a.order_num - b.order_num
            )
            const nextUnitOrder =
              sortedUnits.length > 0
                ? sortedUnits[sortedUnits.length - 1].order_num + 1
                : 1

            return (
              <div key={subj.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-lg font-bold text-slate-900">{subj.title}</h2>
                      <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-[#0D9488]">
                        {sortedUnits.length} {sortedUnits.length === 1 ? 'unit' : 'units'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      slug: <span className="font-mono">{subj.slug}</span>
                      {subj.ap_exam_date ? ` · Exam: ${subj.ap_exam_date}` : ''}
                    </p>
                    {subj.description && (
                      <p className="mt-1 text-sm text-slate-600">{subj.description}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <UnitFormButton
                      subjectId={subj.id}
                      suggestedOrder={nextUnitOrder}
                      variant="add"
                    />
                    <SubjectFormButton subject={subj} variant="edit" />
                    <DeleteSubjectButton subject={subj} />
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {sortedUnits.length > 0 ? (
                    sortedUnits.map((unit) => {
                      const sortedLessons = [...(unit.lessons ?? [])].sort(
                        (a, b) => a.order_num - b.order_num
                      )

                      return (
                        <div
                          key={unit.id}
                          className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-slate-800">
                                <span className="mr-1.5 text-slate-400">#{unit.order_num}</span>
                                {unit.title}
                              </h3>
                              {unit.description && (
                                <p className="mt-0.5 text-xs text-slate-500">{unit.description}</p>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              <Link
                                href={`/content/lessons/new?unitId=${unit.id}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#0D9488] px-2.5 py-1 text-xs font-semibold text-white hover:bg-teal-700"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Add Lesson
                              </Link>
                              <UnitFormButton
                                subjectId={subj.id}
                                unit={unit}
                                variant="edit"
                              />
                              <DeleteUnitButton unit={unit} />
                            </div>
                          </div>

                          <div className="mt-3 overflow-x-auto">
                            <table className="w-full text-left text-sm">
                              <thead className="text-xs uppercase text-slate-400">
                                <tr>
                                  <th className="py-1.5 pr-4">#</th>
                                  <th className="py-1.5 pr-4">Lesson</th>
                                  <th className="py-1.5 pr-4">AP Topic</th>
                                  <th className="py-1.5 pr-4">Sim</th>
                                  <th className="py-1.5 pr-4">Practice</th>
                                  <th className="py-1.5 pr-4">FRQs</th>
                                  <th className="py-1.5 pr-4">XP</th>
                                  <th className="py-1.5 text-right">Edit</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200/70">
                                {sortedLessons.length > 0 ? (
                                  sortedLessons.map((lesson) => {
                                    const problemCount = lesson.problems?.[0]?.count ?? 0
                                    const frqCount = lesson.past_exam_questions?.[0]?.count ?? 0
                                    return (
                                      <tr
                                        key={lesson.id}
                                        className="group transition-colors hover:bg-white"
                                      >
                                        <td className="py-2 pr-4 text-slate-400">
                                          {lesson.order_num}
                                        </td>
                                        <td className="py-2 pr-4 font-medium text-slate-800">
                                          <Link
                                            href={`/content/lessons/${lesson.id}`}
                                            className="hover:text-[#0D9488] hover:underline"
                                          >
                                            {lesson.title}
                                          </Link>
                                        </td>
                                        <td className="py-2 pr-4 text-slate-500">
                                          {lesson.ap_topic ?? '—'}
                                        </td>
                                        <td className="py-2 pr-4 text-xs text-slate-500">
                                          {lesson.sim_type ?? '—'}
                                        </td>
                                        <td className="py-2 pr-4 text-slate-600">{problemCount}</td>
                                        <td className="py-2 pr-4 text-slate-600">{frqCount}</td>
                                        <td className="py-2 pr-4 text-slate-500">
                                          {lesson.xp_reward}
                                        </td>
                                        <td className="py-2 text-right">
                                          <Link
                                            href={`/content/lessons/${lesson.id}`}
                                            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0D9488] hover:underline"
                                          >
                                            Manage
                                            <ChevronRight className="h-3.5 w-3.5" />
                                          </Link>
                                        </td>
                                      </tr>
                                    )
                                  })
                                ) : (
                                  <tr>
                                    <td
                                      colSpan={8}
                                      className="py-4 text-center text-xs text-slate-400"
                                    >
                                      No lessons in this unit yet. Click &ldquo;Add Lesson&rdquo; to create one.
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-400">
                      No units yet. Click &ldquo;Add Unit&rdquo; above to create the first unit.
                    </div>
                  )}
                </div>
              </div>
            )
          })
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">
            No subjects found in Supabase. Click &ldquo;Add Subject&rdquo; to create your first subject.
          </div>
        )}
      </main>
    </div>
  )
}
