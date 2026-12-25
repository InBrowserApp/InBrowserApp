import ImageEditor from "@tool/image-sharpener/editor"
import { ditherRows } from "./core/dither"
import type english from "./messages/en.json"
export type Messages = typeof english

const dither = {
  initial: 100,
  // Even at zero strength the output is thresholded, never the original.
  neutral: -1,
  max: 100,
  step: 1,
  suffix: "-dithered",
  prepare: ditherRows,
  format: (amount: number, lang: string) =>
    new Intl.NumberFormat(lang, { style: "percent" }).format(amount / 100),
}

export default function ImageDithering({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return <ImageEditor lang={lang} messages={messages} filter={dither} />
}
