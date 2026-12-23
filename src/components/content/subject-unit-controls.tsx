'use client'

import { useState, useTransition } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import {
  upsertSubject,
  deleteSubject,
  upsertUnit,
  deleteUnit,
} from '@/app/content/actions'

export interface SubjectRecord {
  id: string
  slug: string
  title: string
  description: string | null
  ap_exam_date: string | null
}

export interface UnitRecord {
  id: string
  subject_id: string
  title: string
  description: string | null
  order_num: number
}

export function SubjectFormButton({
  subject,
  variant = 'add',
}: {
  subject?: SubjectRecord
  variant?: 'add' | 'edit'
}) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const [title, setTitle] = useState(subject?.title ?? '')
  const [slug, setSlug] = useState(subject?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(Boolean(subject))

  function handleTitleChange(val: string) {
    setTitle(val)
    if (!slugTouched) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '')
      )
    }
  }

  function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const res = await upsertSubject(formData)
      if (res?.error) {
        setError(res.error)
      } else {
        setOpen(false)
        if (!subject) {
          setTitle('')
          setSlug('')
          setSlugTouched(false)
        }
      }
    })
  }

  return (
    <>
      {variant === 'add' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          <Plus className="h-4 w-4" />
          Add Subject
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {subject ? 'Edit Subject' : 'Add Subject'}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <form action={handleSubmit} className="mt-4 space-y-4">
              {subject && <input type="hidden" name="id" value={subject.id} />}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="AP Physics 1"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Slug *
                </label>
                <input
                  type="text"
                  name="slug"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true)
                    setSlug(e.target.value)
                  }}
                  placeholder="ap-physics-1"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={2}
                  defaultValue={subject?.description ?? ''}
                  placeholder="Algebra-based introductory college physics..."
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  AP Exam Date
                </label>
                <input
                  type="date"
                  name="ap_exam_date"
                  defaultValue={subject?.ap_exam_date ?? ''}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                  {isPending ? 'Saving…' : subject ? 'Save Changes' : 'Create Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export function DeleteSubjectButton({ subject }: { subject: SubjectRecord }) {
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    if (!confirm(`Delete subject "${subject.title}" and all its units & lessons? This cannot be undone.`)) {
      return
    }
    const fd = new FormData()
    fd.set('id', subject.id)
    startTransition(async () => {
      await deleteSubject(fd)
    })
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
    >
      <Trash2 className="h-3.5 w-3.5" />
      {isPending ? 'Deleting…' : 'Delete'}
    </button>
  )
}

export function UnitFormButton({
  subjectId,
  unit,
  suggestedOrder = 1,
  variant = 'add',
}: {
  subjectId: string
  unit?: UnitRecord
  suggestedOrder?: number
  variant?: 'add' | 'edit'
}) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const res = await upsertUnit(formData)
      if (res?.error) {
        setError(res.error)
      } else {
        setOpen(false)
      }
    })
  }

  return (
    <>
      {variant === 'add' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-[#0D9488] hover:bg-teal-100"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Unit
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        >
          <Pencil className="h-3 w-3" />
          Edit
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {unit ? 'Edit Unit' : 'Add Unit'}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </div>
            )}

            <form action={handleSubmit} className="mt-4 space-y-4">
              {unit && <input type="hidden" name="id" value={unit.id} />}
              <input type="hidden" name="subject_id" value={subjectId} />

              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Order *
                  </label>
                  <input
                    type="number"
                    name="order_num"
                    min={1}
                    required
                    defaultValue={unit?.order_num ?? suggestedOrder}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div className="col-span-3">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Unit Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    defaultValue={unit?.title ?? ''}
                    placeholder="Unit 1: Kinematics"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={2}
                  defaultValue={unit?.description ?? ''}
                  placeholder="1D and 2D motion, velocity, acceleration..."
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
                >
                  {isPending ? 'Saving…' : unit ? 'Save Changes' : 'Create Unit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export function DeleteUnitButton({ unit }: { unit: UnitRecord }) {
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    if (!confirm(`Delete unit "${unit.title}" and all its lessons? This cannot be undone.`)) {
      return
    }
    const fd = new FormData()
    fd.set('id', unit.id)
    fd.set('subject_id', unit.subject_id)
    startTransition(async () => {
      await deleteUnit(fd)
    })
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
    >
      <Trash2 className="h-3 w-3" />
      {isPending ? 'Deleting…' : 'Delete'}
    </button>
  )
}
