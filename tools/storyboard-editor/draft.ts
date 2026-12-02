import type { Storyboard } from "./storyboard"
import { readStoryboard } from "./storyboard"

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
  return new Promise<Storyboard | null>((resolve, reject) => {
    const request = database.transaction(store).objectStore(store).get(key)
    request.onsuccess = () => {
      try {
        resolve(request.result ? readStoryboard(request.result) : null)
      } catch (error) {
        reject(error)
      }
    }
    request.onerror = () => reject(request.error)
  })
}

export async function saveDraft(board: Storyboard) {
  const database = await openDraft()
  return new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(store, "readwrite")
    transaction.objectStore(store).put(board, key)
    transaction.oncomplete = () => resolve()
    transaction.onabort = () => reject(transaction.error)
  })
}
