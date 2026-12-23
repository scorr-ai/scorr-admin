'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'

function getString(formData: FormData, key: string): string {
  return ((formData.get(key) as string | null) ?? '').trim()
}

function getOptionalString(formData: FormData, key: string): string | null {
  const v = getString(formData, key)
  return v.length > 0 ? v : null
}

function getInt(formData: FormData, key: string, fallback: number): number {
  const raw = getString(formData, key)
  if (!raw) return fallback
  const parsed = Number.parseInt(raw, 10)
  return Number.isNaN(parsed) ? fallback : parsed
}

async function syncSubjectUnitCount(subjectId: string) {
  const admin = createAdminClient()
  const { count } = await admin
    .from('units')
    .select('*', { count: 'exact', head: true })
    .eq('subject_id', subjectId)
  await admin.from('subjects').update({ total_units: count ?? 0 }).eq('id', subjectId)
}

async function syncUnitLessonCount(unitId: string) {
  const admin = createAdminClient()
  const { count } = await admin
    .from('lessons')
    .select('*', { count: 'exact', head: true })
    .eq('unit_id', unitId)
  await admin.from('units').update({ total_lessons: count ?? 0 }).eq('id', unitId)
}

// ── Subjects ─────────────────────────────────────────────────────────────────

export async function upsertSubject(formData: FormData) {
  await requireAdmin()
  const admin = createAdminClient()

  const id = getOptionalString(formData, 'id')
  const title = getString(formData, 'title')
  const slug = getString(formData, 'slug')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '')
  const description = getOptionalString(formData, 'description')
  const ap_exam_date = getOptionalString(formData, 'ap_exam_date')

  if (!title || !slug) {
    return { error: 'Title and slug are required.' }
  }

  if (id) {
    const { error } = await admin
      .from('subjects')
      .update({ title, slug, description, ap_exam_date })
      .eq('id', id)
    if (error) return { error: error.message }
  } else {
    const { error } = await admin
      .from('subjects')
      .insert({ title, slug, description, ap_exam_date, total_units: 0 })
    if (error) return { error: error.message }
  }

  revalidatePath('/content')
  return { ok: true }
}

export async function deleteSubject(formData: FormData) {
  await requireAdmin()
  const id = getString(formData, 'id')
  if (!id) return { error: 'Missing subject ID.' }

  const admin = createAdminClient()
  const { error } = await admin.from('subjects').delete().eq('id', id)
  if (error) return { error: error.message }

  revalidatePath('/content')
  revalidatePath('/')
  return { ok: true }
}

// ── Units ────────────────────────────────────────────────────────────────────

export async function upsertUnit(formData: FormData) {
  await requireAdmin()
  const admin = createAdminClient()

  const id = getOptionalString(formData, 'id')
  const subject_id = getString(formData, 'subject_id')
  const title = getString(formData, 'title')
  const description = getOptionalString(formData, 'description')
  const order_num = getInt(formData, 'order_num', 1)

  if (!subject_id || !title) {
    return { error: 'Subject and unit title are required.' }
  }

  if (id) {
    const { error } = await admin
      .from('units')
      .update({ title, description, order_num })
      .eq('id', id)
    if (error) return { error: error.message }
  } else {
    const { error } = await admin
      .from('units')
      .insert({ subject_id, title, description, order_num, total_lessons: 0 })
    if (error) return { error: error.message }
    await syncSubjectUnitCount(subject_id)
  }

  revalidatePath('/content')
  return { ok: true }
}

export async function deleteUnit(formData: FormData) {
  await requireAdmin()
  const id = getString(formData, 'id')
  const subject_id = getString(formData, 'subject_id')
  if (!id) return { error: 'Missing unit ID.' }

  const admin = createAdminClient()
  const { error } = await admin.from('units').delete().eq('id', id)
  if (error) return { error: error.message }

  if (subject_id) {
    await syncSubjectUnitCount(subject_id)
  }

  revalidatePath('/content')
  revalidatePath('/')
  return { ok: true }
}

// ── Lessons ──────────────────────────────────────────────────────────────────

export async function createLesson(formData: FormData) {
  await requireAdmin()
  const admin = createAdminClient()

  const unit_id = getString(formData, 'unit_id')
  const title = getString(formData, 'title')
  const ap_topic = getOptionalString(formData, 'ap_topic')
  const sim_type = getOptionalString(formData, 'sim_type')
  const estimated_minutes = getInt(formData, 'estimated_minutes', 15)
  const xp_reward = getInt(formData, 'xp_reward', 20)
  const order_num = getInt(formData, 'order_num', 1)
  const concept_note = (formData.get('concept_note') as string | null) ?? ''

  if (!unit_id || !title) {
    return { error: 'Unit and lesson title are required.' }
  }

  const { data, error } = await admin
    .from('lessons')
    .insert({
      unit_id,
      title,
      ap_topic,
      sim_type,
      estimated_minutes,
      xp_reward,
      order_num,
      concept_note,
    })
    .select('id')
    .single()

  if (error || !data) {
    return { error: error?.message ?? 'Failed to create lesson.' }
  }

  await syncUnitLessonCount(unit_id)
  revalidatePath('/content')
  revalidatePath('/')
  redirect(`/content/lessons/${data.id}`)
}

export async function updateLesson(formData: FormData) {
  await requireAdmin()
  const admin = createAdminClient()

  const id = getString(formData, 'id')
  const unit_id = getString(formData, 'unit_id')
  const previous_unit_id = getOptionalString(formData, 'previous_unit_id')
  const title = getString(formData, 'title')
  const ap_topic = getOptionalString(formData, 'ap_topic')
  const sim_type = getOptionalString(formData, 'sim_type')
  const estimated_minutes = getInt(formData, 'estimated_minutes', 15)
  const xp_reward = getInt(formData, 'xp_reward', 20)
  const order_num = getInt(formData, 'order_num', 1)
  const concept_note = (formData.get('concept_note') as string | null) ?? ''

  if (!id || !unit_id || !title) {
    return { error: 'Lesson ID, unit, and title are required.' }
  }

  const { error } = await admin
    .from('lessons')
    .update({
      unit_id,
      title,
      ap_topic,
      sim_type,
      estimated_minutes,
      xp_reward,
      order_num,
      concept_note,
    })
    .eq('id', id)

  if (error) return { error: error.message }

  if (previous_unit_id && previous_unit_id !== unit_id) {
    await Promise.all([syncUnitLessonCount(previous_unit_id), syncUnitLessonCount(unit_id)])
  }

  revalidatePath('/content')
  revalidatePath(`/content/lessons/${id}`)
  return { ok: true }
}

export async function deleteLesson(formData: FormData) {
  await requireAdmin()
  const id = getString(formData, 'id')
  const unit_id = getOptionalString(formData, 'unit_id')
  if (!id) return { error: 'Missing lesson ID.' }

  const admin = createAdminClient()
  const { error } = await admin.from('lessons').delete().eq('id', id)
  if (error) return { error: error.message }

  if (unit_id) {
    await syncUnitLessonCount(unit_id)
  }

  revalidatePath('/content')
  revalidatePath('/')
  redirect('/content')
}

// ── Practice Problems (MCQs) ─────────────────────────────────────────────────

export async function upsertProblem(formData: FormData) {
  await requireAdmin()
  const admin = createAdminClient()

  const id = getOptionalString(formData, 'id')
  const lesson_id = getString(formData, 'lesson_id')
  const question = getString(formData, 'question')
  const optionsRaw = getString(formData, 'options_json')
  const correct_index = getInt(formData, 'correct_index', 0)
  const explanation = getOptionalString(formData, 'explanation')
  const difficulty = Math.min(3, Math.max(1, getInt(formData, 'difficulty', 1)))
  const concept = getOptionalString(formData, 'concept')

  let options: string[] = []
  try {
    const parsed = JSON.parse(optionsRaw)
    if (Array.isArray(parsed)) {
      options = parsed.map((o) => String(o).trim()).filter(Boolean)
    }
  } catch {
    return { error: 'Invalid options format.' }
  }

  if (!lesson_id || !question || options.length < 2) {
    return { error: 'Question and at least 2 options are required.' }
  }

  if (correct_index < 0 || correct_index >= options.length) {
    return { error: 'Correct option index is out of range.' }
  }

  const payload = {
    lesson_id,
    question,
    options,
    correct_index,
    explanation,
    difficulty,
    concept,
  }

  if (id) {
    const { error } = await admin.from('problems').update(payload).eq('id', id)
    if (error) return { error: error.message }
  } else {
    const { error } = await admin.from('problems').insert(payload)
    if (error) return { error: error.message }
  }

  revalidatePath(`/content/lessons/${lesson_id}`)
  revalidatePath('/content')
  return { ok: true }
}

export async function deleteProblem(formData: FormData) {
  await requireAdmin()
  const id = getString(formData, 'id')
  const lesson_id = getString(formData, 'lesson_id')
  if (!id) return { error: 'Missing problem ID.' }

  const admin = createAdminClient()
  const { error } = await admin.from('problems').delete().eq('id', id)
  if (error) return { error: error.message }

  if (lesson_id) revalidatePath(`/content/lessons/${lesson_id}`)
  revalidatePath('/content')
  return { ok: true }
}

// ── Past Exam Questions (FRQs) ───────────────────────────────────────────────

export async function upsertPastExamQuestion(formData: FormData) {
  await requireAdmin()
  const admin = createAdminClient()

  const id = getOptionalString(formData, 'id')
  const lesson_id = getString(formData, 'lesson_id')
  const year = getInt(formData, 'year', new Date().getFullYear())
  const exam_type = getString(formData, 'exam_type') || 'AP Physics 1'
  const question_ref = getString(formData, 'question_ref')
  const points = getInt(formData, 'points', 4)
  const difficultyRaw = getString(formData, 'difficulty')
  const difficulty = ['easy', 'medium', 'hard'].includes(difficultyRaw)
    ? difficultyRaw
    : 'medium'
  const question_text = getString(formData, 'question_text')
  const diagram_url = getOptionalString(formData, 'diagram_url')
  const rubricRaw = getString(formData, 'rubric_json')

  let rubric: Array<{ criterion: string; points: number }> = []
  try {
    const parsed = JSON.parse(rubricRaw || '[]')
    if (Array.isArray(parsed)) {
      rubric = parsed
        .map((r) => ({
          criterion: String(r?.criterion ?? '').trim(),
          points: Number(r?.points ?? 1) || 1,
        }))
        .filter((r) => r.criterion.length > 0)
    }
  } catch {
    return { error: 'Invalid rubric format.' }
  }

  if (!lesson_id || !question_ref || !question_text) {
    return { error: 'Question reference and question text are required.' }
  }

  const payload = {
    lesson_id,
    year,
    exam_type,
    question_ref,
    points,
    difficulty,
    question_text,
    diagram_url,
    rubric,
  }

  if (id) {
    const { error } = await admin.from('past_exam_questions').update(payload).eq('id', id)
    if (error) return { error: error.message }
  } else {
    const { error } = await admin.from('past_exam_questions').insert(payload)
    if (error) return { error: error.message }
  }

  revalidatePath(`/content/lessons/${lesson_id}`)
  revalidatePath('/content')
  return { ok: true }
}

export async function deletePastExamQuestion(formData: FormData) {
  await requireAdmin()
  const id = getString(formData, 'id')
  const lesson_id = getString(formData, 'lesson_id')
  if (!id) return { error: 'Missing FRQ ID.' }

  const admin = createAdminClient()
  const { error } = await admin.from('past_exam_questions').delete().eq('id', id)
  if (error) return { error: error.message }

  if (lesson_id) revalidatePath(`/content/lessons/${lesson_id}`)
  revalidatePath('/content')
  return { ok: true }
}
