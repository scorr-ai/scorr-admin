'use server'

import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'

export async function updateSupportTicket(formData: FormData) {
  await requireAdmin()

  const id = formData.get('id') as string
  const status = formData.get('status') as string
  const adminNotes = (formData.get('admin_notes') as string | null)?.trim() ?? ''

  if (!id || !['open', 'in_progress', 'resolved'].includes(status)) {
    return
  }

  const admin = createAdminClient()
  await admin
    .from('support_requests')
    .update({
      status,
      admin_notes: adminNotes || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)

  revalidatePath('/support')
  revalidatePath('/')
}
