import { flushSync } from "react-dom"
import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, units, type Capacitor } from "./core/capacitance"
import type english from "./messages/en.json"
export type Messages = typeof english
type Row = Capacitor & { id: number }
const blank: Row[] = [
  { id: 0, value: "", unit: "µF" },
  { id: 1, value: "", unit: "µF" },
]
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal"
function Circuit({ series }: { series: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 54"
      className="w-24 shrink-0 text-primary"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <circle cx="5" cy="27" r="3" />
      <circle cx="111" cy="27" r="3" />
      <path
        d={
          series
            ? "M8 27H32 M32 14V40 M40 14V40 M40 27H76 M76 14V40 M84 14V40 M84 27H108"
            : "M8 27H24 M92 27H108 M54 12H24V42H54 M62 12H92V42H62 M54 2V22 M62 2V22 M54 32V52 M62 32V52"
        }
      />
    </svg>
  )
}
export default function CapacitorCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const next = useRef(2)
  const [rows, setRows] = useState(blank)
  const { values, totals } = calculate(rows, lang)
  function update(index: number, patch: Partial<Capacitor>) {
    setRows(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)))
  }
  function replaceRows(nextRows: Row[], index: number) {
    flushSync(() => setRows(nextRows))
    document.getElementById(id + index)!.focus()
  }
  function reset(example: boolean) {
    replaceRows(
      example
        ? [
            { id: 0, value: "100", unit: "nF" },
            { id: 1, value: (0.1).toLocaleString(lang), unit: "µF" },
          ]
        : blank,
      0
    )
  }
  const keys = ["series", "parallel"] as const
  const copy = totals ? keys.map((k) => m[k] + "  " + totals[k]).join("\n") : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.inputs}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => reset(true)}
          >
            {m.example}
          </Button>
        </div>
        {rows.map((row, i) => {
          const name = "C" + (i + 1)
          const error = values[i]
          const field = id + i
          return (
            <div key={row.id}>
              <div className="flex items-center gap-2">
                <Label
                  className="w-7 shrink-0 whitespace-nowrap"
                  dir="ltr"
                  htmlFor={field}
                >
                  {name}
                </Label>
                <Input
                  className="h-11 min-w-0"
                  id={field}
                  dir="ltr"
                  inputMode="decimal"
                  placeholder={(0.1).toLocaleString(lang)}
                  autoComplete="off"
                  maxLength={40}
                  value={row.value}
                  onChange={(e) => update(i, { value: e.target.value })}
                  aria-invalid={typeof error === "string"}
                  aria-describedby={
                    typeof error === "string" ? field + "err" : undefined
                  }
                />
                <select
                  className="h-11 w-18 shrink-0 rounded-lg border border-input bg-background px-2"
                  dir="ltr"
                  aria-label={m.unit + " " + name}
                  value={row.unit}
                  onChange={(e) =>
                    update(i, { unit: e.target.value as Capacitor["unit"] })
                  }
                >
                  {Object.keys(units).map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </select>
                {rows.length > 2 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={m.remove + " " + name}
                    onClick={() => {
                      replaceRows(
                        rows.filter((r) => r !== row),
                        Math.max(0, i - 1)
                      )
                    }}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
              {typeof error === "string" && (
                <p id={field + "err"} className="mt-1 text-sm text-destructive">
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            className={action}
            disabled={rows.length === 20}
            onClick={() =>
              replaceRows(
                [
                  ...rows,
                  { id: next.current++, value: "", unit: rows.at(-1)!.unit },
                ],
                rows.length
              )
            }
          >
            <Plus />
            {m.add}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => reset(false)}
          >
            {m.clear}
          </Button>
        </div>
        {rows.length === 20 && (
          <span className="text-sm text-muted-foreground">{m.limit}</span>
        )}
      </div>
      <div className={panel + " bg-muted/30"}>
        <div aria-live="polite" className="grid gap-4 divide-y">
          {keys.map((k) => (
            <div
              className="flex flex-wrap items-center justify-between gap-2 first:pb-4"
              key={k}
            >
              <div>
                <h2 className="text-sm font-medium text-muted-foreground">
                  {m[k]}
                </h2>
                <bdi dir="ltr" className="text-2xl font-semibold tabular-nums">
                  {totals?.[k] ?? "—"}
                </bdi>
              </div>
              <Circuit series={k === "series"} />
            </div>
          ))}
        </div>
        {totals ? (
          <ToolCopyButton
            className={action + " justify-self-start"}
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        ) : (
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        )}
      </div>
    </div>
  )
}
