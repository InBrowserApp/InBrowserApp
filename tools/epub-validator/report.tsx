import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Button } from "@workspace/ui/components/ui/button"
import { Badge } from "@workspace/ui/components/ui/badge"
import {
  Check,
  ChevronDown,
  Download,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages, Validation } from "./types"

const pageSize = 40

export function Report({
  fileName,
  validation,
  messages,
  lang,
}: {
  fileName: string
  validation: Validation
  messages: Messages
  lang: string
}) {
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const { report, engineVersion } = validation
  const counts = [
    { severity: "fatal", count: report.fatalCount },
    { severity: "error", count: report.errorCount },
    { severity: "warning", count: report.warningCount },
  ] as const
  const number = new Intl.NumberFormat(lang)
  const findings = counts.flatMap(({ severity }) =>
    report.messages
      .filter((message) => message.severity === severity)
      .map((finding) => ({ finding, severity }))
  )
  const headline = !report.valid
    ? messages.errorsFound
    : report.warningCount
      ? messages.warningsOnly
      : messages.noIssues
  const Icon = findings.length ? TriangleAlert : Check

  function downloadReport() {
    const content = JSON.stringify(
      { file: fileName, engine: "epubcheck-ts", engineVersion, ...report },
      null,
      2
    )
    downloadBlob(
      new Blob([content], { type: "application/json" }),
      `${fileName.replace(/\.epub$/i, "")}-validation.json`
    )
  }

  return (
    <Card>
      <CardHeader className="gap-3 sm:flex sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <p role="status" className="text-sm text-muted-foreground">
            {messages.complete}
          </p>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Icon aria-hidden="true" className="size-5 shrink-0" />
            {headline}
          </CardTitle>
          <div className="flex flex-wrap gap-2">
            {report.version && (
              <Badge variant="outline">
                <bdi>EPUB {report.version}</bdi>
              </Badge>
            )}
            {counts.map(({ severity, count }) => (
              <Badge
                key={severity}
                variant={
                  count && severity !== "warning" ? "destructive" : "secondary"
                }
              >
                {messages[severity]} <bdi>{number.format(count)}</bdi>
              </Badge>
            ))}
          </div>
        </div>
        <Button variant="outline" onClick={downloadReport}>
          <Download data-icon="inline-start" aria-hidden="true" />
          {messages.download}
        </Button>
      </CardHeader>
      {findings.length > 0 && (
        <CardContent>
          <ul className="divide-y rounded-lg border">
            {findings
              .slice(0, visibleCount)
              .map(({ finding, severity }, index) => {
                const { id, message, location } = finding
                return (
                  <li key={index} className="min-w-0 space-y-1.5 p-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          severity === "warning" ? "secondary" : "destructive"
                        }
                      >
                        {messages[severity]}
                      </Badge>
                      <code dir="ltr" className="text-xs">
                        {id}
                      </code>
                    </div>
                    <p lang="en" dir="ltr" className="text-start wrap-anywhere">
                      {message}
                    </p>
                    {location && (
                      <p className="wrap-anywhere text-muted-foreground">
                        <bdi dir="ltr" className="font-mono text-xs">
                          {[location.path, location.line, location.column]
                            .filter(Boolean)
                            .join(":")}
                        </bdi>
                      </p>
                    )}
                  </li>
                )
              })}
          </ul>
          {findings.length > visibleCount && (
            <Button
              className="mt-3"
              variant="outline"
              onClick={() => setVisibleCount(visibleCount + pageSize)}
            >
              <ChevronDown data-icon="inline-start" aria-hidden="true" />
              {messages.showMore}
            </Button>
          )}
        </CardContent>
      )}
    </Card>
  )
}
