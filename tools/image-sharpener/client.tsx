import ImageEditor from "./editor"
import { sharpenRows } from "./core/sharpen"
import type english from "./messages/en.json"
export type Messages = typeof english

const sharpen = {
  initial: 100,
  max: 300,
  step: 5,
  suffix: "-sharpened",
  render: sharpenRows,
  format: (amount: number, lang: string) =>
    new Intl.NumberFormat(lang, { style: "percent" }).format(amount / 100),
}

export default function ImageSharpener({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  return (
    <ImageEditor
      lang={lang}
      messages={{ ...messages, processed: messages.sharpened }}
      filter={sharpen}
    />
  )
}
