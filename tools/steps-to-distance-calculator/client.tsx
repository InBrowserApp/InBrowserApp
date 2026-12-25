import { useEffect, useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  calculate,
  choices,
  defaults,
  example,
  type Inputs,
} from "./core/steps"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function StepsToDistanceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [settings, setSettings] = useState(defaults)
  const [inputs, setInputs] = useState<Inputs>(example)
  const { rows, stepSize, result } = calculate(inputs, settings, lang)
  const { known, measure } = settings
  const reverse = known === "distance"
  const title = reverse ? m.total : m.estimate
  const copy = result
    ? [
        m[known] +
          ": " +
          rows[0]!.text +
          (reverse ? " " + settings.distance : ""),
        m.length + ": " + stepSize,
        title + ": " + result.join(" · "),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} aria-label={m.known} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.known}</h2>
          <div className="flex max-w-full gap-1 rounded-lg bg-muted p-1">
            {(["steps", "distance"] as const).map((key) => (
              <Button
                key={key}
                type="button"
                variant={known === key ? "default" : "ghost"}
                aria-pressed={known === key}
                className="h-auto min-h-9 min-w-0 px-3 whitespace-normal"
                onClick={() => setSettings({ ...settings, known: key })}
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </div>
        {rows.map(({ key, text, unit, error }) => (
          <div
            key={key === "walk" ? "length" : key}
            className="grid min-w-0 gap-2"
          >
            {(key === "length" || key === "walk") && (
              <label className="mb-2 flex cursor-pointer items-center gap-2 border-t pt-4 text-sm">
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-primary dark:scheme-dark"
                  checked={measure}
                  onChange={(e) =>
                    setSettings({ ...settings, measure: e.target.checked })
                  }
                />
                {m.measure}
              </label>
            )}
            <Label htmlFor={id + key} className="leading-snug">
              {m[key]}
            </Label>
            <div className="flex gap-2">
              <Input
                id={id + key}
                dir="ltr"
                inputMode={unit ? "decimal" : "numeric"}
                autoComplete="off"
                className="h-11 min-w-0 md:text-base"
                aria-invalid={!!error}
                aria-describedby={error ? id + key + "error" : undefined}
                value={text}
                onChange={(e) =>
                  setInputs({
                    ...inputs,
                    [key]: { text: e.target.value, unit },
                  })
                }
              />
              {key !== "steps" && key !== "count" && (
                <select
                  dir="ltr"
                  aria-label={m[key] + " · " + m.unit}
                  className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
                  value={unit}
                  onChange={(e) =>
                    setSettings({ ...settings, [key]: e.target.value })
                  }
                >
                  {choices[key].map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </select>
              )}
            </div>
            {error && (
              <p
                role="status"
                className="text-sm text-destructive"
                id={id + key + "error"}
              >
                {m[error]}
              </p>
            )}
          </div>
        ))}
        <p className="text-sm text-muted-foreground">
          {measure ? m.tip : m.hint}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className={action}
            variant="outline"
            onClick={() => {
              setSettings(defaults)
              setInputs(example)
            }}
          >
            {m.example}
          </Button>
          <Button
            type="button"
            className={action}
            variant="ghost"
            onClick={() => setInputs({})}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"} aria-label={title}>
        <h2 className="font-medium">{title}</h2>
        <div className="grid gap-2 tabular-nums" aria-live="polite">
          {result ? (
            result.map((line, i) => (
              <p
                key={i}
                className={i ? "text-xl font-medium" : "text-3xl font-semibold"}
              >
                <bdi dir="ltr">{line}</bdi>
              </p>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
          {result && reverse && (
            <p className="text-sm text-muted-foreground">{m.nearest}</p>
          )}
          {stepSize && (
            <p className="mt-2 grid gap-1 border-t pt-4 text-sm">
              {m.length}
              <bdi dir="ltr" className="w-fit text-base font-medium">
                {stepSize}
              </bdi>
            </p>
          )}
        </div>
        <ToolCopyButton
          variant="default"
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className={action + " justify-self-start"}
        />
      </section>
    </div>
  )
}
