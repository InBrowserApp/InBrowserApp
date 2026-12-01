import type {
  TileArchive,
  TileOpenError,
} from "@workspace/geospatial/tile-archive"
import type { Reply, Request } from "./read.worker"

type TileReply = Extract<Reply, { type: "tile" }>

export function openMBTiles(file: File | "example", signal: AbortSignal) {
  return new Promise<TileArchive | TileOpenError>((resolve) => {
    if (signal.aborted) return resolve("invalid")
    const worker = new Worker(new URL("./read.worker.ts", import.meta.url), {
      type: "module",
    })
    const pending = new Map<number, (reply: TileReply) => void>()
    let sequence = 0
    let closed = false

    function close() {
      if (closed) return
      closed = true
      signal.removeEventListener("abort", close)
      worker.terminate()
      for (const [id, finish] of pending)
        finish({ type: "tile", id, failed: true })
      resolve("invalid")
    }

    function readTile(
      z: number,
      x: number,
      y: number,
      tileSignal: AbortSignal
    ) {
      return new Promise<ArrayBuffer | undefined>((done, reject) => {
        if (closed || tileSignal.aborted) return done(undefined)
        const id = ++sequence
        function abort() {
          pending.delete(id)
          done(undefined)
        }
        pending.set(id, ({ bytes, failed }) => {
          pending.delete(id)
          tileSignal.removeEventListener("abort", abort)
          if (failed) reject(new Error("Could not read tile"))
          else done(bytes)
        })
        tileSignal.addEventListener("abort", abort, { once: true })
        worker.postMessage({ type: "tile", id, z, x, y } satisfies Request)
      })
    }

    worker.onmessage = ({ data }: MessageEvent<Reply>) => {
      if (data.type === "tile") pending.get(data.id)?.(data)
      else if ("details" in data)
        resolve({ details: data.details, readTile, close })
      else {
        resolve(data.error)
        close()
      }
    }
    worker.onerror = (event) => {
      event.preventDefault()
      close()
    }
    signal.addEventListener("abort", close, { once: true })
    worker.postMessage({ type: "open", file } satisfies Request)
  })
}
