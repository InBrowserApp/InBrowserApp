import type { ToolMeta } from "@workspace/tool-sdk"
import type english from "../messages/en.json"

export type PdfSplitterMessages = {
  readonly [K in keyof typeof english]: string
} & { readonly meta: ToolMeta }
