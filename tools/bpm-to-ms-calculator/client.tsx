import { useState, useId, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { timings, variants } from "./core/timing"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function BpmToMsCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [tempo, setTempo] = useState("120")
  const rows = timings(tempo, lang)
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 2,
  })
  const invalid = !rows && !!tempo.trim()
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="grid grid-cols-2 items-end gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <Label htmlFor={id} className="leading-snug">
            {m.tempo}
          </Label>
          <Input
            id={id}
            dir="ltr"
            className="h-12 max-w-xs font-mono md:text-lg"
            inputMode="decimal"
            autoComplete="off"
            value={tempo}
            placeholder="120"
            aria-invalid={invalid}
            aria-describedby={invalid ? id + "-error" : undefined}
            onChange={(e) => setTempo(e.currentTarget.value)}
          />
        </div>
        <div className="grid gap-2">
          <span
            id={id + "-beat"}
            className="text-sm font-medium text-muted-foreground"
          >
            {m.beat}
          </span>
          <output
            aria-labelledby={id + "-beat"}
            htmlFor={id}
            dir="ltr"
            className="flex min-h-12 flex-wrap items-center gap-1 text-xl font-semibold tabular-nums sm:text-3xl"
          >
            {rows ? (
              <>
                {format.format(Number(rows[2]!.times[0]))}{" "}
                <span className="text-base font-normal text-muted-foreground">
                  ms
                </span>
              </>
            ) : (
              "—"
            )}
          </output>
        </div>
      </div>
      {invalid && (
        <p role="alert" id={id + "-error"} className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      {rows && <DelayTable key={tempo} rows={rows} format={format} m={m} />}
    </fieldset>
  )
}

function DelayTable({
  rows,
  format,
  m,
}: {
  rows: NonNullable<ReturnType<typeof timings>>
  format: Intl.NumberFormat
  m: Messages
}) {
  const [feedback, setFeedback] = useState<{
    time: string
    ok: boolean
  } | null>(null)
  async function copy(time: string) {
    try {
      await navigator.clipboard.writeText(time)
      setFeedback({ time, ok: true })
    } catch {
      setFeedback({ time, ok: false })
    }
  }
  return (
    <div className="grid min-w-0 gap-2">
      <p
        role="status"
        className="grid text-sm text-muted-foreground [&>span]:col-start-1 [&>span]:row-start-1"
      >
        <span className={feedback ? "invisible" : undefined}>{m.hint}</span>
        {feedback &&
          (feedback.ok ? (
            <span>
              {m.copied} <bdi>{feedback.time} ms</bdi>
            </span>
          ) : (
            <span className="text-destructive">{m.failed}</span>
          ))}
      </p>
      <div className="rounded-xl border">
        <table className="w-full table-fixed text-center text-xs sm:text-sm">
          <thead className="bg-muted/60">
            <tr>
              <th scope="col" className="w-[18%] px-1 py-3 font-medium">
                {m.note}
              </th>
              {variants.map((kind) => (
                <th key={kind} scope="col" className="px-1 py-3 font-medium">
                  {m[kind]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ note, times }) => (
              <tr key={note} className="border-t">
                <th dir="ltr" scope="row" className="font-medium">
                  {note}
                </th>
                {times.map((time, i) => {
                  const value = format.format(Number(time))
                  return (
                    <td key={i} className="p-0.5 sm:p-1">
                      <Button
                        type="button"
                        dir="ltr"
                        variant={
                          feedback?.time === time && feedback.ok
                            ? "secondary"
                            : "ghost"
                        }
                        className="h-11 w-full cursor-pointer px-0 text-xs tabular-nums sm:text-base"
                        aria-label={`${m.copy} ${note} ${m[variants[i]!]} ${value} ms`}
                        onClick={() => void copy(time)}
                      >
                        {value}
                      </Button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
