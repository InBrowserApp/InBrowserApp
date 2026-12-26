import { JsonModelEditor } from "@workspace/ui/components/tool/json-model-editor"
import hljs from "highlight.js/lib/core"
import swift from "highlight.js/lib/languages/swift"
import { generate, readSample, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
hljs.registerLanguage("swift", swift)
export type Messages = typeof english

const highlight = (code: string) =>
  hljs.highlight(code, { language: "swift" }).value
export default function JsonToSwift({ messages }: { messages: Messages }) {
  return (
    <JsonModelEditor
      messages={messages}
      readSample={readSample}
      generate={generate}
      maxBytes={maxBytes}
      highlight={highlight}
      filename={(name) => name + ".swift"}
    />
  )
}
