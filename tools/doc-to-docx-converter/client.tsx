import { OfficeFormatConverter } from "@workspace/ui/components/tool/office-format-converter"
import type English from "./messages/en.json"

export default function Client({ messages }: { messages: typeof English }) {
  return (
    <OfficeFormatConverter
      formats={[{ format: "doc", output: "docx" }]}
      messages={messages}
    />
  )
}
