import DocumentEditor, {
  type Messages as DocumentMessages,
} from "@tool/invoice-receipt-generator/editor"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PurchaseOrderGenerator({
  lang,
  messages,
  common,
}: {
  lang: string
  messages: Messages
  common: DocumentMessages
}) {
  return (
    <DocumentEditor
      lang={lang}
      messages={{ ...common, ...messages, invoice: messages.title }}
      order={messages}
    />
  )
}
