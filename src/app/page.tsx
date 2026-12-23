import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin-nav'

export const dynamic = 'force-dynamic'

export default async function AdminOverviewPage() {
  const user = await requireAdmin()
  const admin = createAdminClient()

  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)

  const [
    { data: loginRows },
    { count: totalLogins },
    { count: loginsToday },
    { count: openSupportCount },
    { count: lessonCount },
    { data: usersPage },
  ] = await Promise.all([
    admin
      .from('login_events')
      .select('id, user_id, email, provider, created_at')
      .order('created_at', { ascending: false })
      .limit(50),
    admin.from('login_events').select('*', { count: 'exact', head: true }),
    admin
      .from('login_events')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', startOfDay.toISOString()),
    admin
      .from('support_requests')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'open'),
    admin.from('lessons').select('*', { count: 'exact', head: true }),
    admin.auth.admin.listUsers({ page: 1, perPage: 1 }),
  ])

  const totalUsers =
    (usersPage && 'total' in usersPage ? usersPage.total : undefined) ??
    usersPage?.users?.length ??
    0

  const stats = [
    { label: 'Total Users', value: totalUsers },
    { label: 'Logins Today', value: loginsToday ?? 0 },
    { label: 'Total Logins', value: totalLogins ?? 0 },
    { label: 'Open Support Tickets', value: openSupportCount ?? 0 },
    { label: 'Published Lessons', value: lessonCount ?? 0 },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminNav email={user.email ?? ''} active="overview" />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Login Activity</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track user sign-ins across Scorr Web in real time.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
              <p className="text-xs font-medium text-slate-500">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-800">Recent Sign-Ins (Last 50)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">User Email</th>
                  <th className="px-5 py-3">Provider</th>
                  <th className="px-5 py-3">User ID</th>
                  <th className="px-5 py-3">Signed In</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loginRows && loginRows.length > 0 ? (
                  loginRows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3 font-medium text-slate-900">{row.email}</td>
                      <td className="px-5 py-3">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          {row.provider}
                        </span>
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-400">
                        {row.user_id.slice(0, 8)}…
                      </td>
                      <td className="px-5 py-3 text-slate-500">
                        {new Date(row.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-slate-400">
                      No login events recorded yet. Make sure migration 004_login_and_support.sql has been run.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
