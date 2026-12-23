import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false
  const allowed = (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)

  return allowed.includes(email.toLowerCase())
}

export async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/sign-in')
  }

  if (!isAdminEmail(user.email)) {
    redirect('/auth/sign-in?error=Unauthorized+admin+account')
  }

  return user
}
