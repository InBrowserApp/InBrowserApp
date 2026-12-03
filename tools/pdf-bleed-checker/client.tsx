import { useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, FileText, TriangleAlert } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { EncryptedPrintPdfError, mmPerInch, pageFindings } from "./measurements"
import { PagePreview } from "./preview"

import type { CheckedPage, Rectangle } from "./measurements"
import type Messages from "./messages/en.json"

const pdfAccept = "application/pdf,.pdf"
type Unit = "mm" | "in"

type LoadedPdf = {
  name: string
  pages: CheckedPage[]
}

export default function PdfBleedChecker({
  messages,
  language,
}: {
  messages: typeof Messages
  language: string
}) {
  const id = useId()
  const requestId = useRef(0)
  const [pdf, setPdf] = useState<LoadedPdf>()
  const [pending, setPending] = useState("")
  const [error, setError] = useState("")
  const [unit, setUnit] = useState<Unit>("mm")
  const [minimumInput, setMinimumInput] = useState("3")
  const [selectedPage, selectPage] = useState(1)
  const [reviewOnly, setReviewOnly] = useState(false)

  async function read(file?: File) {
    const run = ++requestId.current
    const name = file?.name ?? messages.exampleFile
    setPending(name)
    setError("")
    try {
      const { createExamplePdf, inspectPdf } = await import("./pdf")
      const bytes = file ? await file.arrayBuffer() : await createExamplePdf()
      const pages = await inspectPdf(bytes)
      if (run !== requestId.current) return
      setPdf({ name, pages })
      selectPage(1)
      setReviewOnly(false)
    } catch (cause) {
      if (run !== requestId.current) return
      setError(
        cause instanceof EncryptedPrintPdfError
          ? messages.encrypted
          : messages.invalid
      )
    } finally {
      if (run === requestId.current) setPending("")
    }
  }

  const scale = unit === "in" ? mmPerInch : 1
  const minimum = Math.max(0, Number(minimumInput) || 0) * scale
  const digits = unit === "in" ? 4 : 2
  const number = new Intl.NumberFormat(language, {
    maximumFractionDigits: digits,
  })
  const wholeNumber = new Intl.NumberFormat(language)
  const measure = (value: number) => `${number.format(value / scale)} ${unit}`
  const dimension = ({ width, height }: Rectangle) =>
    `${number.format(width / scale)} × ${measure(height)}`

  const pages = pdf?.pages ?? []
  const reference = pages.find(({ boxes }) => boxes !== null)
  const differentSize = messages.differentSize.replace(
    "{page}",
    wholeNumber.format(reference?.number ?? 1)
  )
  const rows = pages.map((page) => ({
    page,
    findings: pageFindings(page, reference?.boxes?.TrimBox, minimum).map(
      (key) => (key === "differentSize" ? differentSize : messages[key])
    ),
  }))
  const flaggedRows = rows.filter(({ findings }) => findings.length > 0)
  const visibleRows = reviewOnly && flaggedRows.length > 0 ? flaggedRows : rows
  const active =
    visibleRows.find(({ page }) => page.number === selectedPage) ??
    visibleRows[0]

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={pending || pdf?.name || ""}
        accept={pdfAccept}
        formats="PDF"
        icon={FileText}
        labels={{
          chooseFile: messages.choosePdf,
          changeFile: messages.replace,
          dropHint: messages.dropHint,
        }}
        example={{
          label: messages.example,
          onClick: () => void read(),
        }}
        onFile={(file) => void read(file)}
      />
      {pending && (
        <p role="status" className="px-1 text-sm text-muted-foreground">
          {messages.reading}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 rounded-lg border p-3 text-sm text-destructive"
        >
          <TriangleAlert aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      )}
      {pdf && !pending && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-end gap-x-4 gap-y-3 border-b pb-4">
              <div className="grid gap-1.5 text-sm font-medium">
                <label htmlFor={`${id}-minimum`}>{messages.minimum}</label>
                <div className="flex items-center gap-2">
                  <Input
                    id={`${id}-minimum`}
                    aria-describedby={`${id}-minimum-unit`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="any"
                    className="w-24"
                    value={minimumInput}
                    onChange={(event) =>
                      setMinimumInput(event.currentTarget.value)
                    }
                    onBlur={() => {
                      if (Number(minimumInput) < 0) setMinimumInput("0")
                    }}
                  />
                  <bdi
                    id={`${id}-minimum-unit`}
                    className="font-normal text-muted-foreground"
                  >
                    {unit}
                  </bdi>
                </div>
              </div>
              <div className="grid gap-1.5 text-sm font-medium">
                <label htmlFor={`${id}-unit`}>{messages.units}</label>
                <select
                  id={`${id}-unit`}
                  className="h-9 min-w-0 rounded-md border border-input bg-background px-2 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={unit}
                  onChange={(event) => {
                    const nextUnit =
                      event.currentTarget.value === "in" ? "in" : "mm"
                    setUnit(nextUnit)
                    if (minimumInput !== "") {
                      const nextScale = nextUnit === "in" ? mmPerInch : 1
                      setMinimumInput(
                        String(Number((minimum / nextScale).toFixed(10)))
                      )
                    }
                  }}
                >
                  <option value="mm">{messages.millimeters}</option>
                  <option value="in">{messages.inches}</option>
                </select>
              </div>
            </div>
            <div className="grid min-w-0 gap-5 md:grid-cols-[minmax(12rem,1fr)_minmax(0,1.35fr)]">
              <div className="grid min-w-0 content-start gap-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h2 className="text-base font-semibold">
                    {messages.pages}{" "}
                    <bdi>({wholeNumber.format(rows.length)})</bdi>
                  </h2>
                  {flaggedRows.length > 0 && (
                    <span className="text-sm text-amber-700 dark:text-amber-400">
                      {messages.reviewCount.replace(
                        "{count}",
                        wholeNumber.format(flaggedRows.length)
                      )}
                    </span>
                  )}
                </div>
                {flaggedRows.length > 0 ? (
                  <label className="flex min-h-8 items-center gap-2 text-sm">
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
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {messages.noFindings}
                  </p>
                )}
                <ul className="max-h-60 overflow-auto rounded-lg border md:max-h-[28rem]">
                  {visibleRows.map(({ page, findings }) => (
                    <li key={page.number} className="border-b last:border-0">
                      <button
                        type="button"
                        aria-pressed={active?.page.number === page.number}
                        className={cn(
                          "flex min-h-12 w-full flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 text-start text-sm outline-none hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                          active?.page.number === page.number &&
                            "bg-muted font-semibold"
                        )}
                        onClick={() => selectPage(page.number)}
                      >
                        <span className="flex flex-1 items-center gap-2">
                          {findings.length > 0 ? (
                            <TriangleAlert
                              className="size-4 shrink-0 text-amber-700 dark:text-amber-400"
                              role="img"
                              aria-label={findings.join(" ")}
                            />
                          ) : (
                            <Check
                              className="size-4 shrink-0 text-muted-foreground"
                              aria-hidden="true"
                            />
                          )}
                          {messages.page} {wholeNumber.format(page.number)}
                        </span>
                        <bdi className="tabular-nums">
                          {page.boxes ? dimension(page.boxes.TrimBox) : "—"}
                        </bdi>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              {active && (
                <section className="grid min-w-0 content-start gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h2 className="text-base font-semibold">
                      {messages.page} {wholeNumber.format(active.page.number)}
                    </h2>
                    {active.page.boxes && (
                      <p className="text-sm text-muted-foreground">
                        {messages.trimSize}{" "}
                        <bdi className="font-medium text-foreground">
                          {dimension(active.page.boxes.TrimBox)}
                        </bdi>
                      </p>
                    )}
                  </div>
                  <PagePreview
                    page={active.page}
                    findings={active.findings}
                    messages={messages}
                    dimension={dimension}
                    measure={measure}
                    minimum={minimum}
                  />
                </section>
              )}
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
