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
    <div className="[&_canvas]:bg-muted [&_canvas]:bg-[repeating-conic-gradient(color-mix(in_oklab,var(--foreground)_15%,transparent)_0%_25%,transparent_0%_50%)] [&_canvas]:bg-size-[20px_20px]">
      <ImageEditor lang={lang} messages={messages} filter={opacity} />
    </div>
  )
}
