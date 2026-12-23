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

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8')
}

function findExistingSubjectDir(slug) {
  if (!fs.existsSync(CONTENT_ROOT)) return null
  for (const track of fs.readdirSync(CONTENT_ROOT, { withFileTypes: true })) {
    if (!track.isDirectory()) continue
    const candidate = path.join(CONTENT_ROOT, track.name, slug)
    if (fs.existsSync(candidate)) return candidate
  }
  return null
}

function findExistingDirByOrder(parentDir, orderNum) {
  if (!fs.existsSync(parentDir)) return null
  const prefix = `${String(orderNum).padStart(2, '0')}-`
  const unitPrefix = `unit-${String(orderNum).padStart(2, '0')}-`
  for (const entry of fs.readdirSync(parentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    if (entry.name.startsWith(prefix) || entry.name.startsWith(unitPrefix)) {
      return path.join(parentDir, entry.name)
    }
  }
  return null
}

async function main() {
  const { data: subjects, error } = await supabase
    .from('subjects')
    .select(`
      id, slug, title, description, ap_exam_date, total_units,
      units (
        id, order_num, title, description, total_lessons,
        lessons (
          id, order_num, title, ap_topic, sim_type, estimated_minutes, xp_reward, concept_note,
          problems ( question, options, correct_index, explanation, difficulty, concept ),
          past_exam_questions ( year, exam_type, question_ref, points, difficulty, question_text, diagram_url, rubric )
        )
      )
    `)
    .order('title')

  if (error) throw error

  for (const subj of subjects ?? []) {
    const existingSubjDir = findExistingSubjectDir(subj.slug)
    const subjDir = existingSubjDir ?? path.join(CONTENT_ROOT, 'ap', subj.slug)

    const existingSubjMeta = fs.existsSync(path.join(subjDir, 'subject.json'))
      ? JSON.parse(fs.readFileSync(path.join(subjDir, 'subject.json'), 'utf8'))
      : {}

    writeJson(path.join(subjDir, 'subject.json'), {
      track: existingSubjMeta.track ?? 'ap',
      slug: subj.slug,
      title: subj.title,
      description: subj.description,
      ap_exam_date: subj.ap_exam_date,
      total_units: subj.units?.length ?? subj.total_units ?? 0,
    })

    const sortedUnits = [...(subj.units ?? [])].sort((a, b) => a.order_num - b.order_num)
    for (const unit of sortedUnits) {
      const existingUnitDir = findExistingDirByOrder(subjDir, unit.order_num)
      const unitDir =
        existingUnitDir ??
        path.join(subjDir, `unit-${String(unit.order_num).padStart(2, '0')}-${slugify(unit.title)}`)

      writeJson(path.join(unitDir, 'unit.json'), {
        order_num: unit.order_num,
        title: unit.title,
        description: unit.description,
        total_lessons: unit.lessons?.length ?? unit.total_lessons ?? 0,
      })

      const sortedLessons = [...(unit.lessons ?? [])].sort((a, b) => a.order_num - b.order_num)
      for (const lesson of sortedLessons) {
        const existingLessonDir = findExistingDirByOrder(unitDir, lesson.order_num)
        const lessonDir =
          existingLessonDir ??
          path.join(unitDir, `${String(lesson.order_num).padStart(2, '0')}-${slugify(lesson.title)}`)

        writeJson(path.join(lessonDir, 'lesson.json'), {
          order_num: lesson.order_num,
          title: lesson.title,
          ap_topic: lesson.ap_topic,
          sim_type: lesson.sim_type,
          estimated_minutes: lesson.estimated_minutes,
          xp_reward: lesson.xp_reward,
        })

        fs.mkdirSync(lessonDir, { recursive: true })
        fs.writeFileSync(path.join(lessonDir, 'lesson.md'), lesson.concept_note ?? '', 'utf8')

        if (Array.isArray(lesson.problems) && lesson.problems.length > 0) {
          writeJson(path.join(lessonDir, 'problems.json'), lesson.problems)
        }

        if (Array.isArray(lesson.past_exam_questions) && lesson.past_exam_questions.length > 0) {
          const sortedFrqs = [...lesson.past_exam_questions].sort((a, b) => b.year - a.year)
          writeJson(path.join(lessonDir, 'past-exams.json'), sortedFrqs)
        }

        console.log(`Exported lesson ${unit.order_num}.${lesson.order_num}: ${lesson.title}`)
      }
    }
  }

  console.log('Content export complete.')
}

main().catch((err) => {
  console.error('Export failed:', err)
  process.exit(1)
})
