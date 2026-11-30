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
  FileText,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages, Validation } from "./types"

const pageSize = 40
const findingSeverities = ["fatal", "error", "warning", "info"] as const
type Finding = Validation["report"]["messages"][number] & {
  severity: (typeof findingSeverities)[number]
}

export function Report({
  fileName,
  validation,
  headline,
  messages,
  lang,
}: {
  fileName: string
  validation: Validation
  headline: string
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
  const findings = findingSeverities.flatMap((severity) =>
    report.messages.filter(
      (finding): finding is Finding => finding.severity === severity
    )
  )
  const Icon =
    !report.valid || report.warningCount
      ? TriangleAlert
      : findings.length
        ? FileText
        : Check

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
          <CardTitle
            role="heading"
            aria-level={2}
            className="flex items-center gap-2 text-lg"
          >
            <Icon aria-hidden="true" className="size-5 shrink-0" />
            {headline}
          </CardTitle>
          <div className="flex flex-wrap gap-2">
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
        <Button
          variant="outline"
          className="min-h-11 whitespace-normal sm:min-h-0"
          onClick={downloadReport}
        >
          <Download data-icon="inline-start" aria-hidden="true" />
          {messages.download}
        </Button>
      </CardHeader>
      {findings.length > 0 && (
        <CardContent>
          <ul className="divide-y rounded-lg border">
            {findings
              .slice(0, visibleCount)
              .map(({ id, message, location, severity }, index) => {
                return (
                  <li key={index} className="min-w-0 space-y-1.5 p-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      {severity !== "info" && (
                        <Badge
                          variant={
                            severity === "warning" ? "secondary" : "destructive"
                          }
                        >
                          {messages[severity]}
                        </Badge>
                      )}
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
              className="mt-3 min-h-11 whitespace-normal sm:min-h-0"
              variant="outline"
              onClick={() => setVisibleCount((count) => count + pageSize)}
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
