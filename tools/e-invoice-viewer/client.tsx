import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ReceiptText } from "@workspace/ui/icons"
import { exampleXml } from "@workspace/e-invoice/example"
import { InvoiceView } from "./invoice-view"
import { openInvoice } from "@workspace/e-invoice"
import type English from "./messages/en.json"

type State = { file: File; result?: Awaited<ReturnType<typeof openInvoice>> }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof English
}) {
  const [state, setState] = useState<State>()
  const pending = useRef<AbortController | undefined>(undefined)
  useEffect(() => () => pending.current?.abort(), [])

  async function select(file: File) {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    setState({ file })
    const result = await openInvoice(file, controller.signal)
    if (!controller.signal.aborted) setState({ file, result })
  }

  const result = state?.result
  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={state?.file.name ?? ""}
        compactName
        accept=".xml,.pdf,application/xml,text/xml,application/pdf"
        formats={m.formats}
        icon={ReceiptText}
        labels={m}
        example={{
          label: m.example,
          onClick: () =>
            select(
              new File([exampleXml], "xrechnung-example.xml", {
                type: "application/xml",
              })
            ),
        }}
        onFile={select}
      />
      <div
        role="status"
        className={
          state && !result
            ? "flex items-center gap-2 text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {state && !result && (
          <>
            <Spinner aria-hidden="true" />
            {m.reading}
          </>
        )}
        {result &&
          "invoice" in result &&
          (result.invoice.creditNote ? m.creditNote : m.invoice)}
      </div>
      {result && "error" in result && (
        <Alert variant="destructive">
          <AlertDescription>{m[result.error]}</AlertDescription>
        </Alert>
      )}
      {result && "invoice" in result && (
        <InvoiceView {...result} lang={lang} messages={m} />
      )}
    </div>
  )
}
