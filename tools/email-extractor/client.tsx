import { TextExtractor } from "@workspace/ui/components/tool/text-extractor"
import { extractEmails, emailKey } from "./core/extract"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function EmailExtractor(
  props: Readonly<{ lang: string; messages: Messages }>
) {
  return (
    <TextExtractor
      {...props}
      extract={extractEmails}
      filename="emails.txt"
      matchKey={emailKey}
    />
  )
}
