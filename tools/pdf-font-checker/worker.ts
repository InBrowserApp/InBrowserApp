import { PDFName } from "pdf-lib"
import { inspect } from "./read"

// pdf-lib only decodes uppercase hex. Normalize before it interns names so
// #2b (+) and #232b (literal #2b) stay distinct inside this dedicated worker.
const originalName = PDFName.of
PDFName.of = (name) =>
  originalName(name.replace(/#[0-9a-f]{2}/gi, (escape) => escape.toUpperCase()))

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await inspect(data).catch(() => "failed"))
}
