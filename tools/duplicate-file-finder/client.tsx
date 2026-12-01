import { useEffect, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Folder, FolderInput, Layers, ScanLine } from "@workspace/ui/icons"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import { findDuplicates, type DuplicateReport } from "./core/duplicates"

export type DuplicateMessages = typeof import("./messages/en.json")

type Props = Readonly<{ lang: string; messages: DuplicateMessages }>
type Status =
  | { kind: "idle" }
  | { kind: "scanning"; folder: string; progress: number }
  | { kind: "done"; folder: string; selected: number; report: DuplicateReport }
  | { kind: "error"; folder: string }

const GROUPS_PER_PAGE = 12

function PathList({ paths }: { paths: readonly string[] }) {
  return (
    <ul className="max-h-64 space-y-1 overflow-y-auto font-mono text-sm">
      {paths.map((path) => (
        <li key={path} className="wrap-anywhere">
          <bdi>{path}</bdi>
        </li>
      ))}
    </ul>
  )
}

function Results({
  selected,
  report,
  lang,
  messages,
}: Props & { selected: number; report: DuplicateReport }) {
  const [visible, setVisible] = useState(GROUPS_PER_PAGE)
  const count = new Intl.NumberFormat(lang).format
  const size = fileSizeFormatter(lang)
  const metrics = [
    [messages.filesSelected, count(selected)],
    [messages.duplicateGroups, count(report.groups.length)],
    [messages.extraCopies, count(report.extraCopies)],
    [messages.extraBytes, size(report.extraBytes)],
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers className="size-4" aria-hidden="true" />
          {messages.results}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-4">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border bg-muted/25 p-4 sm:grid-cols-4">
          {metrics.map(([label, value]) => (
            <div key={label} className="grid gap-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-base font-semibold">
                <bdi>{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        {report.unreadable.length > 0 && (
          <details className="space-y-2 rounded-lg border px-3 py-2 text-sm">
            <summary className="cursor-pointer font-medium">
              {messages.skipped.replace(
                "{count}",
                count(report.unreadable.length)
              )}
            </summary>
            <PathList paths={report.unreadable} />
          </details>
        )}
        {report.groups.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {messages.noDuplicates}
          </p>
        ) : (
          <ul className="grid min-w-0 gap-3">
            {report.groups.slice(0, visible).map((group) => (
              <li
                key={group.paths[0]}
                className="grid min-w-0 gap-3 rounded-lg border p-3 sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">
                    {messages.groupCopies.replace(
                      "{count}",
                      count(group.paths.length)
                    )}
                    <span
                      aria-hidden="true"
                      className="mx-2 text-muted-foreground"
                    >
                      ·
                    </span>
                    <bdi className="text-muted-foreground">
                      {size(group.size)}
                    </bdi>
                  </p>
                  <ToolCopyButton
                    value={group.paths.join("\n")}
                    copyLabel={messages.copyPaths}
                    copiedLabel={messages.copied}
                    failedLabel={messages.copyFailed}
                  />
                </div>
                <PathList paths={group.paths} />
              </li>
            ))}
          </ul>
        )}
        {visible < report.groups.length && (
          <Button
            type="button"
            variant="outline"
            className="justify-self-start"
            onClick={() => setVisible(visible + GROUPS_PER_PAGE)}
          >
            {messages.showMore}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default function DuplicateFileFinder({ lang, messages }: Props) {
  const picker = useRef<HTMLInputElement>(null)
  const active = useRef<AbortController>(null)
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const scanning = status.kind === "scanning"

  useEffect(() => () => active.current?.abort(), [])

  function cancel() {
    active.current?.abort()
    active.current = null
    setStatus({ kind: "idle" })
  }

  async function scan(files: File[]) {
    active.current?.abort()
    const request = new AbortController()
    active.current = request
    const folder = files[0]?.webkitRelativePath.split("/")[0] ?? ""
    setStatus({ kind: "scanning", folder, progress: 0 })
    try {
      const report = await findDuplicates(files, request.signal, (progress) => {
        setStatus({ kind: "scanning", folder, progress })
      })
      if (!request.signal.aborted)
        setStatus({ kind: "done", folder, selected: files.length, report })
    } catch {
      if (!request.signal.aborted) setStatus({ kind: "error", folder })
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <Card>
        <CardContent className="grid gap-3">
          {status.kind !== "idle" && status.folder && (
            <p className="flex items-center gap-2 text-sm font-medium wrap-anywhere">
              <Folder
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <bdi>{status.folder}</bdi>
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              aria-disabled={scanning || undefined}
              className="aria-disabled:opacity-50"
              onClick={() => {
                if (!scanning) picker.current?.click()
              }}
            >
              {scanning ? (
                <ScanLine data-icon="inline-start" />
              ) : (
                <FolderInput data-icon="inline-start" />
              )}
              {scanning
                ? messages.scanning
                : status.kind === "idle"
                  ? messages.chooseFolder
                  : messages.changeFolder}
            </Button>
            {scanning && (
              <Button type="button" variant="outline" onClick={cancel}>
                {messages.cancel}
              </Button>
            )}
            <input
              ref={picker}
              aria-label={messages.chooseFolder}
              type="file"
              multiple
              hidden
              {...{ webkitdirectory: "" }}
              onChange={(event) => {
                const files = Array.from(event.currentTarget.files ?? [])
                event.currentTarget.value = ""
                void scan(files)
              }}
            />
          </div>
          {status.kind === "idle" && (
            <p className="text-sm text-muted-foreground">
              {messages.folderHelp}
            </p>
          )}
          {status.kind === "scanning" && (
            <progress
              max={100}
              value={status.progress}
              aria-label={messages.scanning}
              className="h-1.5 w-full overflow-hidden rounded-full bg-muted text-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
            />
          )}
          {status.kind === "error" && (
            <p role="alert" className="text-sm text-destructive">
              {messages.scanError}
            </p>
          )}
          <span role="status" className="sr-only">
            {scanning && messages.scanning}
            {status.kind === "done" &&
              (status.report.groups.length
                ? messages.results
                : messages.noDuplicates)}
          </span>
        </CardContent>
      </Card>

      {status.kind === "done" && (
        <Results
          lang={lang}
          messages={messages}
          selected={status.selected}
          report={status.report}
        />
      )}
    </div>
  )
}
