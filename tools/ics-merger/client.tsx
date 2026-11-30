import { useEffect, useMemo, useRef, useState } from "react"
import { CalendarDays, Download } from "@workspace/ui/icons"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  FileMergePanel,
  FileMergeStats,
} from "@workspace/ui/components/tool/file-merge-panel"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { sampleFiles } from "./sample"
import type { MergeReply, MergeRequest } from "./worker"
import type catalog from "./messages/en.json"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof catalog
}) {
  const worker = useRef<Worker | null>(null)
  const nextId = useRef(0)
  const [selection, setSelection] = useState<MergeRequest>({
    revision: 0,
    files: [],
  })
  const [reply, setReply] = useState<MergeReply>()
  const format = useMemo(() => new Intl.NumberFormat(lang), [lang])

  useEffect(() => () => worker.current?.terminate(), [])
  useEffect(() => {
    if (!selection.files.length) {
      worker.current?.terminate()
      worker.current = null
      return
    }
    function fail() {
      worker.current?.terminate()
      worker.current = null
      setReply({
        revision: selection.revision,
        counts: new Map(selection.files.map(({ id }) => [id, "unreadable"])),
        count: 0,
        duplicates: 0,
      })
    }
    try {
      const instance =
        worker.current ??
        new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
      instance.onmessage = ({ data }: MessageEvent<MergeReply>) => {
        if (data.revision === selection.revision) setReply(data)
      }
      instance.onerror = instance.onmessageerror = fail
      worker.current = instance
      instance.postMessage(selection)
    } catch {
      fail()
    }
  }, [selection])

  function add(files: File[]) {
    const batch = files.map((file) => ({ id: nextId.current++, file }))
    setSelection((previous) => ({
      revision: previous.revision + 1,
      files: [...previous.files, ...batch],
    }))
  }

  function remove(id: number) {
    setSelection((previous) => ({
      revision: previous.revision + 1,
      files: previous.files.filter((entry) => entry.id !== id),
    }))
  }

  const ready = reply?.revision === selection.revision ? reply : undefined
  const { output, count, duplicates, conflict } = ready ?? {}
  const [beforeZone, afterZone] = m.zoneConflict.split("{zone}")
  const reading = selection.files.length > 0 && !ready
  const excluded = Array.from(ready?.counts.values() ?? []).filter(
    (value) => value === "unreadable"
  ).length
  const stats: [string, number][] = [
    [m.outputItems, count ?? 0],
    [m.duplicates, duplicates ?? 0],
  ]
  if (excluded) stats.push([m.excluded, excluded])
  const fileRows = selection.files.map(({ id, file }) => ({
    id,
    name: file.name,
    count: reply?.counts.get(id),
  }))

  return (
    <FileMergePanel
      lang={lang}
      accept=".ics,.ical,text/calendar"
      formats=".ics"
      icon={CalendarDays}
      messages={m}
      files={fileRows}
      onAdd={add}
      onRemove={remove}
      sample={sampleFiles}
    >
      {conflict && (
        <Alert variant="destructive" className="text-start">
          <AlertDescription>
            <p>
              {beforeZone}
              <bdi>{conflict.zone}</bdi>
              {afterZone}
            </p>
            <ul className="list-disc ps-5">
              {fileRows
                .filter(({ id }) => conflict.files.includes(id))
                .map(({ id, name }) => (
                  <li key={id} className="wrap-anywhere">
                    <bdi>{name}</bdi>
                  </li>
                ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}
      {ready && !conflict && selection.files.length > 0 && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          <FileMergeStats stats={stats} format={format} />
          {output && count ? (
            <Button
              className="h-auto min-h-11 w-full whitespace-normal sm:w-auto"
              onClick={() => downloadBlob(output, "merged-calendar.ics")}
            >
              <Download aria-hidden="true" data-icon="inline-start" />
              {m.download}
            </Button>
          ) : null}
        </div>
      )}
      <div role="status" className="sr-only">
        {reading
          ? m.reading
          : ready &&
            !conflict &&
            stats
              .map(([label, value]) => `${label} ${format.format(value)}`)
              .join(". ")}
      </div>
    </FileMergePanel>
  )
}
