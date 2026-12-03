import { useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { ErrorBarChart } from "./chart"
import { examples, guessHeader, parseMeasurements } from "./data"
import { chartPng, chartSvg } from "./export"
import { DataEditor, Field, LabelsEditor, selectClass } from "./fields"
import { graphLayout } from "./graph"
import type { Mode, ErrorType, XSpacing } from "./data"
import type { ChartLabels, Dataset, Messages } from "./fields"

function example(mode: Mode): Dataset {
  return { text: examples[mode], header: null, spacing: "categories" }
}

function labelWithUnit(label: string, unit: string) {
  const name = label.trim()
  const measure = unit.trim()
  if (!measure) return name
  return name ? `${name} (${measure})` : measure
}

export default function ErrorBarGraphMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [mode, setMode] = useState<Mode>("replicates")
  const [datasets, setDatasets] = useState(() => ({
    replicates: example("replicates"),
    summary: example("summary"),
  }))
  const [errorType, setErrorType] = useState<ErrorType>("sd")
  const [customErrorLabel, setCustomErrorLabel] = useState("")
  const [labels, setLabels] = useState<ChartLabels>({
    title: "",
    xLabel: m.group,
    xUnit: "",
    yLabel: m.measurement,
    yUnit: "",
  })
  const [importState, setImportState] = useState<{
    mode: Mode
    status: "reading" | "failed"
  } | null>(null)
  const [exportFailed, setExportFailed] = useState(false)
  const [exporting, setExporting] = useState(false)
  const importRevision = useRef(0)
  const svg = useRef<SVGSVGElement>(null)

  const draft = datasets[mode]
  const hasHeader = useMemo(
    () =>
      draft.header ?? guessHeader(draft.text, lang, [m.group, m.measurement]),
    [draft, lang, m.group, m.measurement]
  )
  const data = useMemo(
    () =>
      parseMeasurements(draft.text, {
        mode,
        header: hasHeader,
        errorType,
        spacing: draft.spacing,
        lang,
      }),
    [draft, hasHeader, mode, errorType, lang]
  )
  const points = "points" in data ? data.points : null
  const chart = useMemo(
    () => (points?.length ? graphLayout(points, draft.spacing) : null),
    [points, draft.spacing]
  )
  const singleton = points?.some(({ error }) => error === null)
  const importStatus = importState?.mode === mode ? importState.status : null
  const reading = importStatus === "reading"
  const errorMessage =
    "issue" in data
      ? m[data.issue.kind].replace(
          "{row}",
          new Intl.NumberFormat(lang).format(data.issue.row)
        )
      : null

  function update(target: Mode, patch: Partial<Dataset>) {
    setDatasets((current) => ({
      ...current,
      [target]: { ...current[target], ...patch },
    }))
  }

  function updateDraft(patch: Partial<Dataset>) {
    if (importStatus === "reading" && patch.text !== undefined) {
      importRevision.current++
      setImportState(null)
    } else if (importStatus === "failed") {
      setImportState(null)
    }
    update(mode, patch)
  }

  async function importFile(file: File) {
    const revision = ++importRevision.current
    setImportState({ mode, status: "reading" })
    try {
      const text = await file.text()
      if (importRevision.current !== revision) return
      update(mode, { text, header: null })
      setImportState(null)
    } catch {
      if (importRevision.current === revision)
        setImportState({ mode, status: "failed" })
    }
  }

  async function download(format: "png" | "svg") {
    if (!svg.current || !chart) return
    setExportFailed(false)
    const source = chartSvg(svg.current)
    if (format === "svg") {
      downloadBlob(source, "error-bar-graph.svg")
      return
    }
    setExporting(true)
    try {
      downloadBlob(await chartPng(source, chart.width), "error-bar-graph.png")
    } catch {
      setExportFailed(true)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(16rem,20rem)_minmax(0,1fr)] lg:items-start">
      <DataEditor
        messages={m}
        mode={mode}
        draft={draft}
        hasHeader={hasHeader}
        onMode={setMode}
        onChange={updateDraft}
        onImport={(file) => void importFile(file)}
        onExample={() => updateDraft(example(mode))}
        message={importStatus === "failed" ? m.readFailed : errorMessage}
      />

      <section className="min-w-0 overflow-hidden rounded-xl border bg-card">
        <div className="grid gap-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">{m.graph}</h2>
            {chart && (
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  disabled={exporting || reading}
                  onClick={() => void download("png")}
                >
                  <Download aria-hidden="true" />
                  {m.downloadPng}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={reading}
                  onClick={() => void download("svg")}
                >
                  {m.downloadSvg}
                </Button>
              </div>
            )}
          </div>
          <div className="grid gap-3 min-[440px]:grid-cols-2">
            <Field label={m.xSpacing}>
              <select
                className={selectClass}
                value={draft.spacing}
                onChange={(event) =>
                  update(mode, {
                    spacing: event.currentTarget.value as XSpacing,
                  })
                }
              >
                <option value="categories">{m.categories}</option>
                <option value="numeric">{m.numeric}</option>
              </select>
            </Field>
            {mode === "replicates" ? (
              <Field label={m.errorType}>
                <select
                  className={selectClass}
                  value={errorType}
                  onChange={(event) =>
                    setErrorType(event.currentTarget.value as ErrorType)
                  }
                >
                  <option value="sd">{m.sd}</option>
                  <option value="sem">{m.sem}</option>
                </select>
              </Field>
            ) : (
              <Field label={m.errorLabel}>
                <Input
                  className="h-10 sm:h-9"
                  value={customErrorLabel}
                  placeholder={m.provided}
                  onChange={(event) =>
                    setCustomErrorLabel(event.currentTarget.value)
                  }
                />
              </Field>
            )}
          </div>
        </div>
        {chart ? (
          <div className="overflow-x-auto border-y bg-white">
            <ErrorBarChart
              svg={svg}
              chart={chart}
              name={m.graph}
              title={labels.title.trim()}
              xLabel={labelWithUnit(labels.xLabel, labels.xUnit)}
              yLabel={labelWithUnit(labels.yLabel, labels.yUnit)}
              errorLabel={
                mode === "replicates"
                  ? m[errorType]
                  : customErrorLabel.trim() || m.provided
              }
              lang={lang}
            />
          </div>
        ) : (
          <div className="grid min-h-32 place-items-center border-y bg-muted/25 px-4 py-7 text-center text-sm text-muted-foreground">
            {errorMessage ?? m.empty}
          </div>
        )}
        {singleton && (
          <p
            role="status"
            className="border-b px-4 py-2 text-sm text-muted-foreground"
          >
            {m.oneMeasurement}
          </p>
        )}
        {exportFailed && (
          <p role="status" className="px-4 py-2 text-sm text-destructive">
            {m.exportFailed}
          </p>
        )}
        <div className="p-4">
          <LabelsEditor
            messages={m}
            labels={labels}
            onChange={(patch) =>
              setLabels((previous) => ({ ...previous, ...patch }))
            }
          />
        </div>
      </section>
    </div>
  )
}
