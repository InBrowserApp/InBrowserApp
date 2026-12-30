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
    const mdn = {
      type: "url",
      name: "MDN",
      url: "https://developer.mozilla.org/",
    }
    const roots = {
      bookmark_bar: {
        type: "folder",
        name: m.sampleFolder,
        children: [
          mdn,
          {
            type: "folder",
            name: m.sampleChild,
            children: [
              { type: "url", name: "W3C", url: "https://www.w3.org/" },
              mdn,
            ],
          },
        ],
      },
    }
    return new File([JSON.stringify({ roots })], "Bookmarks.bak")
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
      accept=""
      formats="JSON · UTF-8 · 20 MiB"
    />
  )
}
