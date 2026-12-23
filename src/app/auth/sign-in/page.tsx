import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

async function signInWithGoogle() {
  'use server'
  const origin = (await headers()).get('origin')
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  })

  if (error || !data.url) {
    redirect('/auth/sign-in?error=Could+not+start+Google+sign-in')
  }

  redirect(data.url)
}

export default async function AdminSignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D9488] text-sm font-bold text-white">
            S
          </span>
          <h1 className="text-xl font-bold text-slate-900">Scorr Admin</h1>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Sign in with an authorized admin account to view login activity, support requests, and curriculum content.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </div>
        )}

        <form action={signInWithGoogle} className="mt-6">
          <button
            type="submit"
            className="w-full rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
          >
            Continue with Google
          </button>
        </form>
      </div>
    </main>
  )
}
