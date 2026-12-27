import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  Download,
  Eraser,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { chartPng, chartSvg } from "@workspace/ui/lib/chart-export"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Input } from "@workspace/ui/components/ui/input"
import { analyze, csv, example, keys, label, type Sample } from "./core/plot"
import { Plot } from "./chart"
import type english from "./messages/en.json"
export type Messages = typeof english

const card =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"

export default function TernaryPlotMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [text, setText] = useState(example)
  const [names, setNames] = useState(["", "", ""])
  const [title, setTitle] = useState("")
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "busy" | "failed">(
    "loading"
  )
  useEffect(() => setStatus("ready"), [])
  const result = useMemo(() => analyze(text, lang), [text, lang])
  const axes = keys.map((key, i) => label(names[i]!) || key)
  const conflicts = axes.map(
    (axis) => axes.indexOf(axis) !== axes.lastIndexOf(axis)
  )
  const duplicate = conflicts.includes(true)
  const invalid = result.kind !== "valid" && result.kind !== "empty"
  const empty = !text.trim()
  const zoomLabel = zoomed ? m.zoomOut : m.zoomIn
  function edit(value: string) {
    setText(value)
    setIndex(0)
    setStatus("ready")
  }
  async function save(format: "png" | "svg" | "csv", samples: Sample[]) {
    try {
      setStatus("busy")
      const source =
        format === "csv"
          ? csv(samples, axes, m.sample, m.total)
          : chartSvg(svg.current!)
      const blob = format === "png" ? await chartPng(source, 2) : source
      downloadBlob(blob, "ternary-plot." + format)
      setStatus("ready")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      onChange={() => {
        if (status === "failed") setStatus("ready")
      }}
      disabled={status === "loading" || status === "busy"}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id}>{m.data}</Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              edit(empty ? example : "")
              area.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={area}
          id={id}
          value={text}
          dir="ltr"
          spellCheck={false}
          onChange={(e) => edit(e.target.value)}
          className="field-sizing-fixed min-h-44 font-mono text-base sm:text-sm"
          aria-invalid={invalid}
          aria-describedby={id + "hint" + (invalid ? " " + id + "error" : "")}
        />
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        {result.kind !== "valid" && (
          <p
            id={id + "error"}
            role={invalid ? "alert" : "status"}
            className={
              invalid
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {result.kind === "limit" || result.kind === "empty"
              ? m[result.kind]
              : m[result.kind].replace(
                  "{line}",
                  result.line.toLocaleString(lang)
                )}
          </p>
        )}
        <div className="grid grid-cols-3 items-end gap-2">
          {(["top", "left", "right"] as const).map((prop, i) => (
            <label
              className="grid min-w-0 gap-2 text-sm font-medium"
              key={prop}
            >
              {m[prop]}
              <Input
                dir="auto"
                className="h-11"
                placeholder={keys[i]}
                aria-invalid={conflicts[i]}
                aria-describedby={conflicts[i] ? id + "duplicate" : undefined}
                value={names[i]}
                maxLength={24}
                onChange={(e) =>
                  setNames(
                    names.map((name, k) => (k === i ? e.target.value : name))
                  )
                }
              />
            </label>
          ))}
        </div>
        {duplicate && (
          <p
            id={id + "duplicate"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.duplicate}
          </p>
        )}
        <Label htmlFor={id + "title"}>{m.title}</Label>
        <Input
          id={id + "title"}
          className="h-11"
          dir="auto"
          value={title}
          maxLength={48}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      {result.kind === "valid" && !duplicate && (
        <>
          <section className={card}>
            <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm font-medium">
              {m.inspect}
              <select
                className="h-11 min-w-0 flex-auto rounded-lg border border-input bg-background px-2 text-base sm:text-sm"
                value={index}
                onChange={(e) => setIndex(Number(e.target.value))}
              >
                <option value={-1}>{m.all}</option>
                {result.samples.map(({ name }, i) => (
                  <option key={i} value={i}>
                    {(i + 1).toLocaleString(lang)}
                    {name !== String(i + 1) && " · \u2068" + name + "\u2069"}
                  </option>
                ))}
              </select>
            </label>
            <div
              className="overflow-x-auto"
              dir="ltr"
              role="region"
              aria-label={m.chart}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling when zoomed.
              tabIndex={0}
            >
              <Plot
                svg={svg}
                samples={result.samples}
                selected={result.samples[index]}
                axes={axes}
                title={label(title)}
                chart={m.chart}
                lang={lang}
                zoomed={zoomed}
              />
            </div>
            <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_2.75rem] gap-2 sm:flex sm:flex-wrap">
              {(["png", "svg", "csv"] as const).map((k) => (
                <Button
                  variant={k === "png" ? "default" : "outline"}
                  key={k}
                  className="flex-auto max-sm:px-1"
                  onClick={() => save(k, result.samples)}
                  aria-label={m[k]}
                  title={m[k]}
                >
                  <Download className="hidden sm:block" />
                  <span className="sm:hidden">{k.toUpperCase()}</span>
                  <span className="hidden sm:inline">{m[k]}</span>
                </Button>
              ))}
              <Button
                size="icon"
                className="size-11"
                variant="outline"
                aria-label={zoomLabel}
                title={zoomLabel}
                onClick={() => setZoomed(!zoomed)}
              >
                {zoomed ? <ZoomOut /> : <ZoomIn />}
              </Button>
            </div>
            {status === "failed" && (
              <p role="alert" className="text-sm text-destructive">
                {m.failed}
              </p>
            )}
          </section>
          <section className={card + " lg:col-span-2"}>
            <h2 className="font-medium">{m.table}</h2>
            <p className="text-sm text-muted-foreground">{m.explain}</p>
            <table
              aria-label={m.table}
              className="w-full table-fixed text-end text-xs tabular-nums sm:text-sm"
            >
              <thead className="bg-muted">
                <tr>
                  <th
                    scope="col"
                    className="w-[31%] p-1.5 text-start font-medium sm:w-1/4"
                  >
                    {m.sample}
                  </th>
                  {axes.map((axis) => (
                    <th
                      key={axis}
                      scope="col"
                      className="px-0.5 py-2 text-end font-medium"
                    >
                      <bdi>{axis}</bdi>
                    </th>
                  ))}
                  <th
                    scope="col"
                    className="hidden p-2 text-end font-medium sm:table-cell"
                  >
                    {m.total}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {result.samples.map((row, i) => (
                  <tr
                    key={i}
                    className={i === index ? "bg-primary/10" : undefined}
                  >
                    <th scope="row" className="p-1.5 text-start font-medium">
                      <bdi>{row.name}</bdi>
                      <span className="block font-normal text-muted-foreground sm:hidden">
                        {m.total} <bdi dir="ltr">{row.sum}</bdi>
                      </span>
                    </th>
                    {row.shares.map((share, j) => (
                      <td key={j} className="px-0.5 py-2">
                        <bdi dir="ltr">{share}</bdi>
                      </td>
                    ))}
                    <td className="hidden p-2 sm:table-cell">
                      <bdi dir="ltr">{row.sum}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </fieldset>
  )
}
