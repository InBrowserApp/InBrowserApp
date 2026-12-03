import { useEffect, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Download, FileText, LoaderCircle, Printer } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { buildLayout, defaults } from "./core/layout"
import { AssemblyPreview } from "./preview"
import { PrintSettings } from "./settings"
import { createTilerWorker, requestWorker } from "./worker-client"

import type { Size } from "./core/layout"
import type { Messages } from "./messages"

type Source = { file: File; pages: Size[] }

export default function PdfTilerClient({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const worker = useRef<Worker | null>(null)
  const [source, setSource] = useState<Source | null>(null)
  const [settings, setSettings] = useState(defaults)
  const [pageIndex, setPageIndex] = useState(0)
  const [busy, setBusy] = useState<"loading" | "generating" | null>(null)
  const [error, setError] = useState<keyof Messages | null>(null)

  useEffect(() => () => worker.current?.terminate(), [])

  const layout = source && buildLayout(source.pages, settings)
  const valid = layout && "sheet" in layout ? layout : null
  const layoutError =
    layout && "error" in layout ? messages[layout.error] : null

  async function pick(file: File) {
    if (busy) return
    setBusy("loading")
    setError(null)
    let next: Worker | undefined
    try {
      next = createTilerWorker()
      const result = await requestWorker(next, { file })
      if ("pages" in result) {
        worker.current?.terminate()
        worker.current = next
        setSource({ file, pages: result.pages })
        setPageIndex(0)
      } else {
        setError("invalidPdf")
      }
    } catch {
      setError("invalidPdf")
    } finally {
      if (next !== worker.current) next?.terminate()
      setBusy(null)
    }
  }

  async function download() {
    if (!source || !worker.current || !valid) return
    setBusy("generating")
    setError(null)
    try {
      const result = await requestWorker(worker.current, { settings })
      if ("pdf" in result) {
        downloadBlob(
          result.pdf,
          `${source.file.name.replace(/\.pdf$/i, "")}-print.pdf`
        )
      } else {
        setError("error" in result ? result.error : "failed")
      }
    } catch {
      setError("failed")
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <fieldset className="min-w-0" disabled={!!busy}>
        <FileDropPicker
          name={source?.file.name ?? ""}
          compactName
          accept="application/pdf,.pdf"
          formats="PDF"
          icon={FileText}
          labels={{
            chooseFile: messages.choosePdf,
            changeFile: messages.changePdf,
            dropHint: messages.dropPdf,
          }}
          onFile={(file) => void pick(file)}
        />
      </fieldset>
      {busy === "loading" && (
        <p className="text-sm text-muted-foreground" role="status">
          {messages.loading}
        </p>
      )}
      {error && (
        <p
          className="rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          role="alert"
        >
          {messages[error]}
        </p>
      )}
      {source && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(17rem,0.75fr)_minmax(0,1.25fr)]">
          <PrintSettings
            messages={messages}
            settings={settings}
            disabled={!!busy}
            error={layoutError}
            onChange={(next) => {
              setSettings(next)
              setError(null)
            }}
          />
          <Card>
            <CardContent className="grid gap-4">
              <AssemblyPreview
                file={source.file}
                pages={source.pages}
                layout={valid}
                pageIndex={pageIndex}
                onPageChange={setPageIndex}
                messages={messages}
                lang={lang}
              />
              <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center">
                <p className="flex min-w-0 flex-1 items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <Printer
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  <span>
                    {messages.printTip}
                    {settings.calibration && ` ${messages.testTip}`}
                  </span>
                </p>
                <Button
                  type="button"
                  disabled={!valid || !!busy}
                  onClick={() => void download()}
                  className="h-auto min-h-9 whitespace-normal"
                >
                  {busy === "generating" ? (
                    <LoaderCircle
                      data-icon="inline-start"
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Download data-icon="inline-start" aria-hidden="true" />
                  )}
                  {busy === "generating"
                    ? messages.generating
                    : messages.download}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
