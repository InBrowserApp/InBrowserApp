import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  blank,
  modes,
  symbols,
  type Field,
  type Unit,
  type Mode,
} from "./core/scale"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const actions =
  "flex flex-wrap items-center justify-between gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
export default function ScaleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [data, set] = useState(example)
  const { mode } = data
  const { result, errors } = calculate(data, lang)
  const invalid = Object.keys(errors).length > 0
  const empty = !data.drawing && !data.real && !data.left && !data.right
  const factor = (value: string) =>
    value.includes("/") ? "(" + value + ")" : value
  const left = factor(data.left)
  const right = factor(data.right)
  const length = (key: "real" | "drawing") =>
    data[key] + " " + data[key === "real" ? "realUnit" : "drawingUnit"]
  const description =
    mode === "scale"
      ? length("drawing") + " : " + length("real")
      : mode === "real"
        ? length("drawing") + " × " + right + " ÷ " + left
        : length("real") + " × " + left + " ÷ " + right
  const copy = result
    ? [description, m[mode] + " — " + result.value, result.exact]
        .filter(Boolean)
        .join("\n")
    : ""
  function changeMode(next: Mode) {
    if (next === mode) return
    const fields =
      result?.fields ??
      (mode === "scale" ? { left: "", right: "" } : { [mode]: "" })
    set({ ...data, ...fields, mode: next })
  }
  function input(key: Field) {
    return (
      <Input
        id={id + key}
        aria-label={m[key]}
        dir="ltr"
        className="h-11 min-w-0 tabular-nums md:text-base"
        value={data[key]}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? id + "error" : undefined}
        onChange={(e) => set({ ...data, [key]: e.target.value })}
        autoComplete="off"
      />
    )
  }
  function unit(key: "real" | "drawing") {
    const field = key === "real" ? "realUnit" : "drawingUnit"
    return (
      <select
        aria-label={m[field]}
        dir="ltr"
        className="h-11 w-24 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
        value={data[field]}
        onChange={(e) => set({ ...data, [field]: e.target.value as Unit })}
      >
        {symbols.map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  function measurement(key: "real" | "drawing") {
    return (
      <div className="grid gap-2">
        <label className="text-sm font-medium" htmlFor={id + key}>
          {m[key]}
        </label>
        <div className="flex gap-2">
          {input(key)}
          {unit(key)}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className={actions}>
          <h2 className="font-medium">{m.find}</h2>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              set(empty ? { ...example, mode } : { ...data, ...blank })
              document
                .getElementById(id + (mode === "drawing" ? "real" : "drawing"))
                ?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          className={actions + " gap-1 rounded-xl bg-muted p-1 [&_button]:grow"}
        >
          {modes.map((k) => (
            <Button
              key={k}
              aria-pressed={mode === k}
              variant={mode === k ? "default" : "ghost"}
              onClick={() => changeMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {mode !== "drawing" && measurement("drawing")}
        {mode !== "real" && measurement("real")}
        {mode !== "scale" && (
          <div className="grid gap-2">
            <p className="font-medium">{m.scale}</p>
            <div
              dir="ltr"
              className="grid grid-cols-[1fr_auto_1fr] items-end gap-x-2 gap-y-1 text-sm"
            >
              <label dir="auto" htmlFor={id + "left"}>
                {m.left}
              </label>
              <label dir="auto" className="col-start-3" htmlFor={id + "right"}>
                {m.right}
              </label>
              {input("left")}
              <span className="self-center">:</span>
              {input("right")}
            </div>
            <div dir="ltr" className="flex flex-wrap gap-1">
              {[10, 50, 100, 1000, 50000].map((n) => (
                <Button
                  key={n}
                  size="sm"
                  variant="outline"
                  className="h-9 px-2 tabular-nums"
                  onClick={() => set({ ...data, left: "1", right: String(n) })}
                >
                  1:{n}
                </Button>
              ))}
            </div>
          </div>
        )}
        {invalid ? (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
      </section>
      <section className={panel}>
        <div className={actions}>
          <h2 className="font-medium">{m[mode]}</h2>
          {mode !== "scale" && unit(mode)}
        </div>
        <div
          aria-live="polite"
          className="grid min-w-0 grid-cols-1 gap-2 rounded-lg bg-muted p-4"
        >
          {result ? (
            <>
              <bdi className="text-sm text-muted-foreground" dir="ltr">
                {description}
              </bdi>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {result.value}
              </bdi>
              {result.exact && (
                <p className="text-sm">
                  {m.exact} <bdi dir="ltr">{result.exact}</bdi>
                </p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.missing}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          {
            m[
              mode === "scale"
                ? "scaleFormula"
                : mode === "real"
                  ? "realFormula"
                  : "drawingFormula"
            ]
          }
        </p>
        <div className={actions}>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
      </section>
    </div>
  )
}
