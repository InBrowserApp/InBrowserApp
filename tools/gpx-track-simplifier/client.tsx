import { useId, useMemo, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, Route } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import type { Result } from "./worker"
import { type Track, exportGpx, preview } from "./core/gpx"
import { example } from "./example"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { messages: Messages; lang: string }
type Source = { name: string; track: Track }
const button = "h-auto min-h-10 max-w-full whitespace-normal"

function Editor({ messages: m, lang, track, name }: Props & Source) {
  const id = useId()
  const [input, setInput] = useState(
    String(Math.max(track.minimum, Math.min(5000, Math.floor(track.total / 2))))
  )
  const [original, setOriginal] = useState(false)
  const limit = Number(input)
  const valid = Number.isSafeInteger(limit) && limit >= track.minimum
  const canReduce = valid && limit < track.total
  const before = useMemo(() => preview(track, track.total), [track])
  const after = useMemo(
    () => (canReduce ? preview(track, limit) : before),
    [track, before, canReduce, limit]
  )
  const number = new Intl.NumberFormat(lang)
  const distance = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 3,
  })
  const showingOriginal = original || !canReduce
  function download() {
    const blob = new Blob([exportGpx(track, limit)], {
      type: "application/gpx+xml",
    })
    const suffix = "-simplified.gpx"
    downloadBlob(
      blob,
      fitDownloadName(name.replace(/\.gpx$/i, ""), suffix.length) + suffix
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(18rem,1fr)_minmax(0,1.6fr)]">
      <div className="grid min-w-0 gap-4 rounded-xl border p-4">
        <div className="grid gap-1.5">
          <Label className="leading-snug" htmlFor={id}>
            {m.limit}
          </Label>
          <Input
            id={id}
            type="number"
            inputMode="numeric"
            min={track.minimum}
            step={1}
            dir="ltr"
            className="h-11 md:text-base"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setOriginal(false)
            }}
            aria-invalid={!valid}
            aria-describedby={id + "hint"}
          />
          <p
            id={id + "hint"}
            className={
              valid
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {valid
              ? m.hint
              : m.minimum.replace("{min}", number.format(track.minimum))}
          </p>
        </div>
        <div role="status" className="grid gap-3">
          <table className="w-full text-start text-sm tabular-nums max-sm:text-[13px]">
            <thead>
              <tr>
                <td />
                {(["original", "simplified"] as const).map((k) => (
                  <th
                    key={k}
                    scope="col"
                    className="ps-1.5 pb-2 text-end font-semibold [overflow-wrap:normal]"
                  >
                    {m[k]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(["points", "distance"] as const).map((k) => (
                <tr key={k} className="border-t">
                  <th
                    scope="row"
                    className="py-2 text-start font-normal text-muted-foreground"
                  >
                    {m[k]}
                  </th>
                  {[before, valid ? after : null].map((v, i) => (
                    <td key={i} className="ps-1.5 text-end">
                      <bdi>
                        {v
                          ? k === "points"
                            ? number.format(v.count)
                            : distance.format(v.distance / 1000)
                          : "—"}
                      </bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {valid && limit >= track.total && (
            <p className="text-sm">{m.unchanged}</p>
          )}
        </div>
        <Button className={button} onClick={download} disabled={!canReduce}>
          <Download aria-hidden="true" />
          {m.download}
        </Button>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
      <div className="grid min-w-0 gap-3">
        <div
          role="group"
          aria-label={m.compare}
          className="flex flex-wrap gap-2"
        >
          {(["original", "simplified"] as const).map((k) => {
            const active = showingOriginal === (k === "original")
            return (
              <Button
                key={k}
                className={button}
                variant={active ? "default" : "outline"}
                size="sm"
                aria-pressed={active}
                disabled={!canReduce && k === "simplified"}
                onClick={() => setOriginal(k === "original")}
              >
                {m[k]}
              </Button>
            )
          })}
        </div>
        <OfflineMap
          messages={m}
          features={(showingOriginal ? before : after).features}
          preserveView
          wrapLand
        />
      </div>
    </div>
  )
}

export default function Client({ messages, lang }: Props) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result | "busy">()
  const { run } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function open(file: File) {
    setName(file.name)
    setResult("busy")
    run(file, setResult, () => setResult("invalid"))
  }
  return (
    <div className="grid min-w-0 gap-4">
      <FileDropPicker
        name={name}
        compactName
        accept=".gpx,application/gpx+xml"
        formats=".gpx · 32 MiB"
        icon={Route}
        labels={messages}
        example={{
          label: messages.example,
          onClick: () => open(new File([example], "loop.gpx")),
        }}
        onFile={open}
      />
      {typeof result === "string" && (
        <p
          role={result === "busy" ? "status" : "alert"}
          className={result === "busy" ? "text-sm" : "text-sm text-destructive"}
        >
          {messages[result]}
        </p>
      )}
      {typeof result === "object" && (
        <Editor name={name} track={result} messages={messages} lang={lang} />
      )}
    </div>
  )
}
