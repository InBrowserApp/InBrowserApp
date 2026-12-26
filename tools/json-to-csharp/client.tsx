import { JsonModelEditor } from "@workspace/ui/components/tool/json-model-editor"
import hljs from "highlight.js/lib/core"
import csharp from "highlight.js/lib/languages/csharp"
import { generate, readSample, maxBytes } from "./core/generate"
import type english from "./messages/en.json"
hljs.registerLanguage("csharp", csharp)
export type Messages = typeof english

const highlight = (code: string) =>
  hljs.highlight(code, { language: "csharp" }).value
export default function JsonToCSharp({ messages }: { messages: Messages }) {
  return (
    <JsonModelEditor
      messages={messages}
      readSample={readSample}
      generate={generate}
      maxBytes={maxBytes}
      highlight={highlight}
      filename={() => "Models.cs"}
    />
  )
}
