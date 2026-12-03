import { useId } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/ui/table"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { clipListCsv } from "./export"
import type { ClipList } from "./types"
import type english from "./messages/en.json"

const previewLimit = 60
const skippedLimit = 12

export function ClipListPreview({
  data,
  name,
  messages: m,
  language,
}: {
  data: ClipList
  name: string
  messages: typeof english
  language: string
}) {
  const id = useId()
  const { rows, skipped } = data
  const number = new Intl.NumberFormat(language, { maximumFractionDigits: 6 })
  const count = (template: string, value: number) =>
    template.replace("{count}", number.format(value))

  function download() {
    const stem = name.replace(/\.(edl|fcpxml|xml)$/i, "") || "edit-list"
    downloadBlob(
      new Blob(["\ufeff", clipListCsv(data)], {
        type: "text/csv;charset=utf-8",
      }),
      stem + "-clips.csv"
    )
  }

  return (
    <section aria-labelledby={id} className="min-w-0">
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id={id} className="font-heading text-lg font-semibold">
                {m.preview}
              </h2>
              <p role="status" className="text-sm text-muted-foreground">
                {rows.length ? count(m.count, rows.length) : m.noClips}
              </p>
            </div>
            {rows.length > 0 && (
              <Button type="button" variant="outline" onClick={download}>
                <Download aria-hidden="true" />
                {m.download}
              </Button>
            )}
          </div>
          {skipped.length > 0 && (
            <Alert>
              <AlertTitle>{count(m.skipped, skipped.length)}</AlertTitle>
              <AlertDescription>{m.skipHint}</AlertDescription>
              <ul className="list-disc space-y-1 ps-5 text-sm">
                {skipped
                  .slice(0, skippedLimit)
                  .map(({ label, issue }, index) => (
                    <li key={index} className="wrap-anywhere">
                      <bdi>
                        {typeof label === "number"
                          ? m.line.replace("{line}", number.format(label))
                          : label}
                      </bdi>
                      {" · "}
                      {m[issue]}
                    </li>
                  ))}
              </ul>
              {skipped.length > skippedLimit && (
                <p className="text-sm text-muted-foreground">
                  {count(m.extraSkipped, skipped.length - skippedLimit)}
                </p>
              )}
            </Alert>
          )}
          {rows.length > 0 && (
            <div
              aria-labelledby={id}
              className="min-w-0 overflow-x-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring"
              role="group"
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of the clip list.
              tabIndex={0}
            >
              <table className="w-full text-sm" aria-label={m.preview}>
                <TableHeader className="[&_th]:text-start">
                  <TableRow>
                    <TableHead scope="col">{m.clip}</TableHead>
                    <TableHead scope="col">{m.source}</TableHead>
                    <TableHead scope="col">{m.timeline}</TableHead>
                    <TableHead scope="col">{m.duration}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.slice(0, previewLimit).map((row, index) => (
                    <TableRow key={index}>
                      <TableCell className="max-w-80 min-w-40 wrap-anywhere whitespace-normal">
                        <bdi className="font-medium">{row.clip}</bdi>
                        {row.sequence && (
                          <div className="text-xs text-muted-foreground">
                            <bdi>{row.sequence}</bdi>
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="font-mono">
                        <bdi dir="ltr">
                          {row.sourceIn}
                          <br />
                          {row.sourceOut}
                        </bdi>
                      </TableCell>
                      <TableCell className="font-mono">
                        <bdi dir="ltr">
                          {row.timelineIn}
                          <br />
                          {row.timelineOut}
                        </bdi>
                      </TableCell>
                      <TableCell className="font-mono tabular-nums">
                        {number.format(row.duration)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </table>
            </div>
          )}
          {rows.length > previewLimit && (
            <p className="text-sm text-muted-foreground">
              {count(m.limit, previewLimit)}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </section>
  )
}
