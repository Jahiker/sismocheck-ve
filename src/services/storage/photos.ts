import { createId } from '@/lib/id'
import { getDb, type StoredPhoto } from './db'

/** Guarda un blob de foto asociado a una evaluación. Devuelve el id generado. */
export async function savePhoto(
  assessmentId: string,
  blob: Blob,
  caption?: string,
): Promise<string> {
  const db = await getDb()
  const photo: StoredPhoto = {
    id: createId(),
    assessmentId,
    blob,
    caption,
    createdAt: Date.now(),
  }
  await db.put('photos', photo)
  return photo.id
}

export async function getPhoto(id: string): Promise<StoredPhoto | undefined> {
  const db = await getDb()
  return db.get('photos', id)
}

export async function getPhotosByAssessment(assessmentId: string): Promise<StoredPhoto[]> {
  const db = await getDb()
  return db.getAllFromIndex('photos', 'by-assessment', assessmentId)
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('photos', id)
}

export async function deletePhotosByAssessment(assessmentId: string): Promise<void> {
  const db = await getDb()
  const keys = await db.getAllKeysFromIndex('photos', 'by-assessment', assessmentId)
  const tx = db.transaction('photos', 'readwrite')
  await Promise.all([...keys.map((key) => tx.store.delete(key)), tx.done])
}
