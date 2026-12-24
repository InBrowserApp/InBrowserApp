import ImageEditor from "@tool/image-sharpener/editor"
import { opacityRows } from "./core/opacity"
import type english from "./messages/en.json"
export type Messages = typeof english

const opacity = {
  initial: 50,
  neutral: 100,
  max: 100,
  step: 1,
  suffix: "-opacity",
  prepare: opacityRows,
  format: (amount: number, lang: string) =>
    new Intl.NumberFormat(lang, { style: "percent" }).format(amount / 100),
}

export default function ImageOpacity({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return (
    <div className="[&_canvas]:bg-[repeating-conic-gradient(#d4d4d8_0%_25%,#f4f4f5_0%_50%)] [&_canvas]:bg-size-[20px_20px] dark:[&_canvas]:bg-[repeating-conic-gradient(#3f3f46_0%_25%,#27272a_0%_50%)]">
      <ImageEditor lang={lang} messages={messages} filter={opacity} />
    </div>
  )
}
