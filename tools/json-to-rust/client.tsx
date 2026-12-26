import { JsonModelEditor } from "@workspace/ui/components/tool/json-model-editor"
import hljs from "highlight.js/lib/core"
import rust from "highlight.js/lib/languages/rust"
import { generate, readSample, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
hljs.registerLanguage("rust", rust)
export type Messages = typeof english

const highlight = (code: string) =>
  hljs.highlight(code, { language: "rust" }).value
export default function JsonToRust({ messages }: { messages: Messages }) {
  return (
    <JsonModelEditor
      messages={messages}
      readSample={readSample}
      generate={generate}
      maxBytes={maxBytes}
      highlight={highlight}
      filename={(name) => name + ".rs"}
    />
  )
}
