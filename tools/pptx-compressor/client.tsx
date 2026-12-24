import { OfficeCompressor } from "@workspace/ui/components/tool/office-compressor"
import type English from "./messages/en.json"

export default function Client(props: {
  messages: typeof English
  lang: string
}) {
  return <OfficeCompressor format="pptx" {...props} />
}
