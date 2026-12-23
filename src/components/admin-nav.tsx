import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

async function signOut() {
  'use server'
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/auth/sign-in')
}

export function AdminNav({
  email,
  active,
}: {
  email: string
  active: 'overview' | 'support' | 'content'
}) {
  const linkClass = (tab: string) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
      active === tab
        ? 'bg-teal-50 text-[#0D9488]'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D9488] text-xs font-bold text-white">
              S
            </span>
            <span className="font-bold text-slate-900">Scorr Admin</span>
          </Link>
          <nav className="flex items-center gap-1">
            <Link href="/" className={linkClass('overview')}>
              Login Activity
            </Link>
            <Link href="/support" className={linkClass('support')}>
              Support
            </Link>
            <Link href="/content" className={linkClass('content')}>
              Content
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-slate-500 sm:inline">{email}</span>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  )
}
