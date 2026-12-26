import { snakeCase } from "@workspace/json-model"
import { JsonModelEditor } from "@workspace/ui/components/tool/json-model-editor"
import hljs from "highlight.js/lib/core"
import dart from "highlight.js/lib/languages/dart"
import { generate, readSample, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
hljs.registerLanguage("dart", dart)
export type Messages = typeof english

const highlight = (code: string) =>
  hljs.highlight(code, { language: "dart" }).value
export default function JsonToDart({ messages }: { messages: Messages }) {
  return (
    <JsonModelEditor
      messages={messages}
      readSample={readSample}
      generate={generate}
      maxBytes={maxBytes}
      highlight={highlight}
      filename={(name) => snakeCase(name) + ".dart"}
    />
  )
}
