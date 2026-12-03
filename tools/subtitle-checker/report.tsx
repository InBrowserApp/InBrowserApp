import { useEffect, useId, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { displayTime, reportCsv } from "./report-csv"
import type { checkSubtitles } from "./core/check"
import type english from "./messages/en.json"

const pageSize = 25

export function QualityReport({
  report,
  name,
  language,
  messages: m,
}: {
  report: ReturnType<typeof checkSubtitles>
  name: string
  language: string
  messages: typeof english
}) {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus()
  }, [report])
  const [page, setPage] = useState(1)
  const number = new Intl.NumberFormat(language, { maximumFractionDigits: 4 })
  const { cues, issues } = report
  const pages = Math.ceil(issues.length / pageSize)
  const offset = (page - 1) * pageSize
  const visible = issues.slice(offset, offset + pageSize)

  function format(template: string, values: Record<string, number>) {
    return template.replace(/\{(\w+)\}/g, (token, key: string) => {
      const value = values[key]
      return value === undefined ? token : number.format(value)
    })
  }

  function download() {
    const stem = name.replace(/\.(srt|vtt)$/i, "") || "subtitles"
    downloadBlob(
      new Blob(["\ufeff", reportCsv(report)], {
        type: "text/csv;charset=utf-8",
      }),
      `${stem}-qc.csv`
    )
  }

  return (
    <section aria-labelledby={id} className="min-w-0">
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2
                ref={heading}
                id={id}
                tabIndex={-1}
                className="font-heading text-lg font-semibold"
              >
                {m.report}
              </h2>
              <p role="status" className="text-sm text-muted-foreground">
                {cues > 0
                  ? format(m.summary, { cues, issues: issues.length })
                  : m.noCues}
              </p>
            </div>
            {cues > 0 && (
              <Button type="button" variant="outline" onClick={download}>
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            )}
          </div>
          {cues > 0 && issues.length === 0 && (
            <p className="text-sm">{m.clean}</p>
          )}
          {visible.length > 0 && (
            <ol start={offset + 1} className="divide-y rounded-md border">
              {visible.map(({ cue, issue }, index) => {
                const start = displayTime(cue.start)
                const end = displayTime(cue.end)
                const text = cue.lines.join("\n").trim()
                return (
                  <li
                    key={offset + index}
                    className="grid min-w-0 gap-2 px-3 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">
                        {format(m.location, {
                          cue: cue.number,
                          line: cue.line,
                        })}
                      </p>
                      {(start || end) && (
                        <bdi
                          dir="ltr"
                          className="block font-mono text-xs tabular-nums"
                        >
                          {start || "—"} → {end || "—"}
                        </bdi>
                      )}
                      {text && (
                        <p
                          dir="auto"
                          className="line-clamp-2 text-start text-sm wrap-anywhere whitespace-pre-line"
                        >
                          {text}
                        </p>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{m[issue.kind]}</p>
                      {"value" in issue && (
                        <p className="text-xs text-muted-foreground">
                          {format(m.measuredLimit, {
                            value: issue.value,
                            limit: issue.limit,
                          })}
                        </p>
                      )}
                      {"textLine" in issue && (
                        <p className="text-xs text-muted-foreground">
                          {format(m.textLine, { line: issue.textLine })}
                        </p>
                      )}
                      {"related" in issue && (
                        <p className="text-xs text-muted-foreground">
                          {format(m.related, { cue: issue.related })}
                        </p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          )}
          {pages > 1 && (
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span
                className="me-auto text-sm text-muted-foreground"
                aria-live="polite"
              >
                {format(m.page, { page, total: pages })}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                {m.previous}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={page === pages}
                onClick={() => setPage(page + 1)}
              >
                {m.next}
              </Button>
            </div>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </section>
  )
}
