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
      type: "text/x-moz-place",
      title: "MDN",
      uri: "https://developer.mozilla.org/",
    }
    const folder = {
      type: "text/x-moz-place-container",
      title: m.sampleFolder,
      children: [
        mdn,
        {
          type: "text/x-moz-place-container",
          title: m.sampleChild,
          children: [
            {
              type: "text/x-moz-place",
              title: "W3C",
              uri: "https://www.w3.org/",
            },
            mdn,
          ],
        },
      ],
    }
    return new File(
      [
        JSON.stringify({
          root: "placesRoot",
          type: "text/x-moz-place-container",
          children: [folder],
        }),
      ],
      "bookmarks.json"
    )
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
      accept=".json,.jsonlz4"
      formats="JSONLZ4 · JSON · 20 MiB"
    />
  )
}
