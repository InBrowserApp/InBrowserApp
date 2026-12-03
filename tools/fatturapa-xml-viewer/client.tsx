import { useRef, useState } from "react"
import { createPortal } from "react-dom"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer, ReceiptText } from "@workspace/ui/icons"
import { exampleXml } from "./example"
import { InvoicePaper } from "./paper"
import type { InvoiceFile } from "./core/invoice"
import type { Messages } from "./types"
import "./print.css"

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const revision = useRef(0)
  const [source, setSource] = useState<{ name: string; file: InvoiceFile }>()
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<"reading" | "invalid" | "unsupported">()

  async function open(file: File) {
    const request = ++revision.current
    if (/\.p7m$/i.test(file.name)) {
      setStatus("unsupported")
      return
    }
    setStatus("reading")
    try {
      const { openInvoice } = await import("./read")
      const parsed = await openInvoice(file)
      if (request !== revision.current) return
      if (!parsed) {
        setStatus("unsupported")
        return
      }
      setSource({ name: file.name, file: parsed })
      setIndex(0)
      setStatus(undefined)
    } catch {
      if (request === revision.current) setStatus("invalid")
    }
  }

  const invoice = source?.file.documents[index]
  const paper = source && invoice && (
    <InvoicePaper
      file={source.file}
      invoice={invoice}
      lang={lang}
      messages={m}
    />
  )

  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept=".xml,application/xml,text/xml"
        formats=".xml"
        icon={ReceiptText}
        labels={m}
        compactName
        example={{
          label: m.example,
          onClick: () =>
            void open(
              new File([exampleXml], "fatturapa-example.xml", {
                type: "application/xml",
              })
            ),
        }}
        onFile={(file) => void open(file)}
      />
      {status && (
        <p
          role={status === "reading" ? "status" : "alert"}
          className={
            status === "reading"
              ? "text-sm text-muted-foreground"
              : "text-sm text-destructive"
          }
        >
          {m[status]}
        </p>
      )}
      {source && paper && (
        <>
          <div className="flex flex-wrap items-end justify-end gap-3">
            {source.file.documents.length > 1 && (
              <label className="me-auto grid w-full min-w-0 gap-1.5 text-sm font-medium sm:w-auto sm:min-w-60">
                {m.chooseDocument}
                <select
                  className="min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 sm:min-h-9"
                  value={index}
                  onChange={(event) =>
                    setIndex(Number(event.currentTarget.value))
                  }
                >
                  {source.file.documents.map((item, position) => (
                    <option key={position} value={position} dir="auto">
                      {item.number} · {item.date}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <Button
              type="button"
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              disabled={status === "reading"}
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" /> {m.print}
            </Button>
          </div>
          {paper}
          {createPortal(
            <div className="fatturapa-print">{paper}</div>,
            document.body
          )}
        </>
      )}
    </div>
  )
}
