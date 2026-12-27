import { parse } from "exifr"
import { capture, type Capture } from "./core/names"

const options = {
  pick: ["DateTimeOriginal"],
  reviveValues: false,
  translateValues: false,
  silentErrors: false,
}

async function readTags(
  file: File
): Promise<Record<string, unknown> | undefined> {
  try {
    return await parse(file, options)
  } catch (error) {
    // exifr 7 ignores the HEIC item base offset used by libheif. Its trailing
    // EXIF item has a four-byte TIFF offset followed by the Exif identifier.
    if ((await file.slice(4, 12).text()) !== "ftypheic") throw error
    const tail = await file.slice(-256 * 1024).arrayBuffer()
    const marker = "\x00\x00\x00\x06Exif\x00\x00"
    const data = new TextDecoder("latin1").decode(tail)
    const offset = data.lastIndexOf(marker)
    if (offset < 0) throw error
    const start = offset + marker.length
    const tiff = data.slice(start, start + 4)
    if (tiff !== "MM\x00*" && tiff !== "II*\x00") throw error
    return parse(tail.slice(start), options)
  }
}

async function read(file: File): Promise<Capture> {
  if (!/\.(?:jpe?g|heic|png|tiff?)$/i.test(file.name))
    return { error: "unreadable" }
  try {
    const tags = await readTags(file)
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
