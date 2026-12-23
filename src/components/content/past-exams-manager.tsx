'use client'

import { useState, useTransition } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import {
  upsertPastExamQuestion,
  deletePastExamQuestion,
} from '@/app/content/actions'

export interface RubricItem {
  criterion: string
  points: number
}

export interface PastExamRecord {
  id: string
  lesson_id: string
  year: number
  exam_type: string
  question_ref: string
  points: number
  difficulty: 'easy' | 'medium' | 'hard'
  question_text: string
  diagram_url: string | null
  rubric: RubricItem[]
}

const FRQ_BADGE: Record<string, string> = {
  easy: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  medium: 'bg-amber-50 text-amber-700 ring-amber-200',
  hard: 'bg-rose-50 text-rose-700 ring-rose-200',
}

function PastExamForm({
  lessonId,
  frq,
  onDone,
}: {
  lessonId: string
  frq?: PastExamRecord
  onDone: () => void
}) {
  const [rubric, setRubric] = useState<RubricItem[]>(
    frq?.rubric && frq.rubric.length > 0
      ? frq.rubric
      : [{ criterion: '', points: 1 }]
  )
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function updateRubric(idx: number, field: 'criterion' | 'points', val: string | number) {
    setRubric((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: val } : item))
    )
  }

  function addRubricRow() {
    setRubric((prev) => [...prev, { criterion: '', points: 1 }])
  }

  function removeRubricRow(idx: number) {
    setRubric((prev) => prev.filter((_, i) => i !== idx))
  }

  function handleSubmit(formData: FormData) {
    setError(null)
    formData.set('rubric_json', JSON.stringify(rubric))
    startTransition(async () => {
      const res = await upsertPastExamQuestion(formData)
      if (res?.error) {
        setError(res.error)
      } else {
        onDone()
      }
    })
  }

  return (
    <form
      action={handleSubmit}
      className="rounded-xl border border-teal-200 bg-teal-50/30 p-5 space-y-4"
    >
      {frq && <input type="hidden" name="id" value={frq.id} />}
      <input type="hidden" name="lesson_id" value={lessonId} />

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">
          {frq ? 'Edit Past Exam FRQ' : 'New Past Exam FRQ'}
        </h3>
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Year *
          </label>
          <input
            type="number"
            name="year"
            required
            defaultValue={frq?.year ?? 2024}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Exam Type *
          </label>
          <input
            type="text"
            name="exam_type"
            required
            defaultValue={frq?.exam_type ?? 'AP Physics 1'}
            placeholder="AP Physics 1"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Points *
          </label>
          <input
            type="number"
            name="points"
            min={1}
            required
            defaultValue={frq?.points ?? 4}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Difficulty *
          </label>
          <select
            name="difficulty"
            defaultValue={frq?.difficulty ?? 'medium'}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Question Reference *
          </label>
          <input
            type="text"
            name="question_ref"
            required
            defaultValue={frq?.question_ref ?? ''}
            placeholder="Free Response Q1, Part (a)"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Diagram URL (optional)
          </label>
          <input
            type="url"
            name="diagram_url"
            defaultValue={frq?.diagram_url ?? ''}
            placeholder="https://..."
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Question Text *
        </label>
        <textarea
          name="question_text"
          required
          rows={4}
          defaultValue={frq?.question_text ?? ''}
          placeholder="A block of mass m is released from rest..."
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Scoring Rubric
          </label>
          <button
            type="button"
            onClick={addRubricRow}
            className="text-xs font-semibold text-[#0D9488] hover:underline"
          >
            + Add criterion
          </button>
        </div>
        <div className="mt-2 space-y-2">
          {rubric.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item.criterion}
                onChange={(e) => updateRubric(idx, 'criterion', e.target.value)}
                placeholder="Correctly applies conservation of energy..."
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
              />
              <input
                type="number"
                min={1}
                value={item.points}
                onChange={(e) =>
                  updateRubric(idx, 'points', Number.parseInt(e.target.value, 10) || 1)
                }
                className="w-20 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                title="Points"
              />
              <span className="text-xs text-slate-400">pts</span>
              {rubric.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRubricRow(idx)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-[#0D9488] px-4 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
        >
          {isPending ? 'Saving…' : frq ? 'Save FRQ' : 'Add FRQ'}
        </button>
      </div>
    </form>
  )
}

export function PastExamsManager({
  lessonId,
  frqs,
}: {
  lessonId: string
  frqs: PastExamRecord[]
}) {
  const [adding, setAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isDeleting, startDelete] = useTransition()

  function handleDelete(id: string) {
    if (!confirm('Delete this past exam FRQ?')) return
    const fd = new FormData()
    fd.set('id', id)
    fd.set('lesson_id', lessonId)
    startDelete(async () => {
      await deletePastExamQuestion(fd)
    })
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Past Exam FRQs ({frqs.length})
          </h2>
          <p className="text-xs text-slate-500">
            Free-response questions & scoring rubrics shown in the Past Exams tab.
          </p>
        </div>
        {!adding && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null)
              setAdding(true)
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Past Exam FRQ
          </button>
        )}
      </div>

      {adding && (
        <PastExamForm lessonId={lessonId} onDone={() => setAdding(false)} />
      )}

      {frqs.length > 0 ? (
        <div className="space-y-3">
          {frqs.map((q) =>
            editingId === q.id ? (
              <PastExamForm
                key={q.id}
                lessonId={lessonId}
                frq={q}
                onDone={() => setEditingId(null)}
              />
            ) : (
              <div
                key={q.id}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-800">
                      {q.year} · {q.exam_type}
                    </span>
                    <span className="text-xs text-slate-500">{q.question_ref}</span>
                    <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                      {q.points} pts
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${
                        FRQ_BADGE[q.difficulty] ?? 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setAdding(false)
                        setEditingId(q.id)
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => handleDelete(q.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>

                <p className="whitespace-pre-wrap text-sm text-slate-800">
                  {q.question_text}
                </p>

                {Array.isArray(q.rubric) && q.rubric.length > 0 && (
                  <div className="rounded-md border border-slate-200 bg-white p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      Rubric
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                      {q.rubric.map((r, idx) => (
                        <li key={idx} className="flex items-start justify-between gap-2">
                          <span>• {r.criterion}</span>
                          <span className="shrink-0 font-semibold text-slate-500">
                            {r.points} pt{r.points === 1 ? '' : 's'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      ) : (
        !adding && (
          <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
            No past exam FRQs yet. Click &ldquo;Add Past Exam FRQ&rdquo; above.
          </div>
        )
      )}
    </section>
  )
}
