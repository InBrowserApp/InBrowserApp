import { heicExif } from "./core/heic"
import { parse } from "exifr"
import { capture, type Capture } from "./core/names"

const options = {
  pick: ["DateTimeOriginal"],
  reviveValues: false,
  translateValues: false,
  silentErrors: false,
}

async function read(file: File): Promise<Capture> {
  if (!/\.(?:jpe?g|heic|png|tiff?)$/i.test(file.name))
    return { error: "unreadable" }
  try {
    const data = /\.heic$/i.test(file.name) ? await heicExif(file) : file
    const tags = data && (await parse(data, options))
    return capture(tags?.DateTimeOriginal)
  } catch {
    return { error: "unreadable" }
  }
}

self.onmessage = async ({ data }: MessageEvent<File[]>) => {
  const results: Capture[] = []
  for (const file of data) results.push(await read(file))
  self.postMessage(results)
}
