import { JsonModelEditor } from "@workspace/ui/components/tool/json-model-editor"
import hljs from "highlight.js/lib/core"
import kotlin from "highlight.js/lib/languages/kotlin"
import { generate, readSample, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
hljs.registerLanguage("kotlin", kotlin)
export type Messages = typeof english

const highlight = (code: string) =>
  hljs.highlight(code, { language: "kotlin" }).value
export default function JsonToKotlin({ messages }: { messages: Messages }) {
  return (
    <JsonModelEditor
      messages={messages}
      readSample={readSample}
      generate={generate}
      maxBytes={maxBytes}
      highlight={highlight}
      filename={(name) => name + ".kt"}
    />
  )
}
