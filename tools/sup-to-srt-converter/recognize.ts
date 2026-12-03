import { isChinese } from "@workspace/ocr-models/languages"
import { withOcrWorker } from "@workspace/ocr-models/worker"
import type { Language } from "@workspace/ocr-models/languages"

import { paintSubtitle } from "./bitmap"
import type { SubtitleTrack, Timing } from "./pgs"

type Update = {
  position: number
  text: string
}

export async function recognize(
  track: SubtitleTrack,
  pending: ReadonlyArray<{ position: number; cue: Timing }>,
  language: Language,
  signal: AbortSignal,
  onStart: (position: number) => void,
  onText: (update: Update) => void
) {
  await withOcrWorker(
    language,
    false,
    signal,
    () => {},
    async (worker) => {
      const input = document.createElement("canvas")
      for (const { position, cue } of pending) {
        signal.throwIfAborted()
        onStart(position)
        const image = track.image(cue.index)
        if (!image) continue
        paintSubtitle(input, image, 12)
        const { data } = await worker.recognize(input)
        signal.throwIfAborted()
        const text = data.text.trim()
        onText({
          position,
          text: isChinese(language)
            ? text.replace(/(\p{Script=Han}) (?=\p{Script=Han})/gu, "$1")
            : text,
        })
      }
    }
  )
}
