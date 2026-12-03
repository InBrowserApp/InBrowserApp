import { useEffect, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ChevronDown, Download, Folder, ListTree } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sampleSbom } from "./example"
import { readLicenseReportFile } from "./read"
import { makeCsv } from "./report-csv"
import type English from "./messages/en.json"
import type { Report } from "./read"

type Messages = Omit<typeof English, "guide">
type Result = { file: File } & ({ report: Report } | { error: true })

const initialGroupLimit = 10

function ReportGroup({
  title,
  components,
  initiallyOpen,
  format,
}: {
  title: string
  components: Report["missing"]
  initiallyOpen: boolean
  format: Intl.NumberFormat
}) {
  return (
    <details
      className="group/section rounded-lg border"
      open={initiallyOpen && components.length <= initialGroupLimit}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 wrap-anywhere">
          <bdi>{title}</bdi>
        </span>
        <span className="flex shrink-0 items-center gap-2 text-muted-foreground">
          <span className="tabular-nums">
            {format.format(components.length)}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="size-4 group-open/section:rotate-180"
          />
        </span>
      </summary>
      <ul className="divide-y border-t">
        {components.map(
          ({ name, version, identifier, missingValue }, index) => (
            <li key={index} className="grid gap-1 px-3 py-2.5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm wrap-anywhere">
                <bdi className="font-medium">{name}</bdi>
                {version ? (
                  <bdi className="font-mono text-xs text-muted-foreground">
                    {version}
                  </bdi>
                ) : null}
                {missingValue ? (
                  <bdi className="font-mono text-xs text-muted-foreground">
                    {missingValue}
                  </bdi>
                ) : null}
              </div>
              {identifier ? (
                <code className="text-xs wrap-anywhere text-muted-foreground">
                  <bdi>{identifier}</bdi>
                </code>
              ) : null}
            </li>
          )
        )}
      </ul>
    </details>
  )
}

function ReportDetails({
  report,
  messages: m,
  lang,
}: {
  report: Report
  messages: Messages
  lang: string
}) {
  const format = new Intl.NumberFormat(lang)
  const metrics = [
    [m.components, report.componentCount],
    [m.groups, report.groups.length],
    [m.missing, report.missing.length],
  ] as const

  function download() {
    downloadBlob(
      new Blob([makeCsv(report, m)], { type: "text/csv;charset=utf-8" }),
      "sbom-license-report.csv"
    )
  }

  return (
    <div className="grid min-w-0 gap-4 overflow-auto p-4 sm:p-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold">{m.summary}</h2>
          <p className="text-sm text-muted-foreground">
            <bdi dir="ltr">{report.format}</bdi>
          </p>
        </div>
        {report.componentCount ? (
          <Button type="button" onClick={download}>
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.download}
          </Button>
        ) : null}
      </header>
      <dl className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-3">
        {metrics.map(([label, count]) => (
          <div
            key={label}
            className="min-w-0 rounded-lg border px-3 py-2.5 wrap-anywhere"
          >
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {format.format(count)}
            </dd>
          </div>
        ))}
      </dl>
      {report.componentCount ? (
        <div className="grid gap-2">
          {report.missing.length ? (
            <ReportGroup
              title={m.missing}
              components={report.missing}
              format={format}
              initiallyOpen
            />
          ) : null}
          {report.groups.map(({ license, components }, index) => (
            <ReportGroup
              key={license}
              title={license}
              components={components}
              format={format}
              initiallyOpen={!report.missing.length && index === 0}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{m.empty}</p>
      )}
    </div>
  )
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<Result | null>(null)

  function open(next: File | null) {
    setFile(next)
    setResult(null)
  }

  useEffect(() => {
    if (!file) return
    let stale = false
    void readLicenseReportFile(file).then(
      (report) => {
        if (!stale) setResult({ file, report })
      },
      () => {
        if (!stale) setResult({ file, error: true })
      }
    )
    return () => {
      stale = true
    }
  }, [file])

  const current = result?.file === file ? result : null
  const report = current && "report" in current ? current.report : undefined

  return (
    <DocumentWorkspace
      tool="sbom-license-report"
      file={file}
      onFile={open}
      accept=".json,.xml,application/json,application/xml,text/xml"
      active={Boolean(report)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <Empty className="min-h-60">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ListTree aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.drop}</EmptyTitle>
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            <Button data-file-open onClick={chooseFile}>
              <Folder data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button variant="outline" onClick={() => open(sampleSbom())}>
              {m.example}
            </Button>
          </div>
        </Empty>
      )}
    >
      {file && !current ? (
        <p
          role="status"
          className="flex min-h-32 items-center justify-center gap-2 text-sm"
        >
          <Spinner aria-hidden="true" />
          {m.loading}
        </p>
      ) : null}
      {current && "error" in current ? (
        <Alert variant="destructive" className="m-3 w-auto">
          <AlertDescription>{m.invalid}</AlertDescription>
        </Alert>
      ) : null}
      {report ? (
        <ReportDetails report={report} messages={m} lang={lang} />
      ) : null}
    </DocumentWorkspace>
  )
}
