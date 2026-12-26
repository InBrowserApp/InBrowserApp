import ImageEditor from "@tool/image-sharpener/editor"
import { posterizeRows } from "./core/posterize"
import type english from "./messages/en.json"

export type Messages = typeof english

const posterize = {
  min: 2,
  max: 32,
  initial: 4,
  step: 1,
  suffix: "-posterized",
  prepare: posterizeRows,
  format: (levels: number, lang: string) => levels.toLocaleString(lang),
}

export default function PosterizeImage({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return <ImageEditor lang={lang} messages={messages} filter={posterize} />
}
