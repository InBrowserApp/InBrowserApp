import { useId, useMemo, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Upload } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cn } from "@workspace/ui/lib/utils"

import {
  example,
  parseMeasurements,
  resultsCsv,
  statusFor,
} from "./measurements"
import { ResultsTable } from "./results-table"

import type Messages from "./messages/en.json"
import type { ResultRow } from "./results-table"

const fileTypes = ".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"

export default function DeltaE2000Calculator({
  messages,
  language,
}: {
  messages: typeof Messages
  language: string
}) {
  const id = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const revision = useRef(0)
  const [source, setSource] = useState("")
  const [toleranceInput, setToleranceInput] = useState("2")
  const [reviewOnly, setReviewOnly] = useState(false)
  const [fileError, setFileError] = useState(false)
  const parsed = useMemo(() => parseMeasurements(source), [source])
  const tolerance = toleranceInput === "" ? NaN : Number(toleranceInput)
  const validTolerance = Number.isFinite(tolerance) && tolerance >= 0
  const number = new Intl.NumberFormat(language)
  const delta = new Intl.NumberFormat(language, {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  })
  const measurements = parsed.kind === "rows" ? parsed.measurements : []
  const rows = measurements.map<ResultRow>((measurement) => ({
    ...measurement,
    status: validTolerance ? statusFor(measurement.delta, tolerance) : null,
  }))
  const flagged = rows.filter(
    ({ status }) => status === "above" || status === "invalidLab"
  )
  const visible = reviewOnly && validTolerance ? flagged : rows

  function updateSource(text: string) {
    revision.current += 1
    setSource(text)
    setFileError(false)
  }

  async function openFile(file: File) {
    const request = ++revision.current
    setFileError(false)
    try {
      const text = await file.text()
      if (request === revision.current) updateSource(text)
    } catch {
      if (request === revision.current) setFileError(true)
    }
  }

  function download() {
    if (!validTolerance) return
    downloadBlob(
      new Blob([resultsCsv(measurements, tolerance)], {
        type: "text/csv;charset=utf-8",
      }),
      "delta-e-2000-results.csv"
    )
  }

  const inputError =
    parsed.kind === "missingColumns"
      ? messages.missingColumns.replace(
          "{columns}",
          `\u2066${parsed.columns.join(", ")}\u2069`
        )
      : parsed.kind === "badRecord"
        ? messages.badRecord.replace("{row}", number.format(parsed.row))
        : parsed.kind === "noRows"
          ? messages.noRows
          : ""

  return (
    <div
      className={cn(
        "grid items-start gap-4",
        rows.length > 0 && "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
      )}
    >
      <ToolPanelCard className="h-fit">
        <ToolPanelCardContent className="gap-3">
          <div className="grid gap-1">
            <label htmlFor={`${id}-source`} className="text-sm font-medium">
              {messages.input}
            </label>
            <p id={`${id}-hint`} className="text-sm text-muted-foreground">
              {messages.inputHint}
            </p>
          </div>
          <Textarea
            id={`${id}-source`}
            aria-describedby={`${id}-hint`}
            dir="ltr"
            spellCheck={false}
            className="min-h-48 w-full resize-y font-mono text-sm"
            value={source}
            onChange={(event) => updateSource(event.currentTarget.value)}
            onDragOver={(event) => {
              if (event.dataTransfer.types.includes("Files"))
                event.preventDefault()
            }}
            onDrop={(event) => {
              const file = event.dataTransfer.files[0]
              if (file) {
                event.preventDefault()
                void openFile(file)
              }
            }}
          />
          <input
            ref={fileInput}
            type="file"
            className="hidden"
            accept={fileTypes}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              if (file) void openFile(file)
              event.currentTarget.value = ""
            }}
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInput.current?.click()}
            >
              <Upload aria-hidden="true" className="size-4 shrink-0" />
              {messages.open}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => updateSource(example)}
            >
              {messages.example}
            </Button>
            {source && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => updateSource("")}
              >
                {messages.clear}
              </Button>
            )}
          </div>
          {(fileError || inputError) && (
            <p role="status" className="text-sm text-destructive">
              {fileError ? messages.fileError : inputError}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>

      {rows.length > 0 && (
        <ToolPanelCard className="h-fit">
          <ToolPanelCardContent className="gap-3">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-sm font-medium">{messages.results}</h2>
              <label className="flex flex-wrap items-center gap-2 text-sm">
                {messages.tolerance}
                <Input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  className="w-24"
                  value={toleranceInput}
                  onChange={(event) =>
                    setToleranceInput(event.currentTarget.value)
                  }
                />
              </label>
            </div>
            {validTolerance ? (
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <p className="text-muted-foreground">
                  {messages.total.replace(
                    "{count}",
                    number.format(rows.length)
                  )}
                  {flagged.length > 0 && (
                    <span className="ms-2 font-medium text-amber-700 dark:text-amber-400">
                      {messages.reviewCount.replace(
                        "{count}",
                        number.format(flagged.length)
                      )}
                    </span>
                  )}
                </p>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 shrink-0 accent-primary"
                    checked={reviewOnly}
                    onChange={(event) =>
                      setReviewOnly(event.currentTarget.checked)
                    }
                  />
                  {messages.reviewOnly}
                </label>
              </div>
            ) : (
              <p role="status" className="text-sm text-destructive">
                {messages.invalidTolerance}
              </p>
            )}
            {visible.length > 0 ? (
              <ResultsTable
                rows={visible}
                messages={messages}
                number={number}
                delta={delta}
              />
            ) : (
              <p className="rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
                {messages.noReview}
              </p>
            )}
            <Button
              type="button"
              variant="outline"
              className="self-start"
              disabled={!validTolerance}
              onClick={download}
            >
              <Download aria-hidden="true" className="size-4 shrink-0" />
              {messages.download}
            </Button>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
