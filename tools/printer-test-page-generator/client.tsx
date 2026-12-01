import { useEffect, useId, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import PrintPreview from "./print-preview"

import type { Paper, PrintMode } from "./core/test-page"
import type English from "./messages/en.json"

const selectClass =
  "min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"

type Settings = {
  paper: Paper
  mode: PrintMode
}

type Result = {
  settings: Settings
  title: string
  bytes: Uint8Array<ArrayBuffer> | null
}

export default function PrinterTestPageGenerator({
  title,
  messages: m,
}: {
  title: string
  messages: typeof English
}) {
  const id = useId()
  const [hydrated, setHydrated] = useState(false)
  const [settings, setSettings] = useState<Settings>({
    paper: "a4",
    mode: "color",
  })
  const [result, setResult] = useState<Result>()
  const { paper, mode } = settings
  // Returning to the same settings still starts a new generation.
  const bytes =
    result?.settings === settings && result.title === title
      ? result.bytes
      : undefined

  useEffect(() => setHydrated(true), [])

  useEffect(() => {
    let active = true

    async function generate() {
      try {
        const { createTestPage } = await import("./core/test-page")
        if (!active) return
        const bytes = await createTestPage(settings.paper, settings.mode, title)
        if (active) setResult({ settings, title, bytes })
      } catch {
        if (active) setResult({ settings, title, bytes: null })
      }
    }

    void generate()
    return () => {
      active = false
    }
  }, [settings, title])

  function download() {
    if (!bytes) return
    downloadBlob(
      new Blob([bytes], { type: "application/pdf" }),
      `printer-test-page-${paper}-${mode}.pdf`
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
      <ToolPanelCard className="h-auto">
        <ToolPanelCardContent className="gap-4">
          <fieldset
            disabled={!hydrated}
            className="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-1"
          >
            <div className="min-w-0 space-y-1.5">
              <Label htmlFor={`${id}-paper`}>{m.paper}</Label>
              <select
                id={`${id}-paper`}
                className={selectClass}
                value={paper}
                onChange={(event) => {
                  const next = event.currentTarget.value as Paper
                  setSettings((previous) => ({ ...previous, paper: next }))
                }}
              >
                <option value="a4">A4</option>
                <option value="letter">{m.letter}</option>
              </select>
            </div>
            <div className="min-w-0 space-y-1.5">
              <Label htmlFor={`${id}-mode`}>{m.mode}</Label>
              <select
                id={`${id}-mode`}
                className={selectClass}
                value={mode}
                onChange={(event) => {
                  const next = event.currentTarget.value as PrintMode
                  setSettings((previous) => ({ ...previous, mode: next }))
                }}
              >
                <option value="color">{m.color}</option>
                <option value="grayscale">{m.grayscale}</option>
              </select>
            </div>
          </fieldset>
          {bytes === null ? (
            <div className="space-y-2">
              <p role="alert" className="text-sm text-destructive">
                {m.generationFailed}
              </p>
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() => setSettings((previous) => ({ ...previous }))}
              >
                {m.retry}
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              className="h-auto min-h-11 w-fit max-w-full text-start whitespace-normal"
              disabled={!bytes}
              onClick={download}
            >
              <Download aria-hidden="true" data-icon="inline-start" />
              {m.download}
            </Button>
          )}
          <p className="text-sm text-muted-foreground">{m.printHint}</p>
        </ToolPanelCardContent>
      </ToolPanelCard>
      <div className="flex min-h-32 items-center justify-center rounded-xl border bg-muted/30 p-3 sm:p-4">
        {bytes ? (
          <PrintPreview bytes={bytes} messages={m} />
        ) : (
          bytes === undefined && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.preparing}
            </p>
          )
        )}
      </div>
    </div>
  )
}
