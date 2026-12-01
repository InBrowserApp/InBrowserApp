import { useRef, useState } from "react"

import { ToolPanelCardContent } from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowRight, FileText } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import type { PatchFile } from "../core/patch"
import type { Messages } from "../messages"

const linesPerPage = 500

const changeStyle = {
  added: "bg-green-500/10 text-green-950 dark:text-green-100",
  removed: "bg-red-500/10 text-red-950 dark:text-red-100",
  context: "text-foreground",
}
const marker = { added: "+", removed: "-", context: " " }
const numberCell =
  "w-px border-e px-2 text-end tabular-nums text-muted-foreground select-none"

export function PatchResults({
  files,
  messages,
  lang,
}: {
  files: PatchFile[]
  messages: Messages
  lang: string
}) {
  const [selected, setSelected] = useState(0)
  const [page, setPage] = useState(0)
  const changeRegion = useRef<HTMLDivElement>(null)
  const file = files[selected]!
  const formatNumber = new Intl.NumberFormat(lang)
  const total = file.rows.length
  const start = page * linesPerPage
  const end = Math.min(start + linesPerPage, total)
  const title = file.newPath ?? file.oldPath ?? messages.unnamed

  function showPage(page: number) {
    setPage(page)
    changeRegion.current?.scrollTo(0, 0)
  }

  return (
    <ToolPanelCardContent className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2.65fr)]">
      <div className="min-w-0 overflow-hidden rounded-lg border">
        <h3 className="flex items-center justify-between gap-2 border-b bg-muted/30 px-3 py-2 text-sm font-medium">
          {messages.files}
          <span className="text-xs text-muted-foreground">
            {formatNumber.format(files.length)}
          </span>
        </h3>
        <ul className="max-h-48 overflow-y-auto p-1 md:max-h-120">
          {files.map((entry, index) => (
            <li key={index}>
              <button
                type="button"
                aria-pressed={selected === index}
                className="flex w-full min-w-0 items-start gap-2 rounded-md px-2 py-2.5 text-start hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted"
                onClick={() => {
                  setSelected(index)
                  showPage(0)
                }}
              >
                <FileText
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                />
                <span className="grid min-w-0 gap-1">
                  <bdi className="block font-mono text-xs font-medium [overflow-wrap:anywhere]">
                    {entry.newPath ?? entry.oldPath ?? messages.unnamed}
                  </bdi>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                    {messages[entry.kind]}
                    {entry.added > 0 && (
                      <bdi
                        className="text-green-700 dark:text-green-400"
                        aria-label={`${messages.addedLines} ${formatNumber.format(entry.added)}`}
                      >
                        +{formatNumber.format(entry.added)}
                      </bdi>
                    )}
                    {entry.removed > 0 && (
                      <bdi
                        className="text-red-700 dark:text-red-400"
                        aria-label={`${messages.removedLines} ${formatNumber.format(entry.removed)}`}
                      >
                        −{formatNumber.format(entry.removed)}
                      </bdi>
                    )}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 rounded-lg border">
        <header className="grid min-w-0 gap-1 bg-muted/30 px-3 py-2">
          <h3 className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm font-medium [overflow-wrap:anywhere]">
            {file.oldPath && file.newPath && file.oldPath !== file.newPath && (
              <>
                <bdi>{file.oldPath}</bdi>
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-muted-foreground rtl:rotate-180"
                />
              </>
            )}
            <bdi>{title}</bdi>
          </h3>
          {(file.oldMode || file.newMode) && (
            <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
              {messages.mode}
              <bdi className="font-mono">
                {[file.oldMode, file.newMode].filter(Boolean).join(" → ")}
              </bdi>
            </p>
          )}
        </header>
        {file.binary && (
          <p className="border-t px-3 py-3 text-sm text-muted-foreground">
            <strong className="me-1 font-medium text-foreground">
              {messages.binary}
            </strong>
            {messages.binaryNotice}
          </p>
        )}
        {total > linesPerPage && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-2 text-xs text-muted-foreground">
            <span>
              {messages.range
                .replace("{first}", formatNumber.format(start + 1))
                .replace("{last}", formatNumber.format(end))
                .replace("{total}", formatNumber.format(total))}
            </span>
            <div className="flex flex-wrap gap-1">
              <Button
                size="sm"
                type="button"
                variant="outline"
                disabled={page === 0}
                onClick={() => showPage(page - 1)}
              >
                {messages.previous}
              </Button>
              <Button
                size="sm"
                type="button"
                variant="outline"
                disabled={end === total}
                onClick={() => showPage(page + 1)}
              >
                {messages.next}
              </Button>
            </div>
          </div>
        )}
        {total > 0 ? (
          <div
            ref={changeRegion}
            dir="ltr"
            className="max-h-[34rem] overflow-auto border-t focus-visible:outline-2 focus-visible:outline-ring"
            role="region"
            aria-label={messages.change}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of the patch.
            tabIndex={0}
          >
            <table className="w-full border-collapse text-sm" dir="ltr">
              <thead className="bg-muted/25 text-xs text-muted-foreground">
                <tr>
                  <th
                    scope="col"
                    dir="auto"
                    className={cn(
                      numberCell,
                      "py-1.5 font-medium whitespace-nowrap"
                    )}
                  >
                    {messages.before}
                  </th>
                  <th
                    scope="col"
                    dir="auto"
                    className={cn(
                      numberCell,
                      "py-1.5 font-medium whitespace-nowrap"
                    )}
                  >
                    {messages.after}
                  </th>
                  <th
                    scope="col"
                    dir="auto"
                    className="px-3 py-1.5 text-left font-medium"
                  >
                    {messages.change}
                  </th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs leading-6">
                {file.rows.slice(start, end).map((row, index) => {
                  if (row.kind === "hunk" || row.kind === "noNewline") {
                    return (
                      <tr
                        key={start + index}
                        className="bg-muted/40 text-muted-foreground"
                      >
                        <td
                          colSpan={3}
                          dir={row.kind === "noNewline" ? "auto" : "ltr"}
                          className="px-3 text-left whitespace-pre"
                        >
                          {row.kind === "noNewline"
                            ? messages.noNewline
                            : row.text}
                        </td>
                      </tr>
                    )
                  }
                  return (
                    <tr key={start + index} className={changeStyle[row.kind]}>
                      <td className={numberCell}>{row.oldLine}</td>
                      <td className={numberCell}>{row.newLine}</td>
                      <td className="px-3 whitespace-pre" dir="ltr">
                        {marker[row.kind]}
                        {row.text}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : !file.binary ? (
          <p className="border-t px-3 py-3 text-sm text-muted-foreground">
            {messages.metadataOnly}
          </p>
        ) : null}
      </div>
    </ToolPanelCardContent>
  )
}
