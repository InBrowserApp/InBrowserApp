import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, units, metric, example, type Field } from "./rain"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal"
const colors = {
  stored: "bg-sky-600 dark:bg-sky-400",
  overflow: "bg-amber-500",
  loss: "bg-slate-400",
}
type Segment = keyof typeof colors

export default function RainwaterCollectionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(example)
  const [unit, setUnit] = useState(metric)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { result, errors } = calculate(input, unit, lang)
  const rows: [string, string, Segment?][] = []
  if (result) {
    rows.push([m.loss, result.loss, "loss"])
    const tank = result.tank
    if (tank)
      rows.push(
        [m.stored, tank.stored, "stored"],
        [m.overflow, tank.overflow, "overflow"],
        [m.fill, tank.fill]
      )
  }
  const showBar = result?.tank && Object.values(result.shares).some(Boolean)
  const copy = result
    ? [[m.incoming, result.incoming], [m.gross, result.gross], ...rows]
        .map(
          ([name, value]) =>
            name +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        )
        .join("\n")
    : ""
  function field(key: Field) {
    const fieldId = id + key
    const error = errors[key]
    const hint =
      key === "space" ? m.spaceHint : key === "area" ? m.areaHint : ""
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={fieldId} className="block leading-snug">
          {m[key]}
          {key === "space" && (
            <span className="text-muted-foreground"> ({m.optional})</span>
          )}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id={fieldId}
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error || hint ? fieldId + "help" : undefined}
          />
          {key === "efficiency" ? (
            <span className="w-28 shrink-0 px-3">%</span>
          ) : (
            <select
              dir="ltr"
              className="h-11 w-28 shrink-0 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
              aria-label={m[key] + " · " + m.unit}
              value={unit[key]}
              onChange={(e) => setUnit({ ...unit, [key]: e.target.value })}
            >
              {Object.keys(units[key]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error ? (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={fieldId + "help"}
          >
            {m[error]}
          </p>
        ) : (
          hint && (
            <p className="text-sm text-muted-foreground" id={fieldId + "help"}>
              {hint}
            </p>
          )
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("area")}
        {field("rain")}
        {field("efficiency")}
        <div className="border-t pt-4">{field("space")}</div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(example)
              setUnit(metric)
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() =>
              set({ area: "", rain: "", efficiency: "", space: "" })
            }
            disabled={!Object.values(input).some(Boolean)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{m.incoming}</h2>
            {result ? (
              <>
                <strong className="justify-self-start text-3xl" dir="ltr">
                  {result.incoming}
                </strong>
                <div className="grid gap-2 border-t pt-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-sm text-muted-foreground">
                      {m.gross}
                    </span>
                    <bdi dir="ltr" className="text-lg font-medium">
                      {result.gross}
                    </bdi>
                  </div>
                  {showBar && (
                    <div
                      className="flex h-3 overflow-hidden rounded-full"
                      aria-hidden="true"
                    >
                      {(["loss", "stored", "overflow"] as const).map((key) => (
                        <span
                          key={key}
                          className={colors[key]}
                          style={{ width: result.shares[key] + "%" }}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <dl className="grid gap-3">
                  {rows.map(([name, value, key]) => (
                    <div
                      key={name}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t pt-3"
                    >
                      <dt className="text-sm text-muted-foreground">
                        {key && showBar && (
                          <span
                            className={
                              "me-2 inline-block size-2.5 rounded-full " +
                              colors[key]
                            }
                            aria-hidden="true"
                          />
                        )}
                        {name}
                      </dt>
                      <dd dir="ltr" className="text-lg font-medium">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {result && (
            <ToolCopyButton
              variant="default"
              className={action + " max-w-full justify-self-start"}
              value={copy}
              key={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </section>
      )}
    </div>
  )
}
