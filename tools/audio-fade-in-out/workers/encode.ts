import { encodeWav } from "@workspace/pcm-audio"
import { shortAudioRate } from "@workspace/pcm-audio/decode"
import { applyFades, type Request } from "../core/fade"
self.onmessage = ({ data }: MessageEvent<Request>) => {
  applyFades(data)
  self.postMessage(
    new Blob([encodeWav(data.channels, shortAudioRate, 0)], {
      type: "audio/wav",
    })
  )
}
