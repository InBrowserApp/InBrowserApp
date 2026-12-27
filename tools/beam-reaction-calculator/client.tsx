import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import {
  calculate,
  example,
  format,
  type Beam,
  type Point,
  type Result,
} from "./core/beam"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const blank = { force: "", distance: "" }
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function BeamReactionCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [beam, setBeam] = useState<Beam>(example)
  const [units, setUnits] = useState("kN/m")
  const [force, length] = units.split("/")
  const result = calculate(beam, lang)
  const data = result.kind === "valid" ? result : null
  const error =
    result.kind === "valid" || result.kind === "empty" ? null : result
  const alert = error && (
    <p
      role="alert"
      className="col-span-full text-sm text-destructive"
      id={id + "error"}
    >
      {m[error.kind]}
    </p>
  )
  function field(
    key: string,
    title: string,
    unit: string,
    value: string,
    change: (v: string) => void
  ) {
    const bad = key === error?.field
    return (
      <div className="grid min-w-0 content-end gap-2">
        <Label htmlFor={id + key} className="block leading-snug">
          {title} <bdi dir="ltr">({unit})</bdi>
        </Label>
        <Input
          dir="ltr"
          id={id + key}
          aria-invalid={bad}
          aria-describedby={bad ? id + "error" : undefined}
          inputMode="decimal"
          autoComplete="off"
          className="h-11 min-w-0 md:text-base"
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      </div>
    )
  }
  function changePoint(index: number, patch: Partial<Point>) {
    setBeam({
      ...beam,
      points: beam.points.map((p, i) => (i === index ? { ...p, ...patch } : p)),
    })
  }
  const num = (n: Result["total"]) => format(n, lang)
  const outputs = data
    ? (["left", "right", "total"] as const).map((key) => ({
        key,
        value: num(data[key]) + " " + force,
      }))
    : []
  const moments = data
    ? [data.aboutA, data.aboutB].map((n, i) => ({
        support: i ? "B" : "A",
        value: num(n) + " " + force + "·" + length,
      }))
    : []
  const copy = () =>
    [
      ...outputs.map(({ key, value }) => m[key] + " · " + value),
      m.moments,
      ...moments.map(({ support, value }) => "M_" + support + " = " + value),
    ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "units"}>{m.units}</Label>
          <select
            id={id + "units"}
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            dir="ltr"
            className="h-10 rounded-lg border border-input bg-background px-3 dark:scheme-dark"
          >
            {["kN/m", "N/m", "N/mm", "lbf/ft", "lbf/in", "kip/ft"].map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {field("span", m.span, length!, beam.span, (span) =>
            setBeam({ ...beam, span })
          )}
          {field("uniform", m.uniform, units, beam.uniform, (uniform) =>
            setBeam({ ...beam, uniform })
          )}
          {(error?.field === "span" || error?.field === "uniform") && alert}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="grid min-w-0 gap-3 border-t pt-4">
          <h2 className="font-semibold">{m.points}</h2>
          {beam.points.map((p, i) => (
            <div
              key={i}
              className="grid min-w-0 grid-cols-[1fr_1fr_auto] items-end gap-2"
              role="group"
              aria-label={m.points + " " + (i + 1)}
            >
              {field("force" + i, m.force, force!, p.force, (force) =>
                changePoint(i, { force })
              )}
              {field(
                "distance" + i,
                m.distance,
                length!,
                p.distance,
                (distance) => changePoint(i, { distance })
              )}
              <Button
                size="icon"
                variant="ghost"
                className="size-11"
                aria-label={m.remove.replace("{n}", String(i + 1))}
                onClick={() =>
                  setBeam({
                    ...beam,
                    points: beam.points.filter((_, j) => j !== i),
                  })
                }
              >
                <Trash2 />
              </Button>
              {(error?.field === "force" + i ||
                error?.field === "distance" + i) &&
                alert}
            </div>
          ))}
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setBeam({ ...beam, points: [...beam.points, blank] })
              requestAnimationFrame(() =>
                document
                  .getElementById(id + "force" + beam.points.length)
                  ?.focus()
              )
            }}
          >
            <Plus data-icon="inline-start" />
            {m.add}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setBeam(example)
              setUnits("kN/m")
            }}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => setBeam({ span: "", uniform: "", points: [blank] })}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      <section className={panel + " bg-muted/20"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.reactions}</h2>
          {data && (
            <ToolCopyButton
              className={action}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
            />
          )}
        </div>
        <div role="status" className="grid gap-3">
          {outputs.map(({ key, value }) => (
            <div
              key={key}
              className="flex min-w-0 flex-wrap items-baseline justify-between gap-2"
            >
              <span className="text-sm text-muted-foreground">{m[key]}</span>
              <bdi
                dir="ltr"
                className={
                  key === "total"
                    ? "font-medium"
                    : "text-xl font-semibold tabular-nums"
                }
              >
                {value}
              </bdi>
            </div>
          ))}
          {!data && (
            <p className="text-muted-foreground">{error ? "—" : m.empty}</p>
          )}
        </div>
        {data && (
          <>
            <Diagram result={data} />
            <div className="grid gap-1 text-sm">
              <p className="mb-1 text-muted-foreground">{m.moments}</p>
              {moments.map(({ support, value }) => (
                <bdi key={support} dir="ltr">
                  M<sub>{support}</sub> = {value}
                </bdi>
              ))}
              <bdi dir="ltr" className="mt-1">
                R<sub>A</sub> = M<sub>B</sub> / L &nbsp; · &nbsp; R<sub>B</sub>{" "}
                = M<sub>A</sub> / L
              </bdi>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
