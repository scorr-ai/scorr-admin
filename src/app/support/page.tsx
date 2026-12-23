import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin-nav'
import { updateSupportTicket } from './actions'

export const dynamic = 'force-dynamic'

const STATUS_BADGE: Record<string, string> = {
  open: 'bg-amber-50 text-amber-700 ring-amber-200',
  in_progress: 'bg-blue-50 text-blue-700 ring-blue-200',
  resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}

export default async function SupportInboxPage() {
  const user = await requireAdmin()
  const admin = createAdminClient()

  const { data: tickets } = await admin
    .from('support_requests')
    .select('id, email, subject, message, status, admin_notes, created_at')
    .order('created_at', { ascending: false })
    .limit(100)

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav email={user.email ?? ''} active="support" />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Support Requests</h1>
          <p className="mt-1 text-sm text-slate-500">
            Student questions, bug reports, and feedback submitted via Scorr Web.
          </p>
        </div>

        <div className="space-y-4">
          {tickets && tickets.length > 0 ? (
            tickets.map((t) => (
              <div
                key={t.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="font-semibold text-slate-900">{t.subject}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      From <span className="font-medium text-slate-700">{t.email}</span> ·{' '}
                      {new Date(t.created_at).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                      STATUS_BADGE[t.status] ?? 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {t.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="mt-3 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                  {t.message}
                </p>

                <form
                  action={updateSupportTicket}
                  className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <input type="hidden" name="id" value={t.id} />
                  <select
                    name="status"
                    defaultValue={t.status}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700"
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <input
                    type="text"
                    name="admin_notes"
                    defaultValue={t.admin_notes ?? ''}
                    placeholder="Internal notes..."
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0D9488] px-4 py-1.5 text-sm font-semibold text-white hover:bg-teal-700"
                  >
                    Save
                  </button>
                </form>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">
              No support requests yet.
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
