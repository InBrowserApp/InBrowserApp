import { useState, useEffect, useId, useRef } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { calculate, example, type Layer } from "./core/wall"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const unit = "m²·K/W",
  uUnit = "W/(m²·K)",
  kUnit = "W/(m·K)"
const blank = { thickness: "", conductivity: "" }
export default function WallUValueCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [layers, setLayers] = useState(() => example(lang))
  const [editing, setEditing] = useState<string>()
  const next = useRef(2)
  const { rows, inside, outside, result } = calculate(layers, lang)
  const empty = layers.every(
    (l) => !l.thickness.trim() && !l.conductivity.trim()
  )
  const incomplete = layers.some(
    (l) => !l.thickness.trim() || !l.conductivity.trim()
  )
  const label = (s: string, i: number) =>
    s.replace("{n}", (i + 1).toLocaleString(lang))
  function focus(row: Layer) {
    requestAnimationFrame(() =>
      document.getElementById(id + row.id + "thickness")?.focus()
    )
  }
  function field(i: number, key: "thickness" | "conductivity", suffix: string) {
    const layer = layers[i]!
    const uid = id + layer.id + key
    const issue = rows[i]![key]
    // Conductivities commonly start with 0.0. Keep the form still while typing.
    const error =
      issue === "positive" &&
      editing === uid &&
      /^[0０٠०๐]*[.,٫．，]?[0０٠०๐]*$/.test(layer[key])
        ? undefined
        : issue
    return (
      <>
        <label
          htmlFor={uid}
          className="row-start-1 min-w-0 self-end text-sm font-medium"
        >
          {m[key]} <bdi dir="ltr">({suffix})</bdi>
        </label>
        <Input
          id={uid}
          value={layer[key]}
          dir="ltr"
          required
          inputMode="decimal"
          autoComplete="off"
          className="row-start-2 h-11 min-w-0 tabular-nums md:text-base"
          onFocus={(e) => {
            setEditing(uid)
            e.currentTarget.select()
          }}
          onBlur={() => setEditing(undefined)}
          onChange={(e) => {
            const value = e.target.value.replace(/\p{Bidi_Control}/gu, "")
            setLayers(
              layers.map((l) => (l === layer ? { ...l, [key]: value } : l))
            )
          }}
          aria-invalid={!!error}
          aria-describedby={error ? uid + "err" : undefined}
        />
        {error && (
          <p role="alert" className="col-span-2 text-sm text-destructive">
            {m[key]} · <span id={uid + "err"}>{m[error]}</span>
          </p>
        )}
      </>
    )
  }
  const metrics = [
    [m.inside, inside],
    [m.outside, outside],
    [m.total, result?.total],
  ] as const
  function line(title: string, value: string) {
    const rtl = lang === "ar" || lang === "he"
    return title + " · " + (rtl ? "\u2066" + value + "\u2069" : value)
  }
  const copy = result
    ? [
        line(m.u, `${result.u} ${uUnit}`),
        ...layers.map((l, i) =>
          line(
            label(m.layer, i),
            `${l.thickness.trim()} mm · λ ${l.conductivity.trim()} ${kUnit} · R ${rows[i]!.r} ${unit}`
          )
        ),
        ...metrics.map(([k, v]) => line(k, `${v} ${unit}`)),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[3fr_2fr]">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.layers}</h2>
          <Button
            variant="outline"
            size="sm"
            className={action}
            onClick={(event) => {
              if (event.detail > 1) return
              const data = empty ? example(lang) : [{ id: 0, ...blank }]
              setLayers(data)
              focus(data[0]!)
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {layers.map((l, i) => (
          <fieldset
            key={l.id}
            aria-labelledby={id + l.id}
            className="grid min-w-0 gap-2 border-t pt-2"
          >
            <div className={bar}>
              <span id={id + l.id} className="font-medium">
                {label(m.layer, i)}
              </span>
              <div className="flex flex-wrap items-center gap-1">
                <bdi dir="ltr" className="text-sm tabular-nums">
                  R = {rows[i]!.r ?? "—"} {unit}
                </bdi>
                {layers.length > 1 && (
                  <Button
                    size="icon"
                    className="size-10"
                    variant="ghost"
                    aria-label={label(m.remove, i)}
                    onClick={() => {
                      const data = layers.filter((item) => item !== l)
                      setLayers(data)
                      focus(data[i] ?? data[i - 1]!)
                    }}
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-[2fr_3fr] gap-x-3 gap-y-1.5 sm:grid-cols-2">
              {field(i, "thickness", "mm")}
              {field(i, "conductivity", kUnit)}
            </div>
          </fieldset>
        ))}
        <Button
          variant="outline"
          className={action}
          onClick={() => {
            const row = { id: next.current++, ...blank }
            setLayers([...layers, row])
            focus(row)
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" aria-atomic="false" className="grid gap-4">
          <dl className="grid gap-4 tabular-nums">
            <div className="grid gap-1">
              <dt className="font-medium">{m.u}</dt>
              <dd>
                <bdi dir="ltr">
                  <strong className="text-3xl">{result?.u ?? "—"}</strong>{" "}
                  {uUnit}
                </bdi>
              </dd>
            </div>
            {metrics.map(([k, v]) => (
              <div className={bar + " border-t pt-3"} key={k}>
                <dt>{k}</dt>
                <dd className="font-medium">
                  <bdi dir="ltr">
                    {v ?? "—"} {unit}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
          {incomplete && (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <ToolCopyButton
          key={copy}
          disabled={!ready}
          className={action + " justify-self-start"}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
