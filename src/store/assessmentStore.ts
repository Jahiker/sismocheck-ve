import { create } from 'zustand'
import type { ChecklistAnswer } from '@/domain/assessment/types'
import { ALL_QUESTIONS } from '@/domain/assessment/checklist'
import { createId } from '@/lib/id'

/** Foto en borrador durante el flujo (aún no persistida). */
export interface DraftPhoto {
  localId: string
  blob: Blob
  url: string
  caption?: string
}

interface AssessmentDraftState {
  buildingLabel: string
  address: string
  /** Respuestas por questionId. */
  answers: Record<string, ChecklistAnswer>
  photos: DraftPhoto[]

  setBuildingLabel: (value: string) => void
  setAddress: (value: string) => void
  setAnswer: (questionId: string, optionId: string) => void
  addPhoto: (blob: Blob) => void
  removePhoto: (localId: string) => void
  reset: () => void
}

function findOption(questionId: string, optionId: string) {
  const question = ALL_QUESTIONS.find((candidate) => candidate.id === questionId)
  const option = question?.options.find((candidate) => candidate.id === optionId)
  return { question, option }
}

export const useAssessmentDraft = create<AssessmentDraftState>((set, get) => ({
  buildingLabel: '',
  address: '',
  answers: {},
  photos: [],

  setBuildingLabel: (value) => set({ buildingLabel: value }),
  setAddress: (value) => set({ address: value }),

  setAnswer: (questionId, optionId) => {
    const { question, option } = findOption(questionId, optionId)
    if (!question || !option) return
    const answer: ChecklistAnswer = {
      questionId,
      optionId,
      severity: option.severity,
      scored: question.scored,
    }
    set((state) => ({ answers: { ...state.answers, [questionId]: answer } }))
  },

  addPhoto: (blob) => {
    const photo: DraftPhoto = { localId: createId(), blob, url: URL.createObjectURL(blob) }
    set((state) => ({ photos: [...state.photos, photo] }))
  },

  removePhoto: (localId) => {
    const target = get().photos.find((photo) => photo.localId === localId)
    if (target) URL.revokeObjectURL(target.url)
    set((state) => ({ photos: state.photos.filter((photo) => photo.localId !== localId) }))
  },

  reset: () => {
    get().photos.forEach((photo) => URL.revokeObjectURL(photo.url))
    set({ buildingLabel: '', address: '', answers: {}, photos: [] })
  },
}))
