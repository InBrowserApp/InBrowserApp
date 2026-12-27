import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, TriangleAlert } from "@workspace/ui/icons"
import { calculate, example, format, type Target } from "./core/trace"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
export default function PcbTraceWidthCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [target, setTarget] = useState<Target>("width")
  const [input, setInput] = useState(example)
  const forWidth = target === "width"
  const source = forWidth ? "current" : "width"
  const unit = forWidth ? "currentUnit" : "widthUnit"
  const { invalid, results, copper } = calculate(target, input, lang)
  const heading = forWidth ? m.widthResult : m.currentResult
  const rows = results?.map(({ key, mil, current, limited }) => ({
    name: m[key],
    limited,
    primary: forWidth
      ? format(mil.times("0.0254"), lang) + " mm"
      : format(current, lang) + " A",
    secondary: forWidth
      ? format(mil, lang) + " mil"
      : format(current.times(1000), lang) + " mA",
  }))
  const marked = rows
    ?.filter((r) => r.limited)
    .map((r) => r.name)
    .join(" · ")
  function field(
    key: "width" | "current" | "rise" | "custom",
    suffix?: string
  ) {
    const bad = invalid === key
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            aria-invalid={bad}
            aria-describedby={bad ? id + "error" : undefined}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 min-w-0 md:text-base"
            value={input[key]}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          />
          {key === source && (
            <select
              dir="ltr"
              aria-label={m.unit.replace("{field}", m[key])}
              value={input[unit]}
              className={select + " w-24 shrink-0"}
              onChange={(e) => setInput({ ...input, [unit]: e.target.value })}
            >
              {(forWidth ? ["A", "mA"] : ["mm", "mil"]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {bad && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["width", "current"] as const).map((k) => (
            <Button
              key={k}
              className={action}
              variant={k === target ? "default" : "ghost"}
              aria-pressed={target === k}
              onClick={() => setTarget(k)}
            >
              {k === "width" ? m.widthMode : m.currentMode}
            </Button>
          ))}
        </div>
        {field(source)}
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "copper"}>{m.copper}</Label>
          <select
            className={select}
            id={id + "copper"}
            value={input.copper}
            onChange={(e) => setInput({ ...input, copper: e.target.value })}
          >
            {[0.5, 1, 2, 3].map((oz) => (
              <option dir="ltr" key={oz} value={oz * 35}>
                {oz.toLocaleString(lang)} oz/ft² ·{" "}
                {(oz * 35).toLocaleString(lang)} µm
              </option>
            ))}
            <option value="custom">{m.custom}</option>
          </select>
          {input.copper === "custom" && field("custom", "µm")}
        </div>
        <div className="grid gap-1">
          {field("rise", "°C")}
          <p className="text-sm text-muted-foreground">{m.riseHint}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInput(example)}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() =>
              setInput({
                ...input,
                width: "",
                current: "",
                custom: "",
                rise: "",
              })
            }
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{heading}</h2>
          {rows && copper && (
            <ToolCopyButton
              value={() =>
                [
                  heading + " · IPC-2221",
                  m[source] + " · " + input[source].trim() + " " + input[unit],
                  m.copper + " · " + format(copper, lang) + " µm",
                  m.rise + " · " + input.rise.trim() + " °C",
                  ...rows.map(
                    (r) =>
                      r.name +
                      " · " +
                      r.primary +
                      " · " +
                      r.secondary +
                      (r.limited ? " · " + m.limit : "")
                  ),
                  m.note,
                ].join("\n")
              }
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          )}
        </div>
        <div role="status" className="grid min-w-0 gap-3">
          {rows ? (
            rows.map(({ name, primary, secondary, limited }) => (
              <div
                key={name}
                className="grid gap-2 rounded-lg border bg-card p-4"
              >
                <div className="flex items-center gap-2 text-sm font-medium">
                  {limited && (
                    <TriangleAlert className="size-4 shrink-0 text-amber-700 dark:text-amber-400" />
                  )}
                  {name}
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 tabular-nums">
                  <bdi dir="ltr" className="text-2xl font-semibold">
                    {primary}
                  </bdi>
                  <bdi dir="ltr" className="text-muted-foreground">
                    {secondary}
                  </bdi>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground">{invalid ? "—" : m.empty}</p>
          )}
          {marked && (
            <p className="text-sm text-amber-800 dark:text-amber-300">
              {marked} · {m.limit}
            </p>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
    </div>
  )
}
