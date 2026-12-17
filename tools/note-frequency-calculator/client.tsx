import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, type Source } from "./core/pitch"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function NoteFrequencyCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const [{ source, value }, setInput] = useState<{
    source: Source
    value: string
  }>({ source: "note", value: "C4" })
  const [reference, setReference] = useState("440")
  const { result, error } = calculate(source, value, reference, lang)
  const empty = !value.trim() && reference === "440"
  const hz = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 6, useGrouping: false })
  const values = {
    note: result?.note ?? "",
    midi: result ? String(result.midi) : "",
    hz: result ? hz(result.target) : "",
    [source]: value,
    reference,
  }
  const cents = result?.cents.toLocaleString(lang, {
    signDisplay: "exceptZero",
    maximumFractionDigits: 2,
  })
  const rows = result
    ? ([
        [m.midi, String(result.midi)],
        [m.target, hz(result.target) + " Hz"],
        [m.cents, cents!],
      ] as const)
    : []
  const copy = result
    ? [
        [m.result, result.label],
        [m.hz, hz(result.frequency)],
        ...rows,
        [m.reference, reference.trim()],
      ]
        .map(
          ([label, text]) =>
            label +
            " " +
            (lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.input}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setReference("440")
              setInput(
                empty
                  ? { source: "hz", value: "445" }
                  : { source: "note", value: "" }
              )
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          {(["note", "midi", "hz", "reference"] as const).map((k) => {
            const invalid =
              error !== undefined &&
              (error === "refError" ? k === "reference" : k === source)
            return (
              <div
                key={k}
                className={
                  "row-span-3 grid min-w-0 grid-rows-subgrid gap-2 " +
                  (k === "hz"
                    ? "col-span-2"
                    : k === "reference"
                      ? "col-span-2 border-t pt-4"
                      : "")
                }
              >
                <Label htmlFor={id + k} className="block self-end leading-snug">
                  {m[k]}
                </Label>
                <Input
                  id={id + k}
                  dir="ltr"
                  className="h-11 min-w-0 font-mono md:text-base"
                  autoComplete="off"
                  spellCheck={false}
                  ref={k === "note" ? first : undefined}
                  inputMode={
                    k === "note" ? "text" : k === "midi" ? "numeric" : "decimal"
                  }
                  value={values[k]}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? id + "error" : undefined}
                  onChange={(e) =>
                    k === "reference"
                      ? setReference(e.currentTarget.value)
                      : setInput({ source: k, value: e.currentTarget.value })
                  }
                />
                {invalid && (
                  <p
                    role="alert"
                    id={id + "error"}
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </fieldset>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.result}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 max-w-full whitespace-normal"
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-4">
          {result ? (
            <>
              <bdi
                dir="ltr"
                className="rounded-lg bg-muted p-4 text-center text-3xl font-semibold"
              >
                {result.label}
              </bdi>
              <dl className="divide-y">
                {rows.map(([name, text]) => (
                  <div
                    key={name}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3"
                  >
                    <dt className="text-sm text-muted-foreground">{name}</dt>
                    <dd dir="ltr" className="font-medium tabular-nums">
                      {text}
                    </dd>
                  </div>
                ))}
              </dl>
              {result.cents !== 0 && (
                <p className="text-sm text-muted-foreground">
                  {result.cents > 0 ? m.high : m.low}
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {error ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
