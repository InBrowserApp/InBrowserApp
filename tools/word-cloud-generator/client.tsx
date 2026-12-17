import {
  useEffect,
  useLayoutEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Button } from "@workspace/ui/components/ui/button"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { analyze, textLimit, ignoreLimit, type Term } from "./core/words"
import { draw, palettes, type Palette } from "./render"
import type english from "./messages/en.json"
export type Messages = typeof english
const selectClass =
  "h-11 bg-background border border-input rounded-lg w-full min-w-0 px-2 text-base font-normal dark:scheme-dark"
export default function WordCloudGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [text, setText] = useState(m.sample)
  const [ignore, setIgnore] = useState(m.common)
  const [maximum, setMaximum] = useState(40)
  const [palette, setPalette] = useState<Palette>("ocean")
  const [shown, setShown] = useState<Term[] | null>([])
  const [status, setStatus] = useState<"busy" | "failed" | null>(null)
  const [ready, setReady] = useState(false)
  const id = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const terms = useMemo(() => analyze(text, ignore, lang), [text, ignore, lang])
  const textInvalid = text.length > textLimit
  const ignoreInvalid = ignore.length > ignoreLimit
  const empty = !textInvalid && !text.trim()
  useEffect(() => setReady(true), [])
  useLayoutEffect(() => {
    setShown(
      terms?.length ? draw(canvas.current!, terms, maximum, palette) : []
    )
    setStatus(null)
  }, [terms, maximum, palette])
  const format = (n: number) => n.toLocaleString(lang)
  async function save() {
    setStatus("busy")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      downloadBlob(blob, "word-cloud.png")
      setStatus(null)
    } catch {
      setStatus("failed")
    }
  }
  return (
    <fieldset
      disabled={!ready || status === "busy"}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.text}
          </label>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              setText(empty ? m.sample : "")
              if (empty) setIgnore(m.common)
              input.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={input}
          className="field-sizing-fixed h-48 md:text-base"
          dir="auto"
          id={id}
          value={text}
          aria-invalid={textInvalid}
          aria-describedby={textInvalid ? id + "-error" : undefined}
          onChange={(e) => setText(e.target.value)}
        />
        <label className="grid gap-1.5 text-sm font-medium">
          {m.ignore}
          <Textarea
            className="field-sizing-fixed h-24 font-normal"
            dir="auto"
            value={ignore}
            aria-invalid={ignoreInvalid}
            aria-describedby={ignoreInvalid ? id + "-error" : undefined}
            onChange={(e) => setIgnore(e.target.value)}
          />
        </label>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {!terms && (
          <p
            id={id + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.limit}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <label className="grid min-w-0 grow basis-28 content-end gap-1.5 text-sm font-medium">
            {m.maximum}
            <select
              className={selectClass}
              value={maximum}
              onChange={(e) => setMaximum(Number(e.target.value))}
            >
              {[10, 20, 40, 60].map((n) => (
                <option value={n} key={n}>
                  {format(n)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 grow basis-48 content-end gap-1.5 text-sm font-medium">
            {m.palette}
            <select
              className={selectClass}
              value={palette}
              onChange={(e) => setPalette(e.target.value as Palette)}
            >
              {(Object.keys(palettes) as Palette[]).map((k) => (
                <option key={k} value={k}>
                  {m[k]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.cloud}</h2>
          <Button
            className="h-auto min-h-11 whitespace-normal"
            disabled={!shown?.length}
            onClick={save}
          >
            <Download />
            {m.download}
          </Button>
        </div>
        <canvas
          ref={canvas}
          width="1600"
          height="1000"
          aria-label={m.cloud}
          role="img"
          hidden={!shown?.length}
          className="h-auto w-full rounded-lg border bg-white"
        />
        {(!shown || status === "failed") && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
        <p role="status" className="text-sm text-muted-foreground">
          {!terms || !shown
            ? "—"
            : empty
              ? m.empty
              : !shown.length
                ? m.noWords
                : m.shown
                    .replace("{shown}", format(shown.length))
                    .replace("{total}", format(terms.length))}
        </p>
        {!!shown?.length && (
          <details>
            <summary className="cursor-pointer font-medium">{m.counts}</summary>
            <dl className="mt-3 grid grid-cols-2 gap-x-5 gap-y-1 text-sm">
              {shown.map(({ word, count }) => (
                <div
                  key={word}
                  className="flex min-w-0 justify-between gap-2 border-b py-1.5"
                >
                  <dt dir="auto" className="min-w-0">
                    {word}
                  </dt>
                  <dd className="font-medium tabular-nums">{format(count)}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </section>
    </fieldset>
  )
}
