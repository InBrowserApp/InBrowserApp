import type { Command, ObjectInfo, Request, Response, Slice } from "./types"

export function createReader() {
  const worker = new Worker(new URL("./reader.worker.ts", import.meta.url), {
    type: "module",
  })
  let nextId = 0
  let closed = false
  const pending = new Map<number, (response: Response) => void>()

  function dispose() {
    if (closed) return
    closed = true
    worker.terminate()
    for (const [id, respond] of pending) respond({ id, error: true })
    pending.clear()
  }

  worker.onerror = dispose
  worker.onmessage = ({ data }: MessageEvent<Response>) => {
    pending.get(data.id)?.(data)
    pending.delete(data.id)
  }

  function request<T extends ObjectInfo | Slice>(command: Command): Promise<T> {
    if (closed) return Promise.reject(new Error("HDF5 reader closed"))
    const id = ++nextId
    return new Promise((resolve, reject) => {
      pending.set(id, (response) => {
        if ("error" in response) reject(new Error("HDF5 read failed"))
        else resolve(response.info as T)
      })
      worker.postMessage({ id, command } satisfies Request)
    })
  }

  return {
    open: (file: File) => request<ObjectInfo>({ type: "open", file }),
    inspect: (path: string) => request<ObjectInfo>({ type: "inspect", path }),
    slice: (
      path: string,
      coordinates: Extract<Command, { type: "slice" }>["coordinates"]
    ) => request<Slice>({ type: "slice", path, coordinates }),
    dispose,
  }
}

export type Reader = ReturnType<typeof createReader>
