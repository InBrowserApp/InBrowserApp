import { useEffect, useId, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { calculate, example, type Field } from "./core/frets"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const cell = "px-1 py-2.5 text-end @min-[19rem]:px-2"
const fields = [
  ["scale", "scaleMm", "scaleIn"],
  ["half", "halfMm", "halfIn"],
] as const

function Board({ rows }: { rows: { fraction: number }[] }) {
  const last = rows[rows.length - 1]!.fraction
  const x = (i: number) => 10 + (420 * (rows[i]?.fraction ?? 0)) / last
  return (
    <svg aria-hidden="true" viewBox="0 0 440 92" className="w-full">
      <rect x="4" y="2" width="432" height="88" rx="5" fill="#513528" />
      <rect x="4" y="2" width="6" height="88" rx="2" fill="#efe1bd" />
      {rows.map((row, i) => {
        const fret = (i + 1) % 12
        const center = (x(i) + x(i - 1)) / 2
        const radius = Math.min(5, (x(i) - x(i - 1)) / 4)
        return (
          <g key={i}>
            <path
              d={`M${x(i)} 2V90`}
              stroke="#e5d4ba"
              strokeWidth={rows.length > 32 ? 1 : 2}
            />
            {fret === 0 ? (
              <>
                <circle cx={center} cy="30" r={radius} fill="#fff6df" />
                <circle cx={center} cy="62" r={radius} fill="#fff6df" />
              </>
            ) : (
              [3, 5, 7, 9].includes(fret) && (
                <circle cx={center} cy="46" r={radius} fill="#fff6df" />
              )
            )}
          </g>
        )
      })}
      {[9, 24, 39, 53, 68, 83].map((y) => (
        <path key={y} d={`M4 ${y}H436`} stroke="#ebd8c4" strokeOpacity=".5" />
      ))}
    </svg>
  )
}

export default function FretCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { invalid, range, value, rows } = calculate(input, lang)
  const headers = [
    m.fret,
    ...["mm", "in"].flatMap((u) => [
      m.position + " (" + u + ")",
      m.gap + " (" + u + ")",
    ]),
  ]
  const copy = [headers, ...rows.map((row) => row.cells)]
    .map((row) => row.join("\t"))
    .join("\n")
  function download() {
    const csv = writeCsv(
      headers,
      rows.map((row) => row.raw)
    )
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "fret-positions.csv"
    )
  }
  function field(key: Field, label: string, unit: string) {
    const error = invalid && key === input.field
    return (
      <div className="relative min-w-0">
        <Input
          value={value(key)}
          aria-label={label + " (" + unit + ")"}
          dir="ltr"
          autoComplete="off"
          inputMode="decimal"
          className="h-11 pr-11 tabular-nums md:text-base"
          aria-invalid={error}
          aria-describedby={id + (error ? "invalid" : "hint")}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) =>
            setInput({
              ...input,
              field: key,
              value: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
            })
          }
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground"
        >
          {unit}
        </span>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1fr_1.2fr]">
      <fieldset disabled={!ready} className={card + " @container"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.measurements}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={button}
            onClick={() => setInput(example)}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {fields.map(([key, mm, inch]) => (
          <div
            key={key}
            role="group"
            aria-label={m[key]}
            className="grid min-w-0 gap-2"
          >
            <span className="text-sm font-medium">{m[key]}</span>
            <div className="grid min-w-0 gap-2 @min-[17rem]:grid-cols-2">
              {field(mm, m[key], "mm")}
              {field(inch, m[key], "in")}
            </div>
            {invalid && (input.field === mm || input.field === inch) && (
              <p
                role="alert"
                id={id + "invalid"}
                className="text-sm text-red-700 dark:text-red-400"
              >
                {m.invalid}
              </p>
            )}
          </div>
        ))}
        <div className="grid gap-2">
          <Label htmlFor={id + "count"} className="leading-snug">
            {m.count}
          </Label>
          <Input
            id={id + "count"}
            inputMode="numeric"
            autoComplete="off"
            dir="ltr"
            className="h-11 md:text-base"
            value={input.count}
            aria-invalid={range}
            aria-describedby={range ? id + "range" : undefined}
            onChange={(e) =>
              setInput({
                ...input,
                count: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              })
            }
          />
          {range && (
            <p
              id={id + "range"}
              role="alert"
              className="text-sm text-red-700 dark:text-red-400"
            >
              {m.range}
            </p>
          )}
        </div>
        {rows.length > 0 && (
          <figure className="grid min-w-0 gap-2 border-t pt-4">
            <div
              dir="ltr"
              className="flex items-end justify-between gap-3 text-sm font-medium"
            >
              <bdi>{m.nut}</bdi>
              <bdi>
                {m.fret} {rows.at(-1)!.cells[0]}
              </bdi>
            </div>
            <Board rows={rows} />
            <figcaption className="text-sm text-muted-foreground">
              {m.guide}
            </figcaption>
          </figure>
        )}
      </fieldset>
      <section className={card + " @container"}>
        <h2 className="font-medium">{m.layout}</h2>
        {rows.length > 0 ? (
          <>
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                value={copy}
                key={copy}
                disabled={!ready}
                size="default"
                variant="default"
                className={button + " flex-auto"}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button
                variant="outline"
                className={button + " flex-auto"}
                disabled={!ready}
                onClick={download}
              >
                <Download />
                {m.download}
              </Button>
            </div>
            <div
              className="max-h-[32rem] min-w-0 overflow-auto rounded-lg border"
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling to the last fret.
              tabIndex={0}
              role="region"
              aria-label={m.layout}
            >
              <table className="w-full table-fixed text-xs tabular-nums @min-[19rem]:text-sm">
                <thead className="sticky top-0 bg-muted text-start">
                  <tr>
                    <th
                      scope="col"
                      className="w-[23%] px-1 py-2 text-start font-medium @min-[19rem]:w-1/5 @min-[19rem]:px-2"
                    >
                      {m.fret}
                    </th>
                    <th scope="col" className={cell + " font-medium"}>
                      {m.position}
                    </th>
                    <th scope="col" className={cell + " font-medium"}>
                      {m.gap}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {rows.map(({ cells }, i) => (
                    <tr
                      key={i}
                      className={
                        (i + 1) % 12 === 0
                          ? "bg-muted/60 font-semibold"
                          : "hover:bg-muted/50"
                      }
                    >
                      <th
                        scope="row"
                        className="px-1 py-2 text-start font-medium @min-[19rem]:px-2"
                      >
                        {cells[0]}
                      </th>
                      {[1, 2].map((col) => (
                        <td key={col} className={cell}>
                          <bdi dir="ltr">{cells[col]} mm</bdi>
                          <br />
                          <bdi
                            dir="ltr"
                            className="text-xs text-muted-foreground"
                          >
                            {cells[col + 2]} in
                          </bdi>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {m.empty}
          </p>
        )}
      </section>
    </div>
  )
}
