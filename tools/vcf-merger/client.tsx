import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ContactRound, Download } from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  FileMergePanel,
  FileMergeStats,
} from "@workspace/ui/components/tool/file-merge-panel"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { mergeCards, type ReadReply, type ReadRequest } from "./merge"
import { sampleFiles } from "./sample"
import type catalog from "./messages/en.json"

type Entry = {
  id: number
  name: string
  cards?: ReadReply["cards"]
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof catalog
}) {
  const worker = useRef<Worker | null>(null)
  const nextId = useRef(0)
  const [entries, setEntries] = useState<Entry[]>([])
  const [deduplicate, setDeduplicate] = useState(true)
  const deduplicateId = useId()
  const format = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const { output, duplicates } = useMemo(
    () =>
      mergeCards(
        entries.flatMap((entry) =>
          Array.isArray(entry.cards) ? entry.cards : []
        ),
        deduplicate
      ),
    [entries, deduplicate]
  )
  const reading = entries.some((entry) => entry.cards === undefined)
  const excluded = entries.filter(
    (entry) => entry.cards === "unreadable"
  ).length
  const stats: [string, number][] = [
    [m.outputCards, output.length],
    [m.duplicates, duplicates],
  ]
  if (excluded) stats.push([m.excluded, excluded])

  useEffect(() => () => worker.current?.terminate(), [])

  function failRead() {
    worker.current?.terminate()
    worker.current = null
    setEntries((old) =>
      old.map((entry) =>
        entry.cards ? entry : { ...entry, cards: "unreadable" }
      )
    )
  }

  function add(files: File[]) {
    const batch = files.map((file) => ({ id: nextId.current++, file }))
    setEntries((old) => [
      ...old,
      ...batch.map(({ id, file }) => ({ id, name: file.name })),
    ])
    try {
      if (!worker.current) {
        const instance = new Worker(new URL("./worker.ts", import.meta.url), {
          type: "module",
        })
        instance.onmessage = ({
          data: { id, cards },
        }: MessageEvent<ReadReply>) => {
          setEntries((old) =>
            old.map((entry) => (entry.id === id ? { ...entry, cards } : entry))
          )
        }
        instance.onerror = instance.onmessageerror = failRead
        worker.current = instance
      }
      worker.current.postMessage(batch satisfies ReadRequest)
    } catch {
      failRead()
    }
  }

  return (
    <FileMergePanel
      lang={lang}
      accept=".vcf,.vcard,text/vcard,text/x-vcard"
      formats=".vcf, .vcard"
      icon={ContactRound}
      messages={{ ...m, fileItems: m.fileCards }}
      files={entries.map(({ id, name, cards }) => ({
        id,
        name,
        count: Array.isArray(cards) ? cards.length : cards,
      }))}
      onAdd={add}
      onRemove={(id) =>
        setEntries((old) => old.filter((entry) => entry.id !== id))
      }
      sample={sampleFiles}
    >
      {output.length > 0 && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <Checkbox
                id={deduplicateId}
                className="mt-1"
                checked={deduplicate}
                aria-describedby={`${deduplicateId}-help`}
                onCheckedChange={(checked) => setDeduplicate(checked === true)}
              />
              <div className="min-w-0">
                <label
                  htmlFor={deduplicateId}
                  className="cursor-pointer text-sm font-medium"
                >
                  {m.deduplicate}
                </label>
                <p
                  id={`${deduplicateId}-help`}
                  className="text-xs text-muted-foreground"
                >
                  {m.deduplicateHelp}
                </p>
              </div>
            </div>
            <FileMergeStats stats={stats} format={format} />
          </div>
          <Button
            className="h-auto min-h-11 w-full whitespace-normal sm:w-auto"
            disabled={reading}
            onClick={() =>
              downloadBlob(
                new Blob(output, { type: "text/vcard" }),
                "merged-contacts.vcf"
              )
            }
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      )}
      <div role="status" className="sr-only">
        {reading
          ? m.reading
          : entries.length > 0 &&
            stats
              .map(([label, value]) => `${label} ${format.format(value)}`)
              .join(". ")}
      </div>
    </FileMergePanel>
  )
}
