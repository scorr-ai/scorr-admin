import fs from 'node:fs'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.')
  process.exit(1)
}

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

async function syncLesson(unitId, lessonDir) {
  const meta = readJsonIfExists(path.join(lessonDir, 'lesson.json'))
  if (!meta) return

  const mdPath = path.join(lessonDir, 'lesson.md')
  const conceptNote = fs.existsSync(mdPath) ? fs.readFileSync(mdPath, 'utf8') : ''

  const { data: lesson, error: lessonErr } = await supabase
    .from('lessons')
    .upsert(
      {
        unit_id: unitId,
        order_num: meta.order_num,
        title: meta.title,
        ap_topic: meta.ap_topic ?? null,
        sim_type: meta.sim_type ?? null,
        estimated_minutes: meta.estimated_minutes ?? 15,
        xp_reward: meta.xp_reward ?? 20,
        concept_note: conceptNote,
      },
      { onConflict: 'unit_id,order_num' }
    )
    .select('id')
    .single()

  if (lessonErr) throw lessonErr

  const problems = readJsonIfExists(path.join(lessonDir, 'problems.json'))
  if (Array.isArray(problems)) {
    await supabase.from('problems').delete().eq('lesson_id', lesson.id)
    if (problems.length > 0) {
      const { error } = await supabase.from('problems').insert(
        problems.map((p) => ({
          lesson_id: lesson.id,
          question: p.question,
          options: p.options,
          correct_index: p.correct_index,
          explanation: p.explanation ?? null,
          difficulty: p.difficulty ?? 1,
          concept: p.concept ?? null,
        }))
      )
      if (error) throw error
    }
  }

  const pastExams = readJsonIfExists(path.join(lessonDir, 'past-exams.json'))
  if (Array.isArray(pastExams)) {
    await supabase.from('past_exam_questions').delete().eq('lesson_id', lesson.id)
    if (pastExams.length > 0) {
      const { error } = await supabase.from('past_exam_questions').insert(
        pastExams.map((q) => ({
          lesson_id: lesson.id,
          year: q.year,
          exam_type: q.exam_type ?? 'AP Physics 1',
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

  console.log(`  Synced lesson ${meta.order_num}: ${meta.title}`)
}

async function main() {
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
