import { useId, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { paperSizes, printLayout } from "./dieline"

import type { Paper, PrintLayout } from "./dieline"
import type Messages from "./messages/en.json"

const fields = ["width", "depth", "height"] as const

function DielinePreview({
  layout,
  label,
}: {
  layout: PrintLayout
  label: string
}) {
  const points = (items: readonly (readonly [number, number])[]) =>
    items.map(([x, y]) => `${x},${y}`).join(" ")
  const line = ([[x1, y1], [x2, y2]]: PrintLayout["ruler"]) => ({
    x1,
    y1,
    x2,
    y2,
  })

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${layout.page.join(" ")}`}
      className="mx-auto max-h-[34rem] w-full rounded-sm drop-shadow-sm"
    >
      <rect width={layout.page[0]} height={layout.page[1]} fill="white" />
      <polygon points={points(layout.glueTab)} fill="#e4e4e7" />
      <g fill="none">
        <polygon
          points={points(layout.outline)}
          stroke="#18181b"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        {layout.folds.map((segment, index) => (
          <line
            key={index}
            {...line(segment)}
            stroke="#2563eb"
            strokeDasharray="4 3"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {[layout.ruler, ...layout.rulerTicks].map((segment, index) => (
          <line
            key={index}
            {...line(segment)}
            stroke="#18181b"
            strokeWidth="0.2"
          />
        ))}
      </g>
      <text
        x={layout.rulerLabel[0]}
        y={layout.rulerLabel[1]}
        fontSize="3"
        textAnchor="middle"
        fill="#18181b"
      >
        50 mm
      </text>
    </svg>
  )
}

export default function TuckEndBoxDieline({
  language,
  messages,
}: {
  language: string
  messages: typeof Messages
}) {
  const paperId = useId()
  const [values, setValues] = useState({
    width: "50",
    depth: "25",
    height: "80",
  })
  const [paper, setPaper] = useState<Paper>("A4")
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const layout = printLayout(
    Number(values.width),
    Number(values.depth),
    Number(values.height),
    paper
  )
  const number = new Intl.NumberFormat(language, { maximumFractionDigits: 2 })
  const dimensions = (size: readonly number[]) =>
    `${size.map((value) => number.format(value)).join(" × ")} mm`
  const paperName = (value: Paper) =>
    value === "Letter"
      ? "US Letter"
      : value === "custom"
        ? messages.custom
        : value

  async function download() {
    if (typeof layout === "string") return
    setExporting(true)
    setExportError(false)
    try {
      const { exportDielinePdf } = await import("./pdf")
      const bytes = await exportDielinePdf(layout)
      downloadBlob(
        new Blob([new Uint8Array(bytes)], { type: "application/pdf" }),
        `tuck-box-${fields.map((field) => Number(values[field])).join("x")}mm.pdf`
      )
    } catch {
      setExportError(true)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(15rem,1fr)_minmax(0,1.8fr)]">
      <ToolPanelCard className="h-fit">
        <ToolPanelCardContent className="gap-4">
          <fieldset className="grid min-w-0 grid-cols-3 gap-2">
            <legend className="mb-2 text-sm font-medium">
              {messages.dimensions}
            </legend>
            {fields.map((field) => (
              <label
                key={field}
                className="grid min-w-0 content-start gap-1.5 text-sm"
              >
                <span className="wrap-anywhere">{messages[field]}</span>
                <Input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={values[field]}
                  onChange={(event) => {
                    const value = event.currentTarget.value
                    setValues((current) => ({ ...current, [field]: value }))
                    setExportError(false)
                  }}
                />
              </label>
            ))}
          </fieldset>
          <div className="grid gap-1.5 text-sm font-medium">
            <label htmlFor={paperId}>{messages.paper}</label>
            <select
              id={paperId}
              className="h-9 min-w-0 rounded-md border border-input bg-background px-2 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={paper}
              onChange={(event) => {
                setPaper(event.currentTarget.value as Paper)
                setExportError(false)
              }}
            >
              {Object.keys(paperSizes).map((size) => (
                <option key={size} value={size}>
                  {paperName(size as Paper)}
                </option>
              ))}
              <option value="custom">{messages.custom}</option>
            </select>
          </div>
          {typeof layout === "string" ? (
            <p className="text-sm text-destructive" role="status">
              {messages[layout]}
            </p>
          ) : (
            <>
              <dl className="grid gap-2 border-t pt-3 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <dt className="text-muted-foreground">{messages.template}</dt>
                  <dd>
                    <bdi>{dimensions(layout.template)}</bdi>
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <dt className="text-muted-foreground">{messages.sheet}</dt>
                  <dd>
                    {paperName(layout.pageType)}{" "}
                    <bdi className="whitespace-nowrap">
                      {dimensions(layout.page)}
                    </bdi>
                  </dd>
                </div>
              </dl>
              {paper !== "custom" && layout.pageType === "custom" && (
                <p role="status" className="text-sm text-muted-foreground">
                  {messages.largerSheet}
                </p>
              )}
            </>
          )}
          <Button
            type="button"
            disabled={typeof layout === "string" || exporting}
            onClick={() => void download()}
            className="h-auto min-h-11 w-full whitespace-normal"
          >
            <Download aria-hidden="true" className="size-4 shrink-0" />
            {exporting ? messages.preparing : messages.download}
          </Button>
          {exportError && (
            <p role="alert" className="text-sm text-destructive">
              {messages.exportError}
            </p>
          )}
          <p className="text-xs text-muted-foreground">{messages.printHint}</p>
        </ToolPanelCardContent>
      </ToolPanelCard>
      {typeof layout !== "string" && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <h2 className="text-sm font-medium">{messages.preview}</h2>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block w-5 border-b-2 border-foreground"
                />
                {messages.cut}
              </li>
              <li className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block w-5 border-b-2 border-dashed border-blue-600 dark:border-blue-400"
                />
                {messages.fold}
              </li>
              <li className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block size-3 border bg-[#e4e4e7]"
                />
                {messages.glue}
              </li>
            </ul>
            <div className="rounded-lg bg-muted px-3 py-4 sm:px-5">
              <DielinePreview layout={layout} label={messages.preview} />
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
