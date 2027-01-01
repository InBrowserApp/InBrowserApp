import { BookmarkConverter } from "@workspace/ui/components/tool/bookmark-converter"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  function example() {
    const mdn = { title: "MDN", url: "https://developer.mozilla.org/" }
    const w3c = { title: "W3C", url: "https://www.w3.org/" }
    const windows = [
      { tabs: [{ entries: [mdn, w3c], index: 1 }, { entries: [w3c] }] },
      { tabs: [{ entries: [mdn] }] },
    ]
    return new File([JSON.stringify({ windows })], "sessionstore.json")
  }
  return (
    <BookmarkConverter
      lang={lang}
      messages={m}
      example={example}
      worker={() =>
        new Worker(new URL("./convert.worker.ts", import.meta.url), {
          type: "module",
        })
      }
      accept=".jsonlz4,.baklz4,.json"
      formats="JSONLZ4 · BAKLZ4 · JSON · 32 MiB"
    />
  )
}
