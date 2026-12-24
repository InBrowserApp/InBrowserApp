import ImageEditor from "@tool/image-sharpener/editor"
import { blurRows } from "./core/blur"
import type english from "./messages/en.json"
export type Messages = typeof english
const blur = {
  initial: 12,
  max: 64,
  step: 1,
  suffix: "-blurred",
  prepare: blurRows,
  format: (radius: number, lang: string) =>
    new Intl.NumberFormat(lang).format(radius) + " px",
}
export default function BlurImage({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return <ImageEditor lang={lang} messages={messages} filter={blur} />
}
