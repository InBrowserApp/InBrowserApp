import { useId, useRef, useState } from "react"

import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Input } from "@workspace/ui/components/ui/input"
import { Check, FileText, TriangleAlert } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { mmPerInch, pageFindings } from "./measurements"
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
  const requestId = useRef(0)
  const id = useId()
  const [pdf, setPdf] = useState<LoadedPdf>()
  const [pending, setPending] = useState("")
  const [error, setError] = useState("")
  const [unit, setUnit] = useState<Unit>("mm")
  const [minimumInput, setMinimumInput] = useState("3")
  const [selectedPage, selectPage] = useState(1)
  const [reviewOnly, setReviewOnly] = useState(false)

  async function read(
    name: string,
    bytes: () => Promise<ArrayBuffer | Uint8Array>
  ) {
    const run = ++requestId.current
    setPending(name)
    setError("")
    try {
      const { inspectPdf } = await import("./pdf")
      const pages = await inspectPdf(await bytes())
      if (run !== requestId.current) return
      setPdf({ name, pages })
      selectPage(1)
      setReviewOnly(false)
    } catch (cause) {
      if (run !== requestId.current) return
      setError(
        cause instanceof Error && cause.name === "EncryptedPDFError"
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

  const rows = (pdf?.pages ?? []).map((page) => ({
    page,
    findings: pageFindings(page, pdf?.pages[0]?.boxes?.TrimBox, minimum),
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
          onClick: () =>
            void read(messages.exampleFile, async () =>
              (await import("./pdf")).createExamplePdf()
            ),
        }}
        onFile={(file) => void read(file.name, () => file.arrayBuffer())}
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
              <label
                htmlFor={`${id}-minimum`}
                className="grid gap-1.5 text-sm font-medium"
              >
                {messages.minimum}
                <div className="flex items-center gap-2">
                  <Input
                    id={`${id}-minimum`}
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
                  <bdi className="font-normal text-muted-foreground">
                    {unit}
                  </bdi>
                </div>
              </label>
              <label
                htmlFor={`${id}-unit`}
                className="grid gap-1.5 text-sm font-medium"
              >
                {messages.units}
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
                        String(Number((minimum / nextScale).toFixed(6)))
                      )
                    }
                  }}
                >
                  <option value="mm">{messages.millimeters}</option>
                  <option value="in">{messages.inches}</option>
                </select>
              </label>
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
                              aria-label={findings
                                .map((key) => messages[key])
                                .join(" ")}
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
