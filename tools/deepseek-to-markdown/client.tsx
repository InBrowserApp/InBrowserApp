import { ChatMarkdown } from "@workspace/ui/components/tool/chat-markdown"
import type Messages from "./messages/en.json"

export default function Client(props: {
  messages: typeof Messages
  lang: string
}) {
  return (
    <ChatMarkdown
      {...props}
      multiple={false}
      archiveName="deepseek-notes.zip"
      createWorker={() =>
        new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
      }
    />
  )
}
