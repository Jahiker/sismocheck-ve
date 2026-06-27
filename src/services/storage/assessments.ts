import type { Assessment } from '@/domain/assessment/types'
import { getDb } from './db'
import { deletePhotosByAssessment } from './photos'

export async function saveAssessment(assessment: Assessment): Promise<void> {
  const db = await getDb()
  await db.put('assessments', assessment)
}

export async function getAssessment(id: string): Promise<Assessment | undefined> {
  const db = await getDb()
  return db.get('assessments', id)
}

/** Lista todas las evaluaciones, de la más reciente a la más antigua. */
export async function getAllAssessments(): Promise<Assessment[]> {
  const db = await getDb()
  const all = await db.getAllFromIndex('assessments', 'by-createdAt')
  return all.reverse()
}

/** Borra una evaluación y sus fotos asociadas. */
export async function deleteAssessment(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('assessments', id)
  await deletePhotosByAssessment(id)
}
