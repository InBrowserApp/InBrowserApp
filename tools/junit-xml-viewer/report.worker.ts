import { readReport } from "./core/report"
self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await readReport(data))
  } catch {
    self.postMessage({ error: "error" })
  }
}
