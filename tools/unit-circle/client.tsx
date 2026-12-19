import { useState, useEffect, useId, type PointerEvent } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { position, standard, values, angleAt } from "./core/ucir"
import type english from "./messages/en.json"
export type Messages = typeof english
const blue = "text-blue-700 dark:text-blue-400"
const orange = "text-orange-700 dark:text-orange-400"
function Diagram({
  angle,
  setAngle,
  label,
}: {
  angle: number
  setAngle: (a: number) => void
  label: string
}) {
  const { x, y } = position(angle)
  const X = x * 145,
    Y = -y * 145
  function move(e: PointerEvent<SVGSVGElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    const a = angleAt(
      ((e.clientX - box.left) * 400) / box.width - 200,
      200 - ((e.clientY - box.top) * 400) / box.height
    )
    if (a !== null) setAngle(a)
  }
  return (
    <svg
      viewBox="-200 -200 400 400"
      role="img"
      aria-label={label}
      className="mx-auto w-full max-w-[27rem] cursor-crosshair touch-none text-foreground select-none"
      direction="ltr"
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e)
      }}
    >
      <circle r="145" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M-153 0H153 M0 -153V153"
        stroke="currentColor"
        strokeOpacity=".55"
      />
      <g fontSize="16" textAnchor="middle" fill="currentColor">
        {standard.slice(0, -1).map((a) => {
          const p = position(a)
          const active = a === angle % 360
          return (
            <g key={a}>
              <circle cx={145 * p.x} cy={-145 * p.y} r="3" />
              <text
                x={175 * p.x}
                y={-175 * p.y + 5}
                fontWeight={active ? 700 : 400}
              >
                {a === 0 && angle === 360 ? 360 : a}°
              </text>
            </g>
          )
        })}
      </g>
      {angle === 360 ? (
        <circle
          r="32"
          fill="currentColor"
          fillOpacity=".07"
          stroke="currentColor"
        />
      ) : (
        angle > 0 && (
          <path
            d={`M0 0 H32 A32 32 0 ${angle > 180 ? 1 : 0} 0 ${x * 32} ${-y * 32}Z`}
            fill="currentColor"
            fillOpacity=".07"
            stroke="currentColor"
          />
        )
      )}
      <path
        d={`M0 ${Y} H${X}`}
        stroke="currentColor"
        strokeDasharray="4 4"
        opacity=".6"
      />
      <line x2={X} y2={Y} stroke="currentColor" strokeWidth="2.5" />
      <line x2={X} stroke="currentColor" strokeWidth="4" className={blue} />
      <line
        x1={X}
        x2={X}
        y2={Y}
        stroke="currentColor"
        strokeWidth="4"
        className={orange}
      />
      <circle r="4" fill="currentColor" />
      <circle
        cx={X}
        cy={Y}
        r="8"
        fill="currentColor"
        strokeWidth="2"
        className="stroke-background"
      />
    </svg>
  )
}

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
            <bdi className="text-2xl tabular-nums">{v.degrees}</bdi>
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
                {[m.degrees, m.radians, "cos θ", "sin θ", "tan θ"].map((s) => (
                  <th
                    key={s}
                    scope="col"
                    className="px-1 py-3 font-medium sm:px-2"
                  >
                    {s === m.degrees || s === m.radians ? (
                      <>
                        <span className="sm:hidden" aria-hidden="true">
                          {s === m.degrees ? "°" : "rad"}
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
              {standard.map((a) => {
                const t = values(a, format)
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
