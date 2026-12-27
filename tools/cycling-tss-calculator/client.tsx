import { useId, useState, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ToolOpenTextFile } from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import { blank, example, calculate, type Field, type Ride } from "./core/score"
import type { ImportResult } from "./fit"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
type Status = Exclude<ImportResult, object> | "loading" | "loaded"
export default function CyclingTssCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [base, setBase] = useState(blank)
  const [edits, setEdits] = useState<Partial<Ride>>({})
  const ride = { ...base, ...edits }
  const [status, setStatus] = useState<Status>()
  const id = useId()
  const { run, cancel } = useWorkerTask<File, ImportResult>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  function reset(next: Ride) {
    cancel()
    setStatus(undefined)
    setBase(next)
    setEdits({})
  }
  function open(file: File) {
    // A failed import must not mix a new ride with example or previous FIT values.
    setBase(blank)
    setStatus("loading")
    run(
      file,
      (reply) => {
        if (typeof reply === "string") {
          setStatus(reply)
          return
        }
        const { watts, milliseconds: ms } = reply
        const format = new Intl.NumberFormat(lang, { useGrouping: false })
          .format
        setEdits((current) => ({ ftp: current.ftp ?? "" }))
        setBase({
          ...blank,
          np: format(watts),
          hours: format(Math.floor(ms / 3600000)),
          minutes: format(Math.floor(ms / 60000) % 60),
          seconds: format((ms % 60000) / 1000),
        })
        setStatus("loaded")
      },
      () => setStatus("invalid")
    )
  }
  const { invalid, result } = calculate(ride, lang)
  const failed = status && status !== "loaded" && status !== "loading"
  const score = !status || status === "loaded" ? result : undefined
  const keys = ["tss", "intensity", "perHour", "duration"] as const
  const copy = score
    ? [
        m.ftp + ": " + ride.ftp.trim() + " W",
        m.np + ": " + ride.np.trim() + " W",
        ...keys.map((k) => m[k] + ": " + score[k]),
      ].join("\n")
    : ""
  const hasInput = Object.values(ride).some(Boolean) || status
  const powerError = invalid.some((k) => k === "ftp" || k === "np")
  const timeError = invalid.some((k) => k !== "ftp" && k !== "np")
  function field(key: Field) {
    const power = key === "ftp" || key === "np"
    const bad = invalid.includes(key)
    return (
      <label
        key={key}
        className="grid min-w-0 content-end gap-2 text-sm font-medium"
      >
        <span>
          {m[key]}
          {power && " (W)"}
        </span>
        <Input
          dir="ltr"
          inputMode={key === "seconds" ? "decimal" : "numeric"}
          className="h-11 min-w-0 tabular-nums md:text-base"
          autoComplete="off"
          aria-invalid={bad}
          aria-describedby={bad ? id + (power ? "power" : "time") : undefined}
          placeholder={power ? undefined : "0"}
          value={ride[key]}
          onChange={(e) => {
            const value = e.target.value
            if (key !== "ftp") {
              cancel()
              setStatus(undefined)
            }
            setEdits((current) => ({ ...current, [key]: value }))
          }}
        />
      </label>
    )
  }
  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.ride}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => reset(hasInput ? blank : example)}
          >
            {hasInput ? m.clear : m.example}
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] items-end gap-3">
          {field("ftp")}
          {field("np")}
        </div>
        {powerError && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + "power"}
          >
            {m.powerError}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <fieldset className="grid min-w-0 grid-cols-3 items-end gap-2">
          <legend className="mb-2 text-sm font-medium">{m.duration}</legend>
          {field("hours")}
          {field("minutes")}
          {field("seconds")}
        </fieldset>
        {timeError && (
          <p role="alert" id={id + "time"} className="text-sm text-destructive">
            {m.durationError}
          </p>
        )}
        <div className="grid min-w-0 gap-2 border-t pt-4 text-sm text-muted-foreground [&_button]:h-auto [&_button]:min-h-10 [&_button]:whitespace-normal [&_button]:text-foreground">
          <ToolOpenTextFile accept=".fit" label={m.import} onFile={open} />
          <p>{m.privacy}</p>
          {status && (
            <p
              role={failed ? "alert" : "status"}
              className={failed ? "text-destructive" : "text-foreground"}
            >
              {m[status]}
            </p>
          )}
        </div>
      </fieldset>
      <div className={panel}>
        <div role="status" className="grid gap-3">
          <h2 className="font-medium">{m.tss}</h2>
          <bdi className="text-4xl font-semibold tabular-nums">
            {score?.tss ?? "—"}
          </bdi>
          {score ? (
            <dl className="grid gap-3 border-t pt-4">
              {keys.slice(1).map((k) => (
                <div key={k} className={bar}>
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi dir="ltr">{score[k]}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            !invalid.length &&
            !status && (
              <p className="text-sm text-muted-foreground">{m.empty}</p>
            )
          )}
        </div>
        <ToolCopyButton
          key={copy}
          value={copy}
          variant="default"
          size="default"
          className={action}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </div>
    </div>
  )
}
