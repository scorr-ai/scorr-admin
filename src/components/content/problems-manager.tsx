'use client'

import { useState, useTransition } from 'react'
import { Plus, Pencil, Trash2, CheckCircle2, X } from 'lucide-react'
import { upsertProblem, deleteProblem } from '@/app/content/actions'

export interface ProblemRecord {
  id: string
  lesson_id: string
  question: string
  options: string[] | null
  correct_index: number
  explanation: string | null
  difficulty: number
  concept: string | null
}

const DIFFICULTY_LABEL: Record<number, { label: string; cls: string }> = {
  1: { label: 'Easy', cls: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
  2: { label: 'Medium', cls: 'bg-amber-50 text-amber-700 ring-amber-200' },
  3: { label: 'Hard', cls: 'bg-rose-50 text-rose-700 ring-rose-200' },
}

function ProblemForm({
  lessonId,
  problem,
  onDone,
}: {
  lessonId: string
  problem?: ProblemRecord
  onDone: () => void
}) {
  const initialOptions =
    problem?.options && problem.options.length >= 2
      ? problem.options
      : ['', '', '', '']

  const [options, setOptions] = useState<string[]>(initialOptions)
  const [correctIndex, setCorrectIndex] = useState<number>(problem?.correct_index ?? 0)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function updateOption(idx: number, val: string) {
    setOptions((prev) => prev.map((o, i) => (i === idx ? val : o)))
  }

  function addOption() {
    if (options.length < 6) setOptions((prev) => [...prev, ''])
  }

  function removeOption(idx: number) {
    if (options.length <= 2) return
    setOptions((prev) => prev.filter((_, i) => i !== idx))
    if (correctIndex >= options.length - 1) {
      setCorrectIndex(Math.max(0, options.length - 2))
    } else if (correctIndex === idx) {
      setCorrectIndex(0)
    } else if (correctIndex > idx) {
      setCorrectIndex(correctIndex - 1)
    }
  }

  function handleSubmit(formData: FormData) {
    setError(null)
    formData.set('options_json', JSON.stringify(options))
    formData.set('correct_index', String(correctIndex))
    startTransition(async () => {
      const res = await upsertProblem(formData)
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
      {problem && <input type="hidden" name="id" value={problem.id} />}
      <input type="hidden" name="lesson_id" value={lessonId} />

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">
          {problem ? 'Edit Practice Question' : 'New Practice Question'}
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

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Question *
        </label>
        <textarea
          name="question"
          required
          rows={3}
          defaultValue={problem?.question ?? ''}
          placeholder="A car accelerates uniformly from rest at 3 m/s² for 4 s..."
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Answer Choices (select the correct answer) *
          </label>
          {options.length < 6 && (
            <button
              type="button"
              onClick={addOption}
              className="text-xs font-semibold text-[#0D9488] hover:underline"
            >
              + Add choice
            </button>
          )}
        </div>
        <div className="mt-2 space-y-2">
          {options.map((opt, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="radio"
                name="correct_radio"
                checked={correctIndex === idx}
                onChange={() => setCorrectIndex(idx)}
                title="Mark as correct answer"
                className="h-4 w-4 accent-[#0D9488]"
              />
              <span className="w-5 text-xs font-semibold text-slate-400">
                {String.fromCharCode(65 + idx)}.
              </span>
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(idx, e.target.value)}
                required
                placeholder={`Choice ${String.fromCharCode(65 + idx)}`}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
              />
              {options.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeOption(idx)}
                  className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                  title="Remove choice"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Difficulty
          </label>
          <select
            name="difficulty"
            defaultValue={problem?.difficulty ?? 1}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          >
            <option value={1}>1 — Easy</option>
            <option value={2}>2 — Medium</option>
            <option value={3}>3 — Hard</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Concept Tag
          </label>
          <input
            type="text"
            name="concept"
            defaultValue={problem?.concept ?? ''}
            placeholder="kinematics-equations"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
          Explanation
        </label>
        <textarea
          name="explanation"
          rows={2}
          defaultValue={problem?.explanation ?? ''}
          placeholder="Using Δx = v₀t + ½at²..."
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2.5 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
        />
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
          {isPending ? 'Saving…' : problem ? 'Save Question' : 'Add Question'}
        </button>
      </div>
    </form>
  )
}

export function ProblemsManager({
  lessonId,
  problems,
}: {
  lessonId: string
  problems: ProblemRecord[]
}) {
  const [adding, setAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isDeleting, startDelete] = useTransition()

  function handleDelete(id: string) {
    if (!confirm('Delete this practice question?')) return
    const fd = new FormData()
    fd.set('id', id)
    fd.set('lesson_id', lessonId)
    startDelete(async () => {
      await deleteProblem(fd)
    })
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Practice Questions ({problems.length})
          </h2>
          <p className="text-xs text-slate-500">
            Multiple-choice questions shown in the Practice tab.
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
            Add Practice Question
          </button>
        )}
      </div>

      {adding && (
        <ProblemForm lessonId={lessonId} onDone={() => setAdding(false)} />
      )}

      {problems.length > 0 ? (
        <div className="space-y-3">
          {problems.map((p, index) =>
            editingId === p.id ? (
              <ProblemForm
                key={p.id}
                lessonId={lessonId}
                problem={p}
                onDone={() => setEditingId(null)}
              />
            ) : (
              <div
                key={p.id}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-400">Q{index + 1}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${
                        DIFFICULTY_LABEL[p.difficulty]?.cls ?? 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {DIFFICULTY_LABEL[p.difficulty]?.label ?? `Level ${p.difficulty}`}
                    </span>
                    {p.concept && (
                      <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {p.concept}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setAdding(false)
                        setEditingId(p.id)
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => handleDelete(p.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-white px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>

                <p className="text-sm font-medium text-slate-900">{p.question}</p>

                {Array.isArray(p.options) && (
                  <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {p.options.map((opt, idx) => {
                      const isCorrect = idx === p.correct_index
                      return (
                        <li
                          key={idx}
                          className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs ${
                            isCorrect
                              ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                              : 'border-slate-200 bg-white text-slate-600'
                          }`}
                        >
                          {isCorrect && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          )}
                          <span>
                            {String.fromCharCode(65 + idx)}. {opt}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                )}

                {p.explanation && (
                  <p className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Explanation:</span>{' '}
                    {p.explanation}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      ) : (
        !adding && (
          <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
            No practice questions yet. Click &ldquo;Add Practice Question&rdquo; above.
          </div>
        )
      )}
    </section>
  )
}
