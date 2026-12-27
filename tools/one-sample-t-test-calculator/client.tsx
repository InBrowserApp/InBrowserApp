import { useEffect, useId, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Button } from "@workspace/ui/components/ui/button"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  examples,
  formatResult,
  type Alternative,
} from "./core/test-mean"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = {
  raw: { data: "", target: "" },
  summary: { n: "", mean: "", sd: "", target: "" },
}
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const header = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const rows = [
  "p",
  "difference",
  "interval",
  "t",
  "df",
  "n",
  "mean",
  "sd",
  "target",
] as const
export default function OneSampleTTestCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [mode, setMode] = useState<keyof typeof blank>("raw")
  const [samples, setSamples] = useState(blank)
  const [alternative, setAlternative] = useState<Alternative>("two")
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null)
  const sample = samples[mode]
  const empty = Object.values(sample).every((s) => !s.trim())
  const { errors, row, precision, result } = calculate(
    sample,
    alternative,
    lang
  )
  const values = result && formatResult(result, lang)
  const copy = values
    ? [
        m.test,
        m[alternative],
        ...rows.map(
          (k) =>
            m[k] +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + values[k] + "\u2069"
              : values[k])
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={header}>
          <h2 className="font-semibold" id={id + "sample"}>
            {m.sample}
          </h2>
          <Button
            className={action}
            variant="outline"
            onClick={() => {
              setSamples({
                ...samples,
                [mode]: empty ? examples[mode] : blank[mode],
              })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id + "sample"}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {(["raw", "summary"] as const).map((k) => (
            <Button
              key={k}
              className={action + " min-w-0 flex-auto px-2"}
              variant={mode === k ? "default" : "ghost"}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {Object.entries(sample).map(([key, value], i) => {
          const k = key as keyof typeof errors
          const err = errors[k]
          const props = {
            id: id + k,
            dir: "ltr",
            value,
            ref:
              i === 0
                ? (e: HTMLTextAreaElement | HTMLInputElement | null) => {
                    first.current = e
                  }
                : undefined,
            spellCheck: false,
            "aria-invalid": !!err,
            "aria-describedby": err
              ? id + k + "err"
              : k === "data"
                ? id + "hint"
                : undefined,
            onChange: (
              e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
            ) =>
              setSamples({
                ...samples,
                [mode]: { ...sample, [k]: e.target.value },
              }),
          }
          return (
            <div className="grid gap-1.5" key={k}>
              <label className="text-sm font-medium" htmlFor={id + k}>
                {m[k]}
              </label>
              {k === "data" ? (
                <>
                  <Textarea
                    {...props}
                    className="field-sizing-fixed h-32 resize-y tabular-nums md:text-base"
                  />
                  <p id={id + "hint"} className="text-sm text-muted-foreground">
                    {m.hint}
                  </p>
                </>
              ) : (
                <Input
                  {...props}
                  className="h-11 tabular-nums md:text-base"
                  autoComplete="off"
                  inputMode={
                    k === "n" ? "numeric" : k === "sd" ? "decimal" : "text"
                  }
                />
              )}
              {err && (
                <p
                  role="alert"
                  className="text-sm text-destructive"
                  id={id + k + "err"}
                >
                  {err === "invalid"
                    ? m.invalid.replace("{row}", row!.toLocaleString(lang))
                    : m[err]}
                </p>
              )}
            </div>
          )
        })}
        <fieldset className="grid gap-1">
          <legend className="mb-1 text-sm font-medium">{m.alternative}</legend>
          {(["two", "less", "greater"] as const).map((k) => (
            <label
              className="flex min-h-10 cursor-pointer items-center gap-2 text-sm has-checked:font-medium"
              key={k}
            >
              <input
                type="radio"
                className="size-4 shrink-0 accent-primary dark:scheme-dark"
                name={id}
                checked={alternative === k}
                onChange={() => setAlternative(k)}
              />
              {m[k]}
            </label>
          ))}
        </fieldset>
      </fieldset>
      <section className={panel}>
        <div className={header}>
          <h2 className="font-semibold">{m.test}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite">
          {values ? (
            <>
              <p className="mb-2 text-sm text-muted-foreground">
                {m[alternative]}
              </p>
              <dl className="divide-y">
                {rows.map((k) => (
                  <div
                    key={k}
                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2 text-sm"
                  >
                    <dt>{m[k]}</dt>
                    <dd className="grow text-end font-semibold tabular-nums">
                      <bdi
                        dir="ltr"
                        className={k === "p" ? "text-xl" : "text-base"}
                      >
                        {values[k]}
                      </bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : precision ? (
            <p role="alert" className="text-sm text-destructive">
              {m.precision}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
