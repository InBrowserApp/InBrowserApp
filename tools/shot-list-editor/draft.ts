import type { Shot } from "./shot-list"
import { readDraft } from "./shot-list"

type SavedDraft = { revision: string; shots: Shot[] }

const store = "draft"
const key = "current"

let connection: Promise<IDBDatabase> | undefined

function openDraft() {
  connection ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("inbrowser-shot-list", 1)
    request.onupgradeneeded = () => request.result.createObjectStore(store)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

  return connection
}

export async function loadDraft() {
  const database = await openDraft()
  const stored = await new Promise<SavedDraft | undefined>(
    (resolve, reject) => {
      const request = database.transaction(store).objectStore(store).get(key)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    }
  )
  if (!stored) return null

  return { revision: stored.revision, shots: readDraft(stored.shots) }
}

export async function saveDraft(
  shots: Shot[],
  previousRevision: string | null
) {
  const database = await openDraft()
  const revision = crypto.randomUUID()
  return new Promise<string>((resolve, reject) => {
    const transaction = database.transaction(store, "readwrite")
    const drafts = transaction.objectStore(store)
    const request = drafts.get(key)
    request.onsuccess = () => {
      const stored: SavedDraft | undefined = request.result
      if ((stored?.revision ?? null) === previousRevision) {
        drafts.put({ revision, shots } satisfies SavedDraft, key)
      } else {
        transaction.abort()
      }
    }
    transaction.oncomplete = () => resolve(revision)
    transaction.onabort = () =>
      reject(transaction.error ?? new Error("A newer shot list already exists"))
  })
}
