import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { decode, formatReading } from "./core/decode"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function SmdResistorCodeCalculator({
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
  const code = text
    .trim()
    .replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => c.normalize("NFKC"))
    .toUpperCase()
  const result = code ? decode(code) : null
  function choose(mark: string) {
    setText(mark)
    input.current!.value = mark
    input.current!.select()
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.marking}</Label>
          <Button variant="ghost" disabled={!text} onClick={() => choose("")}>
            {m.clear}
          </Button>
        </div>
        <div className="mx-auto w-full max-w-xs rounded-md bg-linear-to-b from-zinc-400 via-zinc-100 to-zinc-400 px-8 shadow-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
          <input
            id={id}
            ref={input}
            dir="ltr"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="h-24 w-full bg-zinc-800 text-center font-mono text-3xl font-semibold tracking-wider text-white uppercase outline-none placeholder:text-zinc-400"
            placeholder="103"
            onChange={(e) => setText(e.currentTarget.value)}
            aria-invalid={typeof result === "string"}
            aria-describedby={id + "result"}
          />
        </div>
        <div className="grid gap-2">
          <span className="text-sm text-muted-foreground">{m.examples}</span>
          <div
            className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-3 lg:grid-cols-6"
            dir="ltr"
          >
            {["103", "1002", "4R7", "68X", "10R", "000"].map((mark) => (
              <Button
                key={mark}
                className="min-h-10 min-w-0 px-1 font-mono"
                variant="outline"
                onClick={() => choose(mark)}
              >
                {mark}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div
        id={id + "result"}
        role="status"
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        {!result ? (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        ) : typeof result === "string" ? (
          <p className="text-sm text-destructive">{m[result]}</p>
        ) : (
          <>
            {result.length > 1 && <p className="text-sm">{m.ambiguous}</p>}
            {result.map((reading) => {
              const { value, detail } = formatReading(reading, lang)
              const kind =
                reading.kind === "EIA-96" ? reading.kind : m[reading.kind]
              return (
                <div
                  key={reading.kind}
                  className="grid min-w-0 gap-2 [&+div]:border-t [&+div]:pt-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm text-muted-foreground">
                      {kind}
                    </span>
                    <ToolCopyButton
                      key={value}
                      value={value}
                      copyLabel={m.copy}
                      copiedLabel={m.copied}
                      failedLabel={m.failed}
                      ariaLabel={m.copy + " " + value}
                    />
                  </div>
                  <strong className="text-3xl tabular-nums" dir="ltr">
                    {value}
                  </strong>
                  {detail && (
                    <p className="text-sm tabular-nums" dir="ltr">
                      {detail}
                    </p>
                  )}
                </div>
              )
            })}
          </>
        )}
      </div>
    </div>
  )
}
