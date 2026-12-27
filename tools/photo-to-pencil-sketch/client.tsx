import ImageEditor from "@tool/image-sharpener/editor"
import { sketchRows } from "./core/sketch"
import type english from "./messages/en.json"
export type Messages = typeof english

const sketch = {
  initial: 60,
  min: 10,
  max: 100,
  step: 5,
  suffix: "-sketch",
  prepare: sketchRows,
  format: (amount: number, lang: string) =>
    new Intl.NumberFormat(lang, { style: "percent" }).format(amount / 100),
}

export default function PhotoToPencilSketch({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return <ImageEditor lang={lang} messages={messages} filter={sketch} />
}
