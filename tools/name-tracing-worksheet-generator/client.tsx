import { memo, useState, useMemo, useEffect, useId } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  BookOpen,
  Eraser,
} from "@workspace/ui/icons"
import { font, prepare, type Page } from "./core/worksheet"
import type english from "./messages/en.json"
import "./worksheet.css"

export type Messages = typeof english

const rows = [0, 1, 2, 3, 4, 5, 6, 7]
const Sheet = memo(function Sheet({
  name,
  size,
  tracing,
}: Page & { tracing: number }) {
  return (
    <svg
      viewBox="0 0 760 1040"
      className="trace-page"
      role="img"
      aria-label={name}
      direction="ltr"
    >
      {rows.map((i) => (
        <g key={i} transform={`translate(0 ${94 + 130 * i})`}>
          <path
            d={`M10 ${-size * 0.764}H750 M10 0H750`}
            stroke="#91a8bd"
            strokeWidth="1.6"
          />
          <path
            d={`M10 ${-size * 0.537}H750`}
            stroke="#be9292"
            strokeWidth="1.4"
            strokeDasharray="8 7"
          />
          {i <= tracing && (
            <text
              x="380"
              y="0"
              textAnchor="middle"
              fontFamily={font}
              fontSize={size}
              fill={i === 0 ? "#24344d" : "#b6bbc3"}
            >
              {"\u2068" + name + "\u2069"}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
})

const selectClass =
  "h-11 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function NameTracingWorksheetGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [names, setNames] = useState(m.sample)
  const [tracing, setTracing] = useState(4)
  const [paper, setPaper] = useState("a4")
  const [selected, setIndex] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    // Measure with the same font as the sheet, including device fallback.
    const start = () => setReady(true)
    document.fonts.load('100px "Tracing Playpen"').then(start, start)
  }, [])
  const result = useMemo(
    () => (ready ? prepare(names) : undefined),
    [names, ready]
  )
  const pages = result?.pages ?? []
  const index = Math.min(selected, pages.length - 1)
  const page = pages[index]
  const error =
    result?.error &&
    m[result.error].replace("{line}", result.line?.toLocaleString(lang) ?? "")
  const hasInput = !!names.trim()
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-6 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="text-sm font-medium" htmlFor={id}>
            {m.names}
          </label>
          <Button
            variant="ghost"
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setNames(hasInput ? "" : m.sample)
              setIndex(0)
            }}
          >
            {hasInput ? <Eraser /> : <BookOpen />}
            {hasInput ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          value={names}
          placeholder={m.sample}
          onChange={(e) => setNames(e.target.value)}
          dir="auto"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
          className="field-sizing-fixed min-h-32 resize-y [unicode-bidi:plaintext] md:text-base"
        />
        <div id={id + "hint"} className="-mt-2 text-sm text-muted-foreground">
          {error && (
            <p role="alert" className="mb-1 text-destructive">
              {error}
            </p>
          )}
          {m.hint}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm font-medium">
          <label className="flex min-w-0 flex-col justify-between gap-1.5">
            {m.tracing}
            <select
              value={tracing}
              className={selectClass}
              onChange={(e) => setTracing(Number(e.target.value))}
            >
              {rows.map((n) => (
                <option key={n} value={n}>
                  {n.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-w-0 flex-col justify-between gap-1.5">
            {m.paper}
            <select
              value={paper}
              className={selectClass}
              onChange={(e) => setPaper(e.target.value)}
            >
              <option value="a4">A4</option>
              <option value="letter">US Letter</option>
            </select>
          </label>
        </div>
        <Button
          className="h-auto min-h-11 max-w-full whitespace-normal"
          disabled={!page}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.instructions}</p>
      </div>
      <div className="mx-auto grid w-full max-w-md min-w-0 gap-3">
        {page ? (
          <>
            <div className="flex min-h-10 items-center justify-between gap-2">
              <p aria-live="polite" className="text-sm font-medium">
                {m.count
                  .replace("{index}", (index + 1).toLocaleString(lang))
                  .replace("{total}", pages.length.toLocaleString(lang))}
              </p>
              {pages.length > 1 && (
                <div className="flex gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={m.previous}
                    disabled={!index}
                    onClick={() => setIndex(index - 1)}
                  >
                    <ChevronLeft className="rtl:rotate-180" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={m.next}
                    disabled={index === pages.length - 1}
                    onClick={() => setIndex(index + 1)}
                  >
                    <ChevronRight className="rtl:rotate-180" />
                  </Button>
                </div>
              )}
            </div>
            <div className="rounded-md border bg-white p-[5%] shadow-sm">
              <Sheet {...page} tracing={tracing} />
            </div>
            {createPortal(
              <div
                className="trace-print"
                data-paper={paper}
                aria-hidden="true"
              >
                {pages.map((p, i) => (
                  <div key={i} className="trace-sheet">
                    <Sheet {...p} tracing={tracing} />
                  </div>
                ))}
              </div>,
              document.body
            )}
          </>
        ) : (
          <p className="grid min-h-44 place-items-center rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground">
            {ready && (error || m.empty)}
          </p>
        )}
      </div>
    </fieldset>
  )
}
