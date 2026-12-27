import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import type { Decimal } from "decimal.js"
import { calculate, example, format, modes, type Mode } from "./core/gear"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const diameters = ["pitch", "outside", "root", "base"] as const

export default function SpurGearCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [mode, setMode] = useState<Mode>("module")
  const [unit, setUnit] = useState("mm")
  const { invalid, result } = calculate(input, mode, lang)
  const labels = {
    module: m.module + " (mm)",
    dp: m.dp + " (DP)",
    mm: m.outside + " (mm)",
    in: m.outside + " (in)",
  }
  function field(key: keyof typeof input) {
    const bad = invalid === key
    return (
      <div className="grid min-w-0 content-start gap-2">
        <Label htmlFor={id + key} className="block self-end leading-snug">
          {key === "size" ? labels[mode] : m[key]}
        </Label>
        <Input
          id={id + key}
          dir="ltr"
          inputMode={key === "size" ? "decimal" : "numeric"}
          autoComplete="off"
          className="h-11 min-w-0 md:text-base"
          aria-invalid={bad}
          aria-describedby={bad ? id + "error" : undefined}
          value={input[key]}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
        />
        {bad && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {key === "size" ? m.sizeError : m.countError}
          </p>
        )}
      </div>
    )
  }
  const length = (x: Decimal) =>
    format(unit === "mm" ? x : x.div(25.4), lang) + " " + unit
  const shared = result && [
    ...(result.center ? [[m.center, length(result.center)]] : []),
    [m.module, format(result.module, lang) + " mm"],
    [m.dp, format(result.dp, lang) + " DP"],
    [m.circular, length(result.circular)],
  ]
  const gears = result?.gears.map((g, i) => ({
    name:
      m.gear.replace("{n}", String(i + 1)) +
      " · z\u00a0=\u00a0" +
      format(g.teeth, lang),
    values: diameters.map((k) => length(g[k])),
  }))
  const copy =
    shared &&
    gears &&
    [
      ...shared.map((row) => row.join(" · ")),
      ...gears.flatMap((g) => [
        g.name,
        ...diameters.map((k, i) => m[k] + " · " + g.values[i]),
      ]),
      m.note,
      result.warning && m.warning,
    ]
      .filter(Boolean)
      .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("first")}
          {field("second")}
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "mode"}>{m.known}</Label>
          <select
            id={id + "mode"}
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as Mode)
              setInput({ ...input, size: "" })
            }}
          >
            {modes.map((k) => (
              <option key={k} value={k}>
                {k === "mm" || k === "in" ? k + " · " + m.outside : labels[k]}
              </option>
            ))}
          </select>
        </div>
        {field("size")}
        {(mode === "mm" || mode === "in") && (
          <p className="text-sm text-muted-foreground">{m.measure}</p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setMode("module")
              setInput(example)
              setUnit("mm")
            }}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput({ first: "", second: "", size: "" })
              document.getElementById(id + "first")?.focus()
            }}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {m.note}
        </p>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className={bar}>
          <h2 className="font-semibold">{m.dimensions}</h2>
          <div
            role="group"
            aria-label={m.units}
            dir="ltr"
            className="flex rounded-lg bg-muted p-1"
          >
            {["mm", "in"].map((u) => (
              <Button
                key={u}
                variant={unit === u ? "default" : "ghost"}
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u}
              </Button>
            ))}
          </div>
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {shared && gears ? (
            <>
              <dl className="grid gap-2 rounded-lg border bg-card p-3">
                {shared.map(([label, value]) => (
                  <div key={label} className={bar}>
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-semibold" dir="ltr">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <table
                aria-label={m.dimensions}
                className={
                  (gears.length === 2
                    ? "max-sm:[&_tr]:grid-cols-2 "
                    : "max-sm:[&_tr]:grid-cols-1 ") +
                  "w-full table-fixed text-sm max-sm:[&_tr]:grid max-sm:[&_tr]:gap-x-2 max-sm:[&_tr]:py-1"
                }
              >
                <thead>
                  <tr>
                    <td className="max-sm:hidden" />
                    {gears.map((g) => (
                      <th scope="col" key={g.name} className="text-end">
                        {g.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {diameters.map((k, i) => (
                    <tr key={k} className="border-b last:border-0">
                      <th
                        scope="row"
                        className="py-2 text-start font-normal text-muted-foreground max-sm:col-span-full max-sm:row-start-1 max-sm:py-0"
                      >
                        {m[k]}
                      </th>
                      {gears.map((g) => (
                        <td
                          key={g.name}
                          className="ps-1 text-end max-sm:row-start-2"
                        >
                          <bdi dir="ltr">{g.values[i]}</bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {result.warning && (
                <p className="text-sm text-amber-800 dark:text-amber-300">
                  {m.warning}
                </p>
              )}
            </>
          ) : (
            <p className="text-muted-foreground">{invalid ? "—" : m.empty}</p>
          )}
        </div>
        {copy && (
          <div>
            <ToolCopyButton
              key={copy}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          </div>
        )}
      </section>
    </div>
  )
}
