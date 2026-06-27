import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Assessment } from '@/domain/assessment/types'

/** Foto persistida (el blob vive aquí, no en el assessment). */
export interface StoredPhoto {
  id: string
  assessmentId: string
  blob: Blob
  caption?: string
  createdAt: number
}

interface SismoDB extends DBSchema {
  assessments: {
    key: string
    value: Assessment
    indexes: { 'by-createdAt': number }
  }
  photos: {
    key: string
    value: StoredPhoto
    indexes: { 'by-assessment': string }
  }
}

const DB_NAME = 'sismocheck'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase<SismoDB>> | null = null

/** Abre (una sola vez) la base local. El versionado maneja futuras migraciones. */
export function getDb(): Promise<IDBPDatabase<SismoDB>> {
  if (!dbPromise) {
    dbPromise = openDB<SismoDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('assessments')) {
          const assessments = db.createObjectStore('assessments', { keyPath: 'id' })
          assessments.createIndex('by-createdAt', 'createdAt')
        }
        if (!db.objectStoreNames.contains('photos')) {
          const photos = db.createObjectStore('photos', { keyPath: 'id' })
          photos.createIndex('by-assessment', 'assessmentId')
        }
      },
    })
  }
  return dbPromise
}
