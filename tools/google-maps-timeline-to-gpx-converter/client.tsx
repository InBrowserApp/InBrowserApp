import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, Eraser, Route } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { example } from "./example"
import type { Request, Result, Dates } from "./core/timeline"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const blank = { from: "", to: "" }
const utc = (time: string) => time.replace("T", " ").replace(/(?:\.000)?Z$/, "")
export default function TimelineToGpx({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [file, setFile] = useState<File>()
  const [dates, setDates] = useState<Dates>(blank)
  const [result, setResult] = useState<Result | "busy">()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<Request, Result>(
    () =>
      new Worker(new URL("./conversion.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function read(input: File, range: Dates) {
    setResult("busy")
    run({ file: input, ...range }, setResult, () =>
      setResult({ error: "error" })
    )
  }
  function open(input: File) {
    setFile(input)
    setDates(blank)
    read(input, blank)
  }
  const data =
    result && result !== "busy" && "gpx" in result ? result : undefined
  const error =
    result && result !== "busy" && "error" in result ? result.error : undefined
  const reversed = dates.to !== "" && dates.from > dates.to
  const headers = [m.time, m.lat, m.lon]
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        compactName
        labels={m}
        buttonRef={button}
        icon={Route}
        accept=".json,application/json"
        formats="JSON · UTF-8 · 64 MiB"
        onFile={open}
        example={{
          label: m.example,
          onClick: () =>
            open(new File([JSON.stringify(example)], "Timeline.json")),
        }}
      />
      {file && (
        <section className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-end gap-3">
            {(!error || error === "noMatch") && (
              <>
                {(["from", "to"] as const).map((key) => (
                  <label
                    key={key}
                    className="grid min-w-0 flex-1 basis-full gap-1.5 text-sm font-medium sm:basis-44"
                  >
                    {m[key]}
                    <Input
                      className="h-11 min-w-0 md:text-base dark:scheme-dark"
                      type="date"
                      dir="ltr"
                      max="9999-12-31"
                      value={dates[key]}
                      aria-invalid={reversed}
                      onChange={(e) => {
                        cancel()
                        setDates({ ...dates, [key]: e.target.value })
                        setResult(undefined)
                      }}
                    />
                  </label>
                ))}
                <Button
                  variant="outline"
                  className={action}
                  disabled={reversed || !!result}
                  onClick={() => read(file, dates)}
                >
                  {m.apply}
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              className={action}
              onClick={() => {
                cancel()
                setFile(undefined)
                setResult(undefined)
                button.current?.focus()
              }}
            >
              <Eraser />
              {m.clear}
            </Button>
          </div>
          {reversed || error ? (
            <p role="alert" className="text-destructive">
              {reversed ? m.order : m[error!]}
            </p>
          ) : result === "busy" ? (
            <p role="status">{m.busy}</p>
          ) : null}
          {data && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <dl className="flex flex-wrap gap-x-8 gap-y-2" role="status">
                  {(["points", "segments"] as const).map((key) => (
                    <div key={key}>
                      <dt className="text-sm text-muted-foreground">
                        {m[key]}
                      </dt>
                      <dd className="text-xl font-semibold tabular-nums">
                        {num(key === "points" ? data.count : data.segments)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Button
                  className={action}
                  onClick={() =>
                    downloadBlob(
                      new Blob([data.gpx], { type: "application/gpx+xml" }),
                      "timeline.gpx"
                    )
                  }
                >
                  <Download />
                  {m.download}
                </Button>
              </div>
              <div className="grid gap-1 text-sm">
                <p className="text-muted-foreground">{m.range}</p>
                <bdi className="justify-self-start tabular-nums" dir="ltr">
                  {utc(data.first)} – {utc(data.last)}
                </bdi>
              </div>
              {data.skipped > 0 && (
                <p className="text-sm text-amber-800 dark:text-amber-300">
                  {m.skipped} · {num(data.skipped)}
                </p>
              )}
              <div className="rounded-lg border">
                <table className="w-full table-fixed text-start text-sm tabular-nums">
                  <thead className="bg-muted max-sm:sr-only">
                    <tr>
                      {headers.map((h) => (
                        <th
                          key={h}
                          className="p-2 text-start font-medium first:w-[42%]"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {data.preview.map((p, i) => (
                      <tr
                        key={i}
                        className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-2 max-sm:p-2"
                      >
                        {[utc(p.time), p.lat, p.lon].map((v, j) => (
                          <td
                            key={j}
                            className="min-w-0 align-top [overflow-wrap:anywhere] max-sm:first:col-span-2 sm:p-2"
                          >
                            <span
                              aria-hidden="true"
                              className="block text-xs text-muted-foreground sm:hidden"
                            >
                              {headers[j]}
                            </span>
                            <bdi dir="ltr">{v}</bdi>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-muted-foreground">
                {data.count > 5 && m.preview + " · "}
                {m.note}
              </p>
            </>
          )}
        </section>
      )}
    </div>
  )
}
