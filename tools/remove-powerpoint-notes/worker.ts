import { removeNotes } from "./core/remove-notes"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await removeNotes(data))
}
