import { openNpz, readNpzArray } from "./archive"
import { prefixLimit, readNpy } from "./npy"

export type Request =
  | { type: "open"; file: File }
  | { type: "select"; index: number }

export type Response =
  | { type: "archive"; names: string[] }
  | { type: "array"; index: number; data: ReturnType<typeof readNpy> }
  | { type: "invalid" }
  | { type: "invalidArray"; index: number }

const send = (message: Response) => self.postMessage(message)
let entries: Awaited<ReturnType<typeof openNpz>> = []
let current: AbortController | undefined

self.onmessage = ({ data }: MessageEvent<Request>) => {
  if (data.type === "open") void open(data.file)
  else void select(data.index)
}

async function open(file: File) {
  try {
    const prefix = new Uint8Array(await file.slice(0, 6).arrayBuffer())
    if (prefix[0] === 0x50 && prefix[1] === 0x4b) {
      entries = await openNpz(file)
      send({
        type: "archive",
        names: entries.map(({ filename }) => filename.slice(0, -4) || filename),
      })
      if (entries.length) await select(0)
      return
    }
    const bytes = new Uint8Array(await file.slice(0, prefixLimit).arrayBuffer())
    send({ type: "array", index: 0, data: readNpy(bytes, file.size) })
  } catch {
    send({ type: "invalid" })
  }
}

async function select(index: number) {
  const entry = entries[index]
  if (!entry) return
  current?.abort()
  const controller = new AbortController()
  current = controller
  try {
    const data = await readNpzArray(entry, controller.signal)
    if (!controller.signal.aborted) send({ type: "array", index, data })
  } catch {
    if (!controller.signal.aborted) send({ type: "invalidArray", index })
  }
}
