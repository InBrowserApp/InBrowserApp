import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Route } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Result } from "./conversion.worker"
import type { Messages } from "./messages"

export function Results({
  result,
  filename,
  lang,
  messages: m,
}: {
  result: Result
  filename: string
  lang: string
  messages: Messages
}) {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const format = (value: number) => number.format(value)
  return (
    <div className="space-y-4">
      {result.points ? (
        <>
          <dl className="grid grid-cols-2 gap-3">
            {(
              [
                [m.points, result.points],
                [m.segments, result.segmentCount],
              ] as const
            ).map(([label, count]) => (
              <div key={label} className="rounded-lg border bg-muted/25 p-3">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums">
                  {format(count)}
                </dd>
              </div>
            ))}
          </dl>
          {!result.hasDates && (
            <p className="text-sm text-muted-foreground">{m.noDate}</p>
          )}
          <Button
            onClick={() =>
              downloadBlob(
                new Blob([result.gpx], {
                  type: "application/gpx+xml;charset=utf-8",
                }),
                filename
              )
            }
          >
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        </>
      ) : (
        <Alert role="status">
          <Route aria-hidden="true" />
          <AlertDescription>{m.empty}</AlertDescription>
        </Alert>
      )}
      {(result.points > 0 || result.issueCount > 0) && (
        <section className="space-y-2 border-t pt-3 text-sm">
          <h3 className="font-semibold">
            {m.review}{" "}
            <span className="text-muted-foreground">
              ({format(result.issueCount)})
            </span>
          </h3>
          {result.diagnostics.length ? (
            <ul className="max-h-56 divide-y overflow-auto">
              {result.diagnostics.map(({ kind, line, seconds }) => (
                <li
                  key={`${line}-${kind}`}
                  className="grid grid-cols-[auto_1fr] gap-2 py-2"
                >
                  <span className="font-medium whitespace-nowrap">
                    {m.line.replace("{line}", format(line))}
                  </span>
                  <span className="text-muted-foreground">
                    {m[kind].replace("{seconds}", format(seconds ?? 0))}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">{m.clear}</p>
          )}
          {result.issueCount > result.diagnostics.length && (
            <p className="text-muted-foreground">
              {m.more
                .replace("{shown}", format(result.diagnostics.length))
                .replace("{total}", format(result.issueCount))}
            </p>
          )}
        </section>
      )}
    </div>
  )
}
