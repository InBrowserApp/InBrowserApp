import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { readCapacitor } from "./core/capacitance"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function CapacitorCodeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [text, setText] = useState("")
  useEffect(() => setText(input.current!.value), [])
  const reading = readCapacitor(text, lang)
  const error = typeof reading === "string" ? reading : undefined
  const result = typeof reading === "object" ? reading : undefined
  const details = result?.details
  const copy = result
    ? [
        result.code + " = " + result.values.join(" = "),
        ...(details ? [details.tolerance + " (" + details.range + ")"] : []),
      ].join("\n")
    : ""
  function choose(value: string) {
    setText(value)
    input.current!.value = value
    input.current!.select()
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="leading-snug">
            {m.input}
          </Label>
          <Button variant="ghost" disabled={!text} onClick={() => choose("")}>
            {m.clear}
          </Button>
        </div>
        <Input
          id={id}
          ref={input}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          placeholder="104"
          onChange={(e) => setText(e.target.value)}
          className="h-14 text-center font-mono text-2xl md:text-2xl"
          aria-invalid={!!error}
          aria-describedby={id + "Hint " + id + "Result"}
        />
        <p className="text-sm text-muted-foreground" id={id + "Hint"}>
          {m.hint}
        </p>
        <div className="grid gap-2">
          <span className="text-sm font-medium">{m.examples}</span>
          <div className="grid grid-cols-3 gap-2" dir="ltr">
            {["104", "473J", "105K", "479", "100 nF", "22 µF"].map((value) => (
              <Button
                key={value}
                variant="outline"
                className="min-h-10 min-w-0 px-1 font-mono"
                onClick={() => choose(value)}
              >
                {value}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid min-w-0 content-center gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.code}</span>
          {result && (
            <ToolCopyButton
              key={copy}
              value={copy}
              className="h-auto min-h-10 max-w-full whitespace-normal"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div
          id={id + "Result"}
          role="status"
          className="grid min-w-0 gap-3 tabular-nums"
        >
          <div className="flex flex-wrap items-center gap-5">
            <div className="relative mb-5 grid size-24 shrink-0 place-items-center rounded-full border border-amber-800/50 bg-radial-[at_35%_25%] from-amber-200 via-amber-400 to-amber-600 shadow-inner before:absolute before:top-[95%] before:h-6 before:w-10 before:border-x-[3px] before:border-zinc-400">
              <span className="sr-only">{m.code}</span>
              <bdi
                dir="ltr"
                className="font-mono text-xl font-bold text-amber-950"
              >
                {result?.code ?? "—"}
              </bdi>
            </div>
            {result && (
              <div className="grid min-w-0 flex-1 basis-36 gap-1">
                <span className="text-sm text-muted-foreground">{m.value}</span>
                <bdi dir="ltr" className="text-3xl font-semibold">
                  {result.values[result.best]}
                </bdi>
                {result.values.map(
                  (v, i) =>
                    i !== result.best && (
                      <bdi dir="ltr" key={v} className="text-sm">
                        {v}
                      </bdi>
                    )
                )}
              </div>
            )}
          </div>
          {details && (
            <dl className="grid gap-2 border-t pt-3 text-sm">
              <div className="flex flex-wrap justify-between gap-x-3">
                <dt>{m.tolerance}</dt>
                <dd dir="ltr" className="font-medium">
                  {details.tolerance}
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-3">
                <dt>{m.range}</dt>
                <dd dir="ltr" className="font-medium">
                  {details.range}
                </dd>
              </div>
            </dl>
          )}
          {!result && (
            <p
              className={
                error
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {error ? m[error] : m.empty}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
