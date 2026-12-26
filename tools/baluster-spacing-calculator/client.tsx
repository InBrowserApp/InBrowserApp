import { useEffect, useId, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { Railing } from "./railing"
import { calculate, example, keys, type Field, type Unit } from "./core/spacing"
import type english from "./messages/en.json"

export type Messages = typeof english
const card =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
const cell = "px-1 py-2.5 text-end @min-[19rem]:px-2"
export default function BalusterSpacingCalculator({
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
  const result = calculate(input, lang)
  const { invalid, range, value } = result
  const rows = result.kind === "valid" ? result.rows : []
  const headers = [
    m.index,
    ...["mm", "in"].flatMap((u) => [
      m.edge + " (" + u + ")",
      m.center + " (" + u + ")",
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
      "baluster-marks.csv"
    )
  }
  function field(key: Field, unit: Unit) {
    const error = invalid.includes(key) && input[key].unit === unit
    return (
      <div className="relative min-w-0">
        <Input
          value={value(key, unit)}
          aria-label={m[key] + " (" + unit + ")"}
          dir="ltr"
          autoComplete="off"
          inputMode={unit === "mm" ? "decimal" : "text"}
          className="h-11 pr-11 tabular-nums md:text-base"
          aria-invalid={error}
          aria-describedby={id + (error ? key : "hint")}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) =>
            setInput({
              ...input,
              [key]: {
                unit,
                text: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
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
        {keys.map((key) => (
          <div
            key={key}
            role="group"
            aria-label={m[key]}
            className="grid min-w-0 gap-2"
          >
            <span className="text-sm font-medium">{m[key]}</span>
            <div className="grid min-w-0 gap-2 @min-[17rem]:grid-cols-2">
              {field(key, "mm")}
              {field(key, "in")}
            </div>
            {invalid.includes(key) && (
              <p
                role="alert"
                id={id + key}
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
            placeholder={m.auto}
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
        {result.kind === "valid" && (
          <figure className="grid min-w-0 gap-2 border-t pt-3">
            <Railing rows={rows} ratio={result.ratio} />
            <figcaption className="text-sm text-muted-foreground">
              {m.guide}
            </figcaption>
          </figure>
        )}
      </fieldset>
      <section className={card + " @container"}>
        {result.kind === "valid" ? (
          <>
            <dl aria-live="polite" className="grid gap-3 text-sm tabular-nums">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <dt className="font-medium">{m.number}</dt>
                <dd className="text-2xl font-semibold">{result.amount}</dd>
              </div>
              {(["gap", "pitch"] as const).map((key) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <dt>{m[key]}</dt>
                  <dd className="flex flex-wrap gap-x-3">
                    <bdi dir="ltr" className="font-semibold">
                      {result[key][0]} mm
                    </bdi>
                    <bdi dir="ltr" className="text-muted-foreground">
                      {result[key][1]} in
                    </bdi>
                  </dd>
                </div>
              ))}
            </dl>
            {result.outside && (
              <p
                role="alert"
                className="rounded-lg bg-amber-100 p-3 text-sm text-amber-950 dark:bg-amber-950 dark:text-amber-100"
              >
                {m.outside}
              </p>
            )}
            <p className="text-sm text-muted-foreground">{m.note}</p>
            <h2 className="border-t pt-4 font-medium">{m.layout}</h2>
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
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling to the last baluster.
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
                      {m.index}
                    </th>
                    <th scope="col" className={cell + " font-medium"}>
                      {m.edge}
                    </th>
                    <th scope="col" className={cell + " font-medium"}>
                      {m.center}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {rows.map(({ cells }, i) => (
                    <tr key={i} className="hover:bg-muted/50">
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
          <p
            role={result.kind === "empty" ? "status" : "alert"}
            className="text-sm"
          >
            {m[result.kind]}
          </p>
        )}
      </section>
    </div>
  )
}
