import { createZip } from "@workspace/archive/write-zip"
import { split, type Request } from "./split"

async function prepare(data: Request) {
  const result = await split(data)
  if (result.kind !== "ready") return result
  const zip = await createZip(
    result.files.map((file) => ({ path: file.name, file })),
    0,
    new AbortController().signal,
    () => {}
  )
  return { ...result, zip }
}
export type Reply = Awaited<ReturnType<typeof prepare>> | { kind: "failed" }
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const reply = await prepare(data).catch((): Reply => ({ kind: "failed" }))
  self.postMessage(reply)
}
