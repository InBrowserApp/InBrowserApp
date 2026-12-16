import { MarkupToText } from "@workspace/ui/components/tool/markup-to-text"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function MarkdownToTextConverter({
  messages,
}: {
  messages: Messages
}) {
  return (
    <MarkupToText
      messages={messages}
      accept=".md,.markdown,.mdown,.txt,text/markdown,text/plain"
      createWorker={() =>
        new Worker(new URL("./convert.worker.ts", import.meta.url), {
          type: "module",
        })
      }
    />
  )
}
