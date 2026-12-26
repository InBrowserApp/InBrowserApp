import ImageEditor from "@tool/image-sharpener/editor"
import { cleanRows } from "./core/clean"
import type english from "./messages/en.json"
export type Messages = typeof english

const cleaner = {
  initial: 50,
  sample: new URL("./assets/receipt.jpg", import.meta.url),
  neutral: -1,
  max: 100,
  step: 1,
  suffix: "-cleaned",
  prepare: cleanRows,
  format: (amount: number, lang: string) =>
    new Intl.NumberFormat(lang, { style: "percent" }).format(amount / 100),
}

export default function DocumentScanCleaner({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return <ImageEditor lang={lang} messages={messages} filter={cleaner} />
}
