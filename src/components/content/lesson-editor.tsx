'use client'

import { useState, useTransition } from 'react'
import { Trash2, Eye, Code2, Save } from 'lucide-react'
import { createLesson, updateLesson, deleteLesson } from '@/app/content/actions'

export interface UnitOption {
  id: string
  title: string
  order_num: number
  subject_title: string
  next_lesson_order: number
}

export interface LessonRecord {
  id: string
  unit_id: string
  title: string
  ap_topic: string | null
  concept_note: string | null
  sim_type: string | null
  estimated_minutes: number | null
  xp_reward: number | null
  order_num: number
}

const SIM_OPTIONS = [
  { value: '', label: 'None (Coming soon)' },
  { value: 'numberline', label: 'numberline — Position & Displacement' },
  { value: 'velocity-graph', label: 'velocity-graph — Velocity vs Time' },
  { value: 'acceleration-graph', label: 'acceleration-graph — Acceleration vs Time' },
  { value: 'projectile', label: 'projectile — 2D Projectile Motion' },
  { value: 'center-of-mass', label: 'center-of-mass — Center of Mass Explorer' },
  { value: 'incline-fbd', label: 'incline-fbd — Inclined Plane FBD' },
  { value: 'third-law-push', label: 'third-law-push — Newton\'s 3rd Law Push' },
  { value: 'atwood-machine', label: 'atwood-machine — Atwood Machine' },
  { value: 'circular-motion', label: 'circular-motion — Uniform Circular Motion' },
]

export function LessonEditor({
  units,
  lesson,
  defaultUnitId,
}: {
  units: UnitOption[]
  lesson?: LessonRecord
  defaultUnitId?: string
}) {
  const initialUnitId = lesson?.unit_id ?? defaultUnitId ?? units[0]?.id ?? ''
  const initialUnit = units.find((u) => u.id === initialUnitId)

  const [selectedUnitId, setSelectedUnitId] = useState(initialUnitId)
  const [orderNum, setOrderNum] = useState(
    lesson?.order_num ?? initialUnit?.next_lesson_order ?? 1
  )
  const [conceptNote, setConceptNote] = useState(lesson?.concept_note ?? '')
  const [preview, setPreview] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedMsg, setSavedMsg] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [isDeleting, startDelete] = useTransition()

  function handleUnitChange(newUnitId: string) {
    setSelectedUnitId(newUnitId)
    if (!lesson) {
      const u = units.find((item) => item.id === newUnitId)
      if (u) setOrderNum(u.next_lesson_order)
    }
  }

  function handleSubmit(formData: FormData) {
    setError(null)
    setSavedMsg(false)
    startTransition(async () => {
      const res = lesson ? await updateLesson(formData) : await createLesson(formData)
      if (res && 'error' in res && res.error) {
        setError(res.error)
      } else if (lesson) {
        setSavedMsg(true)
      }
    })
  }

  function handleDelete() {
    if (!lesson) return
    if (
      !confirm(
        `Delete lesson "${lesson.title}" and all its practice problems & past FRQs? This cannot be undone.`
      )
    ) {
      return
    }
    const fd = new FormData()
    fd.set('id', lesson.id)
    fd.set('unit_id', lesson.unit_id)
    startDelete(async () => {
      await deleteLesson(fd)
    })
  }

  return (
    <form
      action={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-5"
    >
      {lesson && (
        <>
          <input type="hidden" name="id" value={lesson.id} />
          <input type="hidden" name="previous_unit_id" value={lesson.unit_id} />
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            {lesson ? 'Lesson Details & Concept Note' : 'New Lesson'}
          </h2>
          <p className="text-xs text-slate-500">
            {lesson
              ? 'Edit metadata or concept note markdown, then save.'
              : 'Create the lesson first, then add practice questions and past exam FRQs.'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {lesson && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {isDeleting ? 'Deleting…' : 'Delete Lesson'}
            </button>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {isPending ? 'Saving…' : lesson ? 'Save Lesson' : 'Create Lesson'}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}

      {savedMsg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">
          Lesson saved to Supabase.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Unit *
          </label>
          <select
            name="unit_id"
            required
            value={selectedUnitId}
            onChange={(e) => handleUnitChange(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          >
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.subject_title} — #{u.order_num} {u.title}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Lesson Title *
          </label>
          <input
            type="text"
            name="title"
            required
            defaultValue={lesson?.title ?? ''}
            placeholder="Position, Distance & Displacement"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Order # *
          </label>
          <input
            type="number"
            name="order_num"
            min={1}
            required
            value={orderNum}
            onChange={(e) => setOrderNum(Number(e.target.value) || 1)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            AP Topic
          </label>
          <input
            type="text"
            name="ap_topic"
            defaultValue={lesson?.ap_topic ?? ''}
            placeholder="1.1 Scalars and Vectors"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Simulation Type
          </label>
          <select
            name="sim_type"
            defaultValue={lesson?.sim_type ?? ''}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          >
            {SIM_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Minutes
          </label>
          <input
            type="number"
            name="estimated_minutes"
            min={1}
            defaultValue={lesson?.estimated_minutes ?? 15}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            XP Reward
          </label>
          <input
            type="number"
            name="xp_reward"
            min={0}
            defaultValue={lesson?.xp_reward ?? 20}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Concept Note (Markdown / LaTeX)
          </label>
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setPreview(false)}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                !preview ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setPreview(true)}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                preview ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </button>
          </div>
        </div>

        <input type="hidden" name="concept_note" value={conceptNote} />

        {!preview ? (
          <textarea
            rows={14}
            value={conceptNote}
            onChange={(e) => setConceptNote(e.target.value)}
            placeholder="# Key Concepts&#10;&#10;Write the lesson concept note in Markdown..."
            className="mt-2 w-full rounded-lg border border-slate-200 p-3 font-mono text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        ) : (
          <div className="mt-2 min-h-[20rem] whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800">
            {conceptNote || (
              <span className="italic text-slate-400">No concept note written yet.</span>
            )}
          </div>
        )}
      </div>
    </form>
  )
}
