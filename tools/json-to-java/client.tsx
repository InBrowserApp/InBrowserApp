import { JsonModelEditor } from "@workspace/ui/components/tool/json-model-editor"
import hljs from "highlight.js/lib/core"
import java from "highlight.js/lib/languages/java"
import { generate, readSample, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
hljs.registerLanguage("java", java)
export type Messages = typeof english

const highlight = (code: string) =>
  hljs.highlight(code, { language: "java" }).value
export default function JsonToJava({ messages }: { messages: Messages }) {
  return (
    <JsonModelEditor
      messages={messages}
      readSample={readSample}
      generate={generate}
      maxBytes={maxBytes}
      highlight={highlight}
      filename={(name) => name + ".java"}
    />
  )
}
