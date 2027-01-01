import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.')
  process.exit(1)
}

const forceReplace = process.argv.includes('--force')
const supabase = createClient(supabaseUrl, serviceRoleKey)
const CONTENT_ROOT = path.resolve(process.cwd(), 'content')

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

function listDirs(dirPath) {
  if (!fs.existsSync(dirPath)) return []
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

async function assertSafeForceIfRequested() {
  if (!forceReplace) return
  for (const tbl of ['progress', 'cram_problem_uses', 'past_exam_attempts', 'unit_test_attempts']) {
    const { count, error } = await supabase
      .from(tbl)
      .select('*', { count: 'exact', head: true })
    if (!error && (count ?? 0) > 0) {
      throw new Error(
        `--force is forbidden on databases with student data (${tbl} has ${count} rows). Use non-destructive sync.`
      )
    }
  }
}

async function syncProblems(lessonId, problems) {
  if (!Array.isArray(problems)) return
  for (const p of problems) {
    if (!Array.isArray(p.options) || p.options.length !== 4) {
      throw new Error(`Problem "${String(p.question).slice(0, 50)}" must have exactly 4 options.`)
    }
    if (typeof p.correct_index !== 'number' || p.correct_index < 0 || p.correct_index > 3) {
      throw new Error(`Problem "${String(p.question).slice(0, 50)}" must have correct_index 0-3.`)
    }
    if (!p.explanation || !p.concept) {
      throw new Error(`Problem "${String(p.question).slice(0, 50)}" must specify explanation and concept.`)
    }
  }

  if (forceReplace) {
    await supabase.from('problems').delete().eq('lesson_id', lessonId)
    if (problems.length === 0) return
    const { error } = await supabase.from('problems').insert(
      problems.map((p) => ({
        lesson_id: lessonId,
        question: p.question,
        options: p.options,
        correct_index: p.correct_index,
        explanation: p.explanation ?? null,
        difficulty: p.difficulty ?? 1,
        concept: p.concept ?? null,
        hints: p.hints ?? [],
        mistake_type: p.mistake_type ?? null,
      }))
    )
    if (error) throw error
    return
  }

  // Non-destructive: insert new problems and backfill hints/mistake_type on matching questions
  const { data: existing, error: fetchErr } = await supabase
    .from('problems')
    .select('id, question, hints, mistake_type')
    .eq('lesson_id', lessonId)
  if (fetchErr) throw fetchErr

  const existingMap = new Map((existing ?? []).map((r) => [r.question.trim(), r]))
  const toInsert = problems.filter((p) => !existingMap.has(String(p.question).trim()))

  for (const p of problems) {
    const match = existingMap.get(String(p.question).trim())
    if (match && (Array.isArray(p.hints) || p.mistake_type)) {
      await supabase
        .from('problems')
        .update({
          hints: p.hints ?? match.hints ?? [],
          mistake_type: p.mistake_type ?? match.mistake_type ?? null,
        })
        .eq('id', match.id)
    }
  }

  if (toInsert.length > 0) {
    const { error } = await supabase.from('problems').insert(
      toInsert.map((p) => ({
        lesson_id: lessonId,
        question: p.question,
        options: p.options,
        correct_index: p.correct_index,
        explanation: p.explanation ?? null,
        difficulty: p.difficulty ?? 1,
        concept: p.concept ?? null,
        hints: p.hints ?? [],
        mistake_type: p.mistake_type ?? null,
      }))
    )
    if (error) throw error
  }
}

async function syncPastExams(lessonId, pastExams) {
  if (!Array.isArray(pastExams)) return
  for (const q of pastExams) {
    if (!q.exam_type || typeof q.exam_type !== 'string') {
      throw new Error(`FRQ "${q.question_ref}" must explicitly specify exam_type (e.g. "Scorr Practice FRQ").`)
    }
  }

  if (forceReplace) {
    await supabase.from('past_exam_questions').delete().eq('lesson_id', lessonId)
    if (pastExams.length === 0) return
    const { error } = await supabase.from('past_exam_questions').insert(
      pastExams.map((q) => ({
        lesson_id: lessonId,
        year: q.year,
        exam_type: q.exam_type,
        question_ref: q.question_ref,
        points: q.points ?? 4,
        difficulty: q.difficulty ?? 'medium',
        question_text: q.question_text,
        diagram_url: q.diagram_url ?? null,
        rubric: q.rubric ?? [],
      }))
    )
    if (error) throw error
    return
  }

  // Non-destructive: only insert FRQs whose (year, question_ref) is not already in Supabase
  const { data: existing, error: fetchErr } = await supabase
    .from('past_exam_questions')
    .select('year, question_ref')
    .eq('lesson_id', lessonId)
  if (fetchErr) throw fetchErr

  const existingKeys = new Set(
    (existing ?? []).map((r) => `${r.year}::${r.question_ref.trim()}`)
  )
  const toInsert = pastExams.filter(
    (q) => !existingKeys.has(`${q.year}::${String(q.question_ref).trim()}`)
  )

  if (toInsert.length > 0) {
    const { error } = await supabase.from('past_exam_questions').insert(
      toInsert.map((q) => ({
        lesson_id: lessonId,
        year: q.year,
        exam_type: q.exam_type,
        question_ref: q.question_ref,
        points: q.points ?? 4,
        difficulty: q.difficulty ?? 'medium',
        question_text: q.question_text,
        diagram_url: q.diagram_url ?? null,
        rubric: q.rubric ?? [],
      }))
    )
    if (error) throw error
  }
}

async function syncLesson(unitId, lessonDir) {
  const meta = readJsonIfExists(path.join(lessonDir, 'lesson.json'))
  if (!meta) return

  const mdPath = path.join(lessonDir, 'lesson.md')
  const conceptNote = fs.existsSync(mdPath) ? fs.readFileSync(mdPath, 'utf8') : ''

  if (typeof meta.estimated_minutes !== 'number' || typeof meta.xp_reward !== 'number') {
    throw new Error(
      `Lesson "${meta.title}" (${lessonDir}) must explicitly specify numeric estimated_minutes and xp_reward.`
    )
  }

  const { data: lesson, error: lessonErr } = await supabase
    .from('lessons')
    .upsert(
      {
        unit_id: unitId,
        order_num: meta.order_num,
        title: meta.title,
        ap_topic: meta.ap_topic ?? null,
        sim_type: meta.sim_type ?? null,
        estimated_minutes: meta.estimated_minutes,
        xp_reward: meta.xp_reward,
        concept_note: conceptNote,
      },
      { onConflict: 'unit_id,order_num' }
    )
    .select('id')
    .single()

  if (lessonErr) throw lessonErr

  await syncProblems(lesson.id, readJsonIfExists(path.join(lessonDir, 'problems.json')))
  await syncPastExams(lesson.id, readJsonIfExists(path.join(lessonDir, 'past-exams.json')))

  console.log(`  Synced lesson ${meta.order_num}: ${meta.title}`)
}

async function main() {
  await assertSafeForceIfRequested()
  console.log(
    forceReplace
      ? 'Running content sync (--force: overwriting problems & FRQs from local files)...'
      : 'Running content sync (non-destructive: preserving existing problems & FRQs)...'
  )

  for (const track of listDirs(CONTENT_ROOT)) {
    const trackDir = path.join(CONTENT_ROOT, track)
    for (const subjectSlug of listDirs(trackDir)) {
      const subjectDir = path.join(trackDir, subjectSlug)
      const subjectMeta = readJsonIfExists(path.join(subjectDir, 'subject.json'))
      if (!subjectMeta) continue

      const { data: subject, error: subjErr } = await supabase
        .from('subjects')
        .upsert(
          {
            slug: subjectMeta.slug,
            title: subjectMeta.title,
            description: subjectMeta.description ?? null,
            ap_exam_date: subjectMeta.ap_exam_date ?? null,
            total_units: subjectMeta.total_units ?? 0,
          },
          { onConflict: 'slug' }
        )
        .select('id')
        .single()

      if (subjErr) throw subjErr
      console.log(`Synced subject: ${subjectMeta.title}`)

      for (const unitFolder of listDirs(subjectDir)) {
        const unitDir = path.join(subjectDir, unitFolder)
        const unitMeta = readJsonIfExists(path.join(unitDir, 'unit.json'))
        if (!unitMeta) continue

        const { data: unit, error: unitErr } = await supabase
          .from('units')
          .upsert(
            {
              subject_id: subject.id,
              order_num: unitMeta.order_num,
              title: unitMeta.title,
              description: unitMeta.description ?? null,
              total_lessons: unitMeta.total_lessons ?? 0,
            },
            { onConflict: 'subject_id,order_num' }
          )
          .select('id')
          .single()

        if (unitErr) throw unitErr
        console.log(` Synced unit ${unitMeta.order_num}: ${unitMeta.title}`)

        for (const lessonFolder of listDirs(unitDir)) {
          await syncLesson(unit.id, path.join(unitDir, lessonFolder))
        }
      }
    }
  }
  console.log('Content sync complete.')
}

main().catch((err) => {
  console.error('Sync failed:', err)
  process.exit(1)
})
