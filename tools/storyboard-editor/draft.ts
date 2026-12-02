import type { Storyboard } from "./storyboard"
import { readStoryboard } from "./storyboard"

type SavedDraft = { revision: string; board: Storyboard }

const store = "draft"
const key = "current"

let connection: Promise<IDBDatabase> | undefined

function openDraft() {
  connection ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("inbrowser-storyboard", 1)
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

  return { revision: stored.revision, board: readStoryboard(stored.board) }
}

export async function saveDraft(
  board: Storyboard,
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
        drafts.put({ revision, board } satisfies SavedDraft, key)
      } else {
        transaction.abort()
      }
    }
    transaction.oncomplete = () => resolve(revision)
    transaction.onabort = () =>
      reject(
        transaction.error ??
          new Error("A newer storyboard draft already exists")
      )
  })
}
