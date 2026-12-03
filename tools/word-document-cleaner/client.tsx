import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, Download, FileText, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { categories, type Findings } from "./word-xml"
import type { inspectDocx } from "./docx"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Inspection = Awaited<ReturnType<typeof inspectDocx>>
type Source = { file: File } & (
  | { status: "checking" | "invalid" }
  | {
      status: "ready"
      inspection: Inspection
      choices: Findings
      download?: "preparing" | "ready" | "error"
    }
)

export default function WordDocumentCleaner({
  messages: m,
}: {
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const selection = useRef(0)
  const optionId = useId()
  const ready = source?.status === "ready" ? source : undefined
  const download = ready?.download
  const preparing = download === "preparing"
  const hasSelection = ready && Object.values(ready.choices).some(Boolean)

  async function select(file: File) {
    const id = ++selection.current
    setSource({ file, status: "checking" })
    try {
      const { inspectDocx } = await import("./docx")
      const inspection = await inspectDocx(file)
      if (id === selection.current) {
        setSource({
          file,
          status: "ready",
          inspection,
          choices: inspection.findings,
        })
      }
    } catch {
      if (id === selection.current) setSource({ file, status: "invalid" })
    }
  }

  async function exportCopy() {
    if (!ready || preparing) return
    const id = selection.current
    setSource({ ...ready, download: "preparing" })
    try {
      const blob = await ready.inspection.clean(ready.choices)
      if (id !== selection.current) return
      const suffix = hasSelection ? "-cleaned.docx" : "-copy.docx"
      downloadBlob(blob, ready.file.name.replace(/\.docx$/i, suffix))
      setSource({ ...ready, download: "ready" })
    } catch {
      if (id === selection.current) setSource({ ...ready, download: "error" })
    }
  }

  const hints = {
    comments: "",
    revisions: m.acceptChanges,
    properties: m.propertyExamples,
  }

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        formats="DOCX"
        icon={FileText}
        labels={m}
        onFile={(file) => void select(file)}
      />

      <p
        role="status"
        className={
          source?.status === "checking"
            ? "text-sm text-muted-foreground"
            : "sr-only"
        }
      >
        {source?.status === "checking"
          ? m.inspecting
          : source?.status === "ready"
            ? m.inspection
            : ""}
      </p>

      {source?.status === "invalid" && (
        <Alert variant="destructive">
          <AlertDescription>{m.invalidFile}</AlertDescription>
        </Alert>
      )}

      {ready && (
        <ToolPanelCard>
          <ToolPanelCardContent>
            <fieldset className="min-w-0" disabled={preparing}>
              <legend className="mb-3 text-base font-semibold">
                {m.inspection}
              </legend>
              <div className="divide-y rounded-lg border">
                {categories.map((category) => {
                  const found = ready.inspection.findings[category]
                  const nameId = `${optionId}-${category}`
                  const statusId = `${nameId}-status`
                  const hintId = `${nameId}-hint`
                  const hint = found && hints[category]
                  return (
                    <label
                      key={category}
                      className="flex min-h-14 items-start gap-3 px-3 py-3.5 has-enabled:cursor-pointer has-enabled:hover:bg-muted/40 sm:px-4"
                    >
                      <input
                        type="checkbox"
                        className="mt-0.5 size-4 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        aria-labelledby={nameId}
                        aria-describedby={
                          hint ? `${statusId} ${hintId}` : statusId
                        }
                        checked={ready.choices[category]}
                        disabled={!found}
                        onChange={(event) =>
                          setSource({
                            ...ready,
                            choices: {
                              ...ready.choices,
                              [category]: event.currentTarget.checked,
                            },
                            download: undefined,
                          })
                        }
                      />
                      <span className="grid min-w-0 flex-1 gap-1">
                        <span
                          id={nameId}
                          className="text-sm font-medium wrap-anywhere"
                        >
                          {m[category]}
                        </span>
                        {hint && (
                          <span
                            id={hintId}
                            className="text-xs leading-5 text-muted-foreground"
                          >
                            {hint}
                          </span>
                        )}
                      </span>
                      <span
                        id={statusId}
                        className="max-w-[36%] text-end text-xs leading-5 wrap-anywhere text-muted-foreground"
                      >
                        {found ? m.found : m.notFound}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          </ToolPanelCardContent>

          <ToolPanelCardFooter className="flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
            <div
              role="status"
              className={
                download === "ready"
                  ? "text-sm text-muted-foreground"
                  : "sr-only"
              }
            >
              {download === "ready" && (
                <span className="flex items-center gap-2">
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                  {m.downloadReady}
                </span>
              )}
            </div>
            <Button
              type="button"
              className="min-h-11 whitespace-normal aria-disabled:pointer-events-none aria-disabled:opacity-50 sm:ms-auto"
              aria-disabled={preparing}
              onClick={() => void exportCopy()}
            >
              {preparing ? (
                <LoaderCircle
                  data-icon="inline-start"
                  className="motion-safe:animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Download data-icon="inline-start" aria-hidden="true" />
              )}
              {preparing ? m.preparing : hasSelection ? m.cleanCopy : m.copy}
            </Button>
          </ToolPanelCardFooter>
        </ToolPanelCard>
      )}

      {download === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m.exportError}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
