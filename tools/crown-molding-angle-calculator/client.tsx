import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculate,
  degrees,
  presets,
  type Field,
  type Input as Values,
  type Settings,
} from "./angles"
import { Corner, Profile } from "./diagrams"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

function Readings({
  settings,
  m,
  lang,
}: {
  settings: Settings
  m: Messages
  lang: string
}) {
  const { corner, spring, nested, miter, bevel, inside } = settings
  const fmt = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 2,
    useGrouping: false,
  }).format
  const angle = (v: number) => degrees(v, fmt)
  const kind = inside ? m.inside : m.outside
  const edge = inside ? m.longWall : m.longCeiling
  const rows = [
    [m.flat, miter, bevel],
    [m.nested, nested, 0],
  ] as const
  const reading = (label: string, v: number) =>
    label + "  \u2066" + angle(v) + "\u2069"
  const copy = [
    reading(kind, corner),
    reading(m.spring, spring),
    ...rows.flatMap(([name, a, b]) => [
      name,
      reading(m.miter, a),
      reading(m.bevel, b),
    ]),
    edge,
    m.note,
  ].join("\n")
  return (
    <section className={card}>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-center text-sm">
        <figure className="row-span-3 grid grid-rows-subgrid">
          <figcaption className="flex flex-wrap items-center justify-center gap-x-2">
            <span>{m.top}</span>
            <strong className="text-lg">
              <bdi dir="ltr">{angle(corner)}</bdi>
            </strong>
          </figcaption>
          <Corner angle={corner} label={reading(kind, corner)} />
          <span className="font-medium">{kind}</span>
        </figure>
        <figure className="row-span-3 grid grid-rows-subgrid">
          <figcaption className="flex flex-wrap items-center justify-center gap-x-2">
            <span>{m.section}</span>
            <strong className="text-lg">
              <bdi dir="ltr">{angle(spring)}</bdi>
            </strong>
          </figcaption>
          <Profile angle={spring} label={reading(m.spring, spring)} />
          <span className="font-medium">{m.spring}</span>
        </figure>
      </div>
      <p className="text-sm text-muted-foreground">
        {m.joint} {edge}
      </p>
      <table
        aria-live="polite"
        className="w-full table-fixed text-end text-sm tabular-nums"
      >
        <thead className="bg-muted text-xs sm:text-sm">
          <tr>
            <td className="w-1/3 sm:w-[40%]" />
            <th scope="col" className="px-1 py-2 text-end font-medium sm:px-2">
              {m.miter}
            </th>
            <th scope="col" className="px-1 py-2 text-end font-medium sm:px-2">
              {m.bevel}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map(([name, a, b]) => (
            <tr key={name}>
              <th scope="row" className="py-3 pe-2 text-start font-medium">
                {name}
              </th>
              {[a, b].map((v, k) => (
                <td
                  key={k}
                  className="px-1 py-3 font-semibold sm:px-2 sm:text-xl"
                >
                  <bdi dir="ltr">{angle(v)}</bdi>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-muted-foreground">{m.note}</p>
      <ToolCopyButton
        key={copy}
        value={copy}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.failed}
        className="h-auto min-h-11 whitespace-normal"
      />
    </section>
  )
}

export default function CrownMoldingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const sample = {
    corner: fmt(90),
    spring: fmt(38),
    projection: fmt(4),
    drop: fmt(4),
    measure: false,
  }
  const [input, set] = useState<Values>(sample)
  const { result, errors } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    const choices =
      key === "corner" || key === "spring" ? presets[key] : undefined
    return (
      <div className="grid min-w-0 content-start gap-2">
        <Label className="block self-end leading-snug" htmlFor={id + key}>
          {m[key]}
          {choices && " (°)"}
        </Label>
        <Input
          id={id + key}
          name={key}
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          className="h-11 tabular-nums md:text-base"
          placeholder={sample[key]}
          value={input[key]}
          onChange={(e) => set({ ...input, [key]: e.target.value })}
          aria-invalid={!!error && error !== "missing"}
          aria-describedby={error ? id + key + "error" : undefined}
        />
        {error && (
          <p
            id={id + key + "error"}
            role={error === "missing" ? "status" : "alert"}
            className={
              error === "missing"
                ? "text-sm text-muted-foreground"
                : "text-sm text-destructive"
            }
          >
            {m[error]}
          </p>
        )}
        {choices && (
          <div className="flex flex-wrap gap-2">
            {choices.map((n) => (
              <Button
                key={n}
                size="sm"
                className="h-10 flex-auto"
                variant="outline"
                onClick={() => set({ ...input, [key]: fmt(n) })}
              >
                <bdi dir="ltr">{fmt(n)}°</bdi>
              </Button>
            ))}
          </div>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset disabled={!ready} className={card}>
        {field("corner")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <label className="flex min-h-11 items-center gap-2 border-t pt-3 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={input.measure}
            onChange={(e) => set({ ...input, measure: e.target.checked })}
          />
          {m.measure}
        </label>
        {input.measure ? (
          <>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
              {field("projection")}
              {field("drop")}
            </div>
            <p className="text-sm text-muted-foreground">{m.dimensions}</p>
          </>
        ) : (
          field("spring")
        )}
        <div className="flex flex-wrap gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
          <Button variant="outline" onClick={() => set(sample)}>
            {m.example}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              set({
                corner: "",
                spring: "",
                projection: "",
                drop: "",
                measure: input.measure,
              })
              document.getElementById(id + "corner")!.focus()
            }}
          >
            {m.reset}
          </Button>
        </div>
      </fieldset>
      {result && <Readings settings={result} m={m} lang={lang} />}
    </div>
  )
}
