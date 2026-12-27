import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { blank, example, calculate, duration, type Field } from "./shift"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "min-h-11 h-auto whitespace-normal max-w-full"
export default function ClockOutCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const empty = Object.values(input).every((v) => !v.trim())
  const { errors, notice, clock, next, remaining, span, rounded } = calculate(
    input,
    lang
  )
  const copy = clock ? clock + (next ? " · " + m.next : "") : ""
  function field(k: Field) {
    const error = errors[k]
    const hours = k === "target" || k === "worked"
    return (
      <div className="grid min-w-0 gap-2">
        <Label className="leading-snug" htmlFor={id + k}>
          {m[k]}
        </Label>
        <Input
          id={id + k}
          className="h-11 min-w-0 tabular-nums md:text-base dark:[color-scheme:dark]"
          dir="ltr"
          type={k === "start" ? "time" : "text"}
          inputMode={k === "pause" ? "numeric" : undefined}
          required={k === "target" || k === "start"}
          placeholder={k === "worked" || k === "pause" ? "0" : undefined}
          autoComplete="off"
          value={input[k]}
          onChange={(e) => setInput({ ...input, [k]: e.target.value })}
          aria-invalid={!!error}
          aria-describedby={
            error ? id + k + "error" : hours ? id + "hint" : undefined
          }
        />
        {error && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={row}>
          <h2 className="font-medium">{m.shift}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(empty ? example : blank)
              document.getElementById(id + "start")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {field("start")}
        {field("target")}
        {field("worked")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {field("pause")}
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div className={row}>
          <h2 className="font-medium">{m.end}</h2>
          <ToolCopyButton
            disabled={!ready}
            key={copy}
            className={action}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          <div className="flex flex-wrap items-center gap-2">
            <bdi className="text-3xl font-semibold">{clock ?? "—"}</bdi>
            {next && (
              <span className="rounded-md bg-muted px-2 py-1 text-sm font-medium">
                {m.next}
              </span>
            )}
          </div>
          {notice && (
            <p className="text-sm text-muted-foreground">{m[notice]}</p>
          )}
          {remaining !== undefined && (
            <div className={row + " border-t pt-3"}>
              {m.remaining}
              <bdi dir="ltr" className="font-medium">
                {duration(remaining)}
              </bdi>
            </div>
          )}
          {span !== undefined && (
            <div className={row}>
              {m.span}
              <bdi dir="ltr" className="font-medium">
                {duration(span)}
              </bdi>
            </div>
          )}
          {rounded && (
            <p className="text-sm text-muted-foreground">{m.round}</p>
          )}
        </div>
      </section>
    </div>
  )
}
