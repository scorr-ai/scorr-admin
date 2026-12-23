import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin-nav'

export const dynamic = 'force-dynamic'

export default async function ContentBrowserPage() {
  const user = await requireAdmin()
  const admin = createAdminClient()

  const { data: subjects } = await admin
    .from('subjects')
    .select(`
      id, slug, title, total_units,
      units (
        id, order_num, title, total_lessons,
        lessons (
          id, order_num, title, ap_topic, xp_reward,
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
              Live database view. Edit files in <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">content/</code> and run{' '}
              <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">npm run sync</code> to update Supabase.
            </p>
          </div>
        </div>

        {subjects && subjects.length > 0 ? (
          subjects.map((subj) => (
            <div key={subj.id} className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{subj.title}</h2>
                    <p className="text-xs text-slate-400">slug: {subj.slug}</p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                    {subj.units?.length ?? 0} units
                  </span>
                </div>

                <div className="mt-4 space-y-4">
                  {(subj.units ?? [])
                    .sort((a, b) => a.order_num - b.order_num)
                    .map((unit) => (
                      <div key={unit.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                        <h3 className="font-semibold text-slate-800">{unit.title}</h3>
                        <div className="mt-3 overflow-x-auto">
                          <table className="w-full text-left text-sm">
                            <thead className="text-xs uppercase text-slate-400">
                              <tr>
                                <th className="py-1.5 pr-4">#</th>
                                <th className="py-1.5 pr-4">Lesson</th>
                                <th className="py-1.5 pr-4">AP Topic</th>
                                <th className="py-1.5 pr-4">Problems</th>
                                <th className="py-1.5 pr-4">Past FRQs</th>
                                <th className="py-1.5">XP</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/70">
                              {(unit.lessons ?? [])
                                .sort((a, b) => a.order_num - b.order_num)
                                .map((lesson) => {
                                  const problemCount = lesson.problems?.[0]?.count ?? 0
                                  const frqCount = lesson.past_exam_questions?.[0]?.count ?? 0
                                  return (
                                    <tr key={lesson.id}>
                                      <td className="py-2 pr-4 text-slate-400">{lesson.order_num}</td>
                                      <td className="py-2 pr-4 font-medium text-slate-800">{lesson.title}</td>
                                      <td className="py-2 pr-4 text-slate-500">{lesson.ap_topic ?? '—'}</td>
                                      <td className="py-2 pr-4 text-slate-600">{problemCount}</td>
                                      <td className="py-2 pr-4 text-slate-600">{frqCount}</td>
                                      <td className="py-2 text-slate-500">{lesson.xp_reward}</td>
                                    </tr>
                                  )
                                })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">
            No subjects found in Supabase.
          </div>
        )}
      </main>
    </div>
  )
}
