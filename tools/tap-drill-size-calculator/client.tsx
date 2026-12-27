import { useEffect, useId, useMemo, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, threads, type Series } from "./core/drills"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"

export default function TapDrillSizeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [series, setSeries] = useState<Series>("metric")
  const [selected, setSelected] = useState({
    metric: "M8 × 1.25",
    UNC: "1/4-20",
    UNF: "1/4-28",
  })
  const [raw, setRaw] = useState("75")
  const name = selected[series]
  const { thread, result, error } = calculate(series, name, raw, lang)
  const metric = series === "metric"
  const unit = metric ? "mm" : "in"
  const other = metric ? "in" : "mm"
  const fmt = (n: number, digits: number) =>
    n.toLocaleString(lang, {
      useGrouping: false,
      maximumFractionDigits: digits,
    })
  const size = (n: number) => fmt(n, metric ? 3 : 5) + " " + unit
  const convert = (n: number) => (metric ? n / 25.4 : n * 25.4)
  const rows = result?.nearby.map((bit) => [
    metric ? size(bit.size) : bit.name,
    metric ? fmt(convert(bit.size), 5) : fmt(bit.size, 6),
    fmt(bit.height, 1) + "%",
  ])
  const headings = [m.bit, m.size + " (in)", m.height]
  const threadNumber = useMemo(
    () => new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format,
    [lang]
  )
  function label(t: typeof thread) {
    return metric
      ? "M" + threadNumber(t.major) + " × " + threadNumber(t.pitch)
      : t.name
  }
  const copy =
    result && rows
      ? [
          label(thread) +
            (metric ? "" : " " + series) +
            " · " +
            raw.trim() +
            "%",
          m.diameter + " · " + size(result.diameter),
          headings.join("\t"),
          ...rows.map((row) => row.join("\t")),
        ].join("\n")
      : ""
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div role="group" aria-label={m.system} className="grid gap-2">
          <span className="text-sm font-medium">{m.system}</span>
          <div className="grid grid-cols-[1.65fr_1fr_1fr] gap-2 sm:grid-cols-3">
            {(["metric", "UNC", "UNF"] as const).map((s) => (
              <Button
                key={s}
                variant={series === s ? "default" : "outline"}
                aria-pressed={series === s}
                className={button + " px-1"}
                onClick={() => setSeries(s)}
              >
                {s === "metric" ? m.metric : s}
              </Button>
            ))}
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "thread"}>{m.thread}</Label>
          <select
            dir="ltr"
            id={id + "thread"}
            className="h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"
            value={name}
            onChange={(e) =>
              setSelected({ ...selected, [series]: e.target.value })
            }
          >
            {threads[series].map((t) => (
              <option key={t.name} value={t.name}>
                {label(t)}
              </option>
            ))}
          </select>
        </div>
        <dl className="grid grid-cols-[1.6fr_1fr] gap-2 rounded-md bg-muted/60 p-3 text-sm">
          {(["major", "pitch"] as const).map((k) => (
            <div key={k}>
              <dt className="text-muted-foreground">{m[k]}</dt>
              <dd className="font-medium">
                <bdi dir="ltr">{size(thread[k])}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-2">
          <Label htmlFor={id + "target"}>{m.target}</Label>
          <Input
            id={id + "target"}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            className="h-11 md:text-base"
            value={raw}
            aria-invalid={error}
            aria-describedby={error ? id + "error" : undefined}
            onChange={(e) => setRaw(e.target.value)}
          />
          {error && (
            <p
              className="text-sm text-destructive"
              role="alert"
              id={id + "error"}
            >
              {m.range}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {["50", "65", "75"].map((v) => (
              <Button
                key={v}
                variant="outline"
                className={button}
                onClick={() => setRaw(v)}
              >
                {v}%
              </Button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <div className={panel}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <div className="grid gap-1">
            <span className="text-sm text-muted-foreground">{m.diameter}</span>
            <bdi dir="ltr" className="text-2xl font-semibold">
              {result ? size(result.diameter) : "—"}
            </bdi>
            {result && (
              <bdi dir="ltr" className="text-sm text-muted-foreground">
                {fmt(convert(result.diameter), metric ? 5 : 3)} {other}
              </bdi>
            )}
          </div>
          {rows && (
            <table className="w-full table-fixed text-start text-sm">
              <caption className="mb-2 text-start font-medium">
                {m.nearby}
              </caption>
              <thead>
                <tr>
                  {headings.map((h) => (
                    <th
                      scope="col"
                      className="py-2 pe-1 text-start text-xs font-normal text-muted-foreground sm:text-sm"
                      key={h}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row[0]}
                    className={
                      i ? "border-t" : "border-t bg-muted/60 font-semibold"
                    }
                  >
                    {row.map((cell, j) => (
                      <td key={j} className="py-3 pe-1 text-[13px] sm:text-sm">
                        <bdi dir="ltr">{cell}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            className={button}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
