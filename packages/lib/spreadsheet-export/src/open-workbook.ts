import { failure } from "./errors"
import type { Source, Session, Response, Request } from "./types"

type Job = Extract<Request, { type: "export" | "archive" }>
type Completed = Extract<Response, { type: "export" | "archive" }>

export function openWorkbook(
  source: Source,
  signal: AbortSignal
): Promise<Session> {
  signal.throwIfAborted()
  return new Promise((resolve, reject) => {
    let worker: Worker
    let closed = false
    let nextId = 0
    const pending = new Map<
      number,
      {
        resolve: (result: Completed) => void
        reject: (reason: unknown) => void
      }
    >()
    const close = (reason: unknown) => {
      if (closed) return
      closed = true
      worker?.terminate()
      signal.removeEventListener("abort", abort)
      reject(reason)
      for (const request of pending.values()) request.reject(reason)
      pending.clear()
    }
    const abort = () => close(signal.reason)
    const unavailable = (reason: unknown) =>
      close(
        new Error(
          failure(reason) === "resource" ? "resource" : "engineUnavailable"
        )
      )
    const send = (message: Request) => {
      try {
        worker.postMessage(message)
      } catch (reason) {
        unavailable(reason)
      }
    }
    function request(job: (id: number) => Job, requestSignal: AbortSignal) {
      requestSignal.throwIfAborted()
      signal.throwIfAborted()
      if (closed) return Promise.reject(new Error("engineUnavailable"))
      return new Promise<Completed>((done, fail) => {
        const id = ++nextId
        const cleanup = () => {
          pending.delete(id)
          requestSignal.removeEventListener("abort", cancel)
        }
        const cancel = () => {
          cleanup()
          send({ type: "cancel", id })
          fail(requestSignal.reason)
        }
        requestSignal.addEventListener("abort", cancel, { once: true })
        pending.set(id, {
          resolve: (output) => {
            cleanup()
            done(output)
          },
          reject: (reason) => {
            cleanup()
            fail(reason)
          },
        })
        send(job(id))
      })
    }
    try {
      worker = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
    } catch (reason) {
      unavailable(reason)
      return
    }
    signal.addEventListener("abort", abort, { once: true })
    worker.onerror = (event) => {
      event.preventDefault()
      unavailable(new Error(event.message))
    }
    worker.onmessageerror = () => unavailable(new Error("worker message"))
    worker.onmessage = ({ data }: MessageEvent<Response>) => {
      if (closed) return
      if (data.type === "open") {
        resolve({
          sheets: data.sheets,
          export(options, requestSignal) {
            return request(
              (id) => ({ type: "export", id, options }),
              requestSignal
            ).then((response) => {
              if (response.type !== "export")
                throw new Error("engineUnavailable")
              return response.output
            })
          },
          exportAllCsv(requestSignal) {
            return request(
              (id) => ({ type: "archive", id }),
              requestSignal
            ).then((response) => {
              if (response.type !== "archive")
                throw new Error("engineUnavailable")
              return response.output
            })
          },
        })
      } else if (data.type === "error") {
        if (data.id === undefined) close(new Error(data.error))
        else pending.get(data.id)?.reject(new Error(data.error))
      } else pending.get(data.id)?.resolve(data)
    }
    send({ type: "open", source })
  })
}
