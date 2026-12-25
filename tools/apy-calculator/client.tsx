import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { compareRates, maximum, type Known } from "./core/rates"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function ApyCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [known, setKnown] = useState<Known>("nominal")
  const [text, setText] = useState("5")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { invalid, rows, source } = compareRates(text, known, lang)
  const title = known === "nominal" ? m.yield : m.nominal
  const copy = rows
    ? [
        m[known] + ": " + source,
        m.frequency + "\t" + title,
        ...rows.map(({ key, value }) => m[key] + "\t" + value),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <legend className="sr-only">{m.known}</legend>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.known}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => {
              if (text.trim()) setText("")
              else {
                setKnown("nominal")
                setText("5")
              }
              input.current?.focus()
            }}
          >
            {text.trim() ? (
              <>
                <Eraser />
                {m.clear}
              </>
            ) : (
              <>
                <BookOpen />
                {m.example}
              </>
            )}
          </Button>
        </div>
        <div className="grid gap-2">
          {(["nominal", "yield"] as const).map((key) => (
            <label
              key={key}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium has-checked:border-primary has-checked:bg-muted"
            >
              <input
                type="radio"
                name={id}
                value={key}
                checked={known === key}
                onChange={() => setKnown(key)}
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
              />
              {m[key]}
            </label>
          ))}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id} className="leading-snug">
            {m[known]} (%)
          </Label>
          <Input
            id={id}
            dir="ltr"
            ref={input}
            inputMode="decimal"
            autoComplete="off"
            className="h-11 tabular-nums md:text-base"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={invalid}
            aria-describedby={id + "help"}
          />
          {invalid ? (
            <p
              id={id + "help"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalid.replace("{max}", String(maximum[known]))}
            </p>
          ) : (
            <p id={id + "help"} className="text-sm text-muted-foreground">
              {m.hint}
            </p>
          )}
        </div>
      </fieldset>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium" id={id + "out"}>
            {title}
          </h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={button}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {rows ? (
            <table className="w-full text-sm" aria-labelledby={id + "out"}>
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="pb-2 text-start font-normal">{m.frequency}</th>
                  <th className="pb-2 text-end font-normal">%</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {rows.map(({ key, value }) => (
                  <tr key={key}>
                    <th
                      scope="row"
                      className="py-2 pe-2 text-start font-normal"
                    >
                      {m[key]}
                    </th>
                    <td className="py-2 text-end font-medium tabular-nums">
                      <bdi dir="ltr">{value}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
