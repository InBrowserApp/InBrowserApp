import { useEffect, useId, useMemo, useRef, useState } from "react"
import { ContactRound, Download, Plus, Upload, X } from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cn } from "@workspace/ui/lib/utils"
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
  const input = useRef<HTMLInputElement>(null)
  const picker = useRef<HTMLButtonElement>(null)
  const worker = useRef<Worker | null>(null)
  const nextId = useRef(0)
  const [entries, setEntries] = useState<Entry[]>([])
  const [dragging, setDragging] = useState(false)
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
    if (!files.length) return
    const batch = files.map((file) => ({ id: nextId.current++, file }))
    setEntries((old) => [
      ...old,
      ...batch.map(({ id, file }) => ({ id, name: file.name })),
    ])
    if (!entries.length) requestAnimationFrame(() => picker.current?.focus())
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
    <ToolPanelCard
      className={cn(dragging && "ring-2 ring-primary")}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        event.dataTransfer.dropEffect = "copy"
        setDragging(true)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setDragging(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setDragging(false)
        add(Array.from(event.dataTransfer.files))
      }}
    >
      <ToolPanelCardContent className="gap-4">
        <input
          ref={input}
          type="file"
          accept=".vcf,.vcard,text/vcard,text/x-vcard"
          multiple
          hidden
          onChange={(event) => {
            add(Array.from(event.currentTarget.files ?? []))
            event.currentTarget.value = ""
          }}
        />
        {entries.length ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-medium">{m.files}</h2>
              <Button
                ref={picker}
                variant="outline"
                size="sm"
                className="min-h-11 sm:min-h-8"
                onClick={() => input.current?.click()}
              >
                <Plus aria-hidden="true" data-icon="inline-start" />
                {m.add}
              </Button>
            </div>
            <ul aria-label={m.files} className="divide-y rounded-lg border">
              {entries.map(({ id, name, cards }) => (
                <li
                  key={id}
                  className="flex min-w-0 items-center gap-3 py-2 ps-3 pe-2"
                >
                  <ContactRound
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium wrap-anywhere">
                      <bdi>{name}</bdi>
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 text-xs",
                        cards === "unreadable"
                          ? "text-destructive"
                          : "text-muted-foreground"
                      )}
                    >
                      {cards === "unreadable" ? (
                        m.unreadable
                      ) : cards ? (
                        <>
                          {m.fileCards} <span aria-hidden="true">·</span>{" "}
                          <bdi>{format.format(cards.length)}</bdi>
                        </>
                      ) : (
                        m.reading
                      )}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11 shrink-0 sm:size-8"
                    aria-label={m.remove.replace("{name}", () => name)}
                    onClick={(event) => {
                      setEntries((old) =>
                        old.filter((entry) => entry.id !== id)
                      )
                      if (event.detail === 0)
                        requestAnimationFrame(() => picker.current?.focus())
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
            {output.length > 0 && (
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Checkbox
                      id={deduplicateId}
                      className="mt-1"
                      checked={deduplicate}
                      aria-describedby={`${deduplicateId}-help`}
                      onCheckedChange={(checked) =>
                        setDeduplicate(checked === true)
                      }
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
                  <dl className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
                    {stats.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd className="text-base font-semibold text-foreground">
                          {format.format(value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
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
          </>
        ) : (
          <>
            <Button
              ref={picker}
              variant="ghost"
              aria-label={m.choose}
              className="h-auto min-h-44 w-full flex-col gap-2 rounded-lg border border-dashed border-border bg-muted/25 px-4 py-7 whitespace-normal"
              onClick={() => input.current?.click()}
            >
              <Upload
                className="mb-1 size-7 text-muted-foreground"
                aria-hidden="true"
              />
              <span>{m.choose}</span>
              <span className="font-normal text-muted-foreground">
                {m.drop}
              </span>
              <bdi className="mt-1 text-xs font-normal text-muted-foreground">
                .vcf, .vcard
              </bdi>
            </Button>
            <Button
              variant="outline"
              className="h-auto min-h-11 self-center whitespace-normal sm:min-h-8"
              onClick={() => {
                add(sampleFiles())
              }}
            >
              {m.example}
            </Button>
          </>
        )}
        <div role="status" className="sr-only">
          {reading
            ? m.reading
            : entries.length > 0 &&
              stats
                .map(([label, value]) => `${label} ${format.format(value)}`)
                .join(". ")}
        </div>
        <p className="text-xs text-muted-foreground">{m.privacy}</p>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
