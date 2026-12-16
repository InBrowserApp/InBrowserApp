import { TextExtractor } from "@workspace/ui/components/tool/text-extractor"
import { extractUrls } from "./core/extract"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function UrlExtractor(
  props: Readonly<{ lang: string; messages: Messages }>
) {
  return <TextExtractor {...props} extract={extractUrls} filename="urls.txt" />
}
