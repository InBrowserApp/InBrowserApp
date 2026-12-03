import { openFits, readPlane } from "./fits"
import type { Reply, Request } from "./types"

let source: File | undefined
let entries: Awaited<ReturnType<typeof openFits>> = []
let pending: Extract<Request, { type: "image" }> | undefined
let reading = false

async function processImages() {
  if (reading || !source) return
  reading = true
  while (pending) {
    const { id, index, plane } = pending
    pending = undefined
    const frame = await readPlane(source, entries[index]!, plane).catch(
      () => null
    )
    // The viewer only needs the latest plane when navigating a cube.
    if (!pending) {
      self.postMessage(
        { type: "image", id, index, plane, frame } satisfies Reply,
        {
          transfer: frame ? [frame.values.buffer] : [],
        }
      )
    }
  }
  reading = false
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  if (data.type === "open") {
    try {
      entries = await openFits(data.file)
      source = data.file
      self.postMessage({
        type: "opened",
        units: entries.map(({ info }) => info),
      } satisfies Reply)
    } catch {
      self.postMessage({ type: "failed" } satisfies Reply)
    }
  } else {
    pending = data
    void processImages()
  }
}
