import { JsonLiteralEditor } from "@workspace/ui/components/tool/json-literal-editor"
import { limit, convert } from "./core/convert"
import type Messages from "./messages/en.json"
const example = JSON.stringify(
  { id: "007", active: true, tags: [null, "false"] },
  null,
  2
)
export default function JsonToPythonDict({
  messages,
}: {
  messages: typeof Messages
}) {
  return (
    <JsonLiteralEditor
      messages={messages}
      example={example}
      limit={limit}
      convert={convert}
      filename="data.py"
      fileContent={(code) => "data = " + code + "\n"}
    />
  )
}
