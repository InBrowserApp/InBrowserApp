import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Diagram, blue, orange } from "./Diagram"
import { standard, values } from "./core/ucir"
import type english from "./messages/en.json"
export type Messages = typeof english
const chart = standard.map((a) => values(a, String))
export default function UnitCircle({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [angle, setAngle] = useState(30)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
    .format
  const v = values(angle, format)
  const separator = format(1.5).includes(",") ? "; " : ", "
  const pair = "(" + v.cos + separator + v.sin + ")"
  const rows = [
    [m.radians, v.radians, ""],
    [m.point, pair, ""],
    ["cos θ", v.cos, blue],
    ["sin θ", v.sin, orange],
    ["tan θ", v.tan ?? m.undefined, ""],
  ] as const
  const copy = [
    m.angle + " = " + v.degrees,
    ...rows.map(([k, value]) => k + " = " + value),
  ].join("\n")
  return (
    <div className="grid min-w-0 gap-6 [overflow-wrap:anywhere]">
      <div className="grid items-center gap-4 rounded-xl border bg-card p-3 sm:p-5 md:grid-cols-[1.25fr_1fr]">
        <Diagram angle={angle} setAngle={setAngle} label={m.diagram} />
        <div className="grid min-w-0 gap-3">
          <label
            className="flex items-center justify-between gap-2 font-medium"
            htmlFor={id}
          >
            {m.angle}
            <bdi aria-hidden="true" className="text-2xl tabular-nums">
              {v.degrees}
            </bdi>
          </label>
          <input
            type="range"
            id={id}
            dir="ltr"
            className="h-10 w-full cursor-pointer accent-foreground"
            min="0"
            max="360"
            step="1"
            value={angle}
            disabled={!ready}
            aria-valuetext={v.degrees}
            onChange={(e) => setAngle(e.target.valueAsNumber)}
          />
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <dl className="divide-y">
            {rows.map(([k, value, color]) => (
              <div
                key={k}
                className="flex flex-wrap justify-between gap-x-3 py-2"
              >
                <dt className={color}>
                  <bdi>{k}</bdi>
                </dt>
                <dd className="ms-auto font-medium tabular-nums">
                  <bdi dir={value === m.undefined ? "auto" : "ltr"}>
                    {value}
                  </bdi>
                </dd>
              </div>
            ))}
          </dl>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            disabled={!ready}
            className="h-auto min-h-11 whitespace-normal"
          />
        </div>
      </div>
      <section className="grid min-w-0 gap-2">
        <h2 className="text-lg font-medium" id={id + "title"}>
          {m.table}
        </h2>
        <p className="text-sm text-muted-foreground">{m.choose}</p>
        <div
          className="overflow-x-auto rounded-xl border"
          role="region"
          aria-labelledby={id + "title"}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll the table on narrow screens.
          tabIndex={0}
        >
          <table
            className="w-full text-center text-sm tabular-nums"
            aria-labelledby={id + "title"}
          >
            <thead className="bg-muted">
              <tr>
                {(
                  [
                    [m.degrees, "°"],
                    [m.radians, "rad"],
                    ["cos θ"],
                    ["sin θ"],
                    ["tan θ"],
                  ] as const
                ).map(([s, short]) => (
                  <th
                    key={s}
                    scope="col"
                    className="px-1 py-3 font-medium sm:px-2"
                  >
                    {short ? (
                      <>
                        <span className="sm:hidden" aria-hidden="true">
                          {short}
                        </span>
                        <span className="sr-only sm:not-sr-only">{s}</span>
                      </>
                    ) : (
                      <bdi>{s}</bdi>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.map((t, i) => {
                const a = standard[i]!
                return (
                  <tr
                    key={a}
                    className={
                      angle === a
                        ? "border-t bg-muted font-semibold"
                        : "border-t"
                    }
                  >
                    <th scope="row" className="p-0.5">
                      <Button
                        variant="link"
                        className="h-10 min-w-11 px-1 underline"
                        disabled={!ready}
                        aria-pressed={angle === a}
                        onClick={() => {
                          setAngle(a)
                          const slider = document.getElementById(id)
                          slider?.focus({ preventScroll: true })
                          slider?.scrollIntoView({ block: "center" })
                        }}
                      >
                        {t.degrees}
                      </Button>
                    </th>
                    {[t.radians, t.cos, t.sin, t.tan ?? m.undefined].map(
                      (s, i) => (
                        <td className="px-1 sm:px-2" key={i}>
                          {s === m.undefined ? (
                            s
                          ) : (
                            <bdi className="whitespace-nowrap" dir="ltr">
                              {s}
                            </bdi>
                          )}
                        </td>
                      )
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
