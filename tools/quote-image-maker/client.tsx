import { useId, useRef, useLayoutEffect, useState } from "react"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  formats,
  themes,
  type Format,
  type Font,
  type Theme,
} from "./core/quote"
import { draw } from "./render"
import type english from "./messages/en.json"
export type Messages = typeof english
const colors = {
  dawn: "linear-gradient(#fff1da,#ffc8a1 75%,#a45351 76%,#392d45)",
  ink: "#142635",
  paper: "#fffdf5",
}
const selectClass =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
export default function QuoteImageMaker({
  messages: m,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const author = useRef<HTMLInputElement>(null)
  const [quote, setQuote] = useState(m.sample)
  const [credit, setCredit] = useState(m.source)
  const [theme, setTheme] = useState<Theme>("dawn")
  const [font, setFont] = useState<Font>("serif")
  const [size, setSize] = useState<Format>("square")
  const [width, height] = formats[size]
  const [status, setStatus] = useState<
    "init" | "empty" | "long" | "failed" | null
  >("init")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(false)
  const empty = !quote && !credit
  useLayoutEffect(() => {
    setError(false)
    setStatus(
      draw(
        canvas.current!,
        quote,
        credit,
        theme,
        font,
        getComputedStyle(input.current!).direction === "rtl",
        getComputedStyle(author.current!).direction === "rtl"
      )
    )
  }, [quote, credit, theme, font, size])
  async function save() {
    setSaving(true)
    setError(false)
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      downloadBlob(blob, "quote.png")
    } catch {
      setError(true)
    } finally {
      setSaving(false)
    }
  }
  return (
    <fieldset
      disabled={status === "init" || saving}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {m.quote}
            </label>
            <Button
              size="sm"
              variant="ghost"
              className="h-auto min-h-9 whitespace-normal"
              onClick={() => {
                setQuote(empty ? m.sample : "")
                setCredit(empty ? m.source : "")
                input.current!.focus()
              }}
            >
              {empty ? <BookOpen /> : <Eraser />}
              {empty ? m.example : m.clear}
            </Button>
          </div>
          <Textarea
            id={id}
            ref={input}
            dir="auto"
            className="field-sizing-fixed min-h-28 text-base"
            value={quote}
            onChange={(e) => setQuote(e.currentTarget.value)}
            aria-invalid={quote.length > 800}
          />
          {quote.length > 800 && (
            <bdi dir="ltr" className="text-sm text-destructive">
              {quote.length} / 800
            </bdi>
          )}
        </div>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.credit}
          <Input
            ref={author}
            dir="auto"
            className="h-11 min-w-0 font-normal md:text-base"
            value={credit}
            onChange={(e) => setCredit(e.currentTarget.value)}
            aria-invalid={credit.length > 160}
          />
          {credit.length > 160 && (
            <bdi dir="ltr" className="text-sm text-destructive">
              {credit.length} / 160
            </bdi>
          )}
        </label>
        <fieldset className="flex min-w-0 flex-wrap gap-2">
          <legend className="mb-2 text-sm font-medium">{m.design}</legend>
          {themes.map((t) => (
            <label
              key={t}
              className="grid min-w-16 grow cursor-pointer content-start gap-2 rounded-lg border p-2 text-center text-sm has-checked:border-primary has-checked:ring-1 has-checked:ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
            >
              <input
                type="radio"
                className="sr-only"
                name={id + "theme"}
                checked={theme === t}
                onChange={() => setTheme(t)}
              />
              <span
                className="h-7 rounded border"
                style={{ background: colors[t] }}
              />
              {m[t]}
            </label>
          ))}
        </fieldset>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.font}
          <select
            className={selectClass}
            value={font}
            onChange={(e) => setFont(e.target.value as Font)}
          >
            <option value="serif">{m.serif}</option>
            <option value="sans">{m.sans}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.size}
          <select
            className={selectClass}
            value={size}
            onChange={(e) => setSize(e.target.value as Format)}
          >
            {(Object.keys(formats) as Format[]).map((k) => (
              <option key={k} value={k}>
                {m[k]} · {"\u2066" + formats[k].join(" × ") + "\u2069"}
              </option>
            ))}
          </select>
        </label>
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:sticky md:top-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.preview}</h2>
          <bdi dir="ltr" className="text-sm text-muted-foreground tabular-nums">
            {width} × {height} px
          </bdi>
        </div>
        <div className="grid min-h-32 min-w-0 place-items-center rounded-md bg-muted/50">
          <canvas
            ref={canvas}
            width={width}
            height={height}
            className="max-h-[60svh] max-w-full rounded-sm"
            hidden={!!status}
            role="img"
            aria-label={[quote, credit].join(" ")}
          />
          {status && status !== "init" && (
            <p
              role={status === "empty" ? "status" : "alert"}
              className={
                "p-4 text-center text-sm " +
                (status === "empty"
                  ? "text-muted-foreground"
                  : "text-destructive")
              }
            >
              {m[status]}
            </p>
          )}
        </div>
        <Button
          disabled={!!status}
          onClick={save}
          className="h-auto min-h-11 whitespace-normal"
        >
          <Download />
          {m.download}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </section>
    </fieldset>
  )
}
