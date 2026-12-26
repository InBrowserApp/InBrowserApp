import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Palette, RotateCcw, LoaderCircle } from "@workspace/ui/icons"
import { scan, type Page } from "./scan"
import { ranges } from "./core/color"
import type english from "./messages/en.json"
export type Messages = typeof english
type Props = { lang: string; messages: Messages }
const button = "h-auto min-h-10 max-w-full whitespace-normal"

export default function Client({ lang, messages: m }: Props) {
  const picker = useRef<HTMLButtonElement>(null)
  const request = useRef<AbortController>(null)
  const [name, setName] = useState("")
  const [status, setStatus] = useState("")
  const [result, setResult] = useState<Page[] | "limit" | "failed">()
  useEffect(() => () => request.current?.abort(), [])
  function clear() {
    request.current?.abort()
    setName("")
    setResult(undefined)
  }
  async function open(file: File) {
    clear()
    const controller = new AbortController()
    request.current = controller
    setName(file.name)
    setStatus(m.opening)
    try {
      const pages = await scan(file, controller.signal, (n, total) =>
        setStatus(
          m.progress
            .replace("{current}", n.toLocaleString(lang))
            .replace("{total}", total.toLocaleString(lang))
        )
      )
      if (!controller.signal.aborted) setResult(pages)
    } catch {
      if (!controller.signal.aborted) setResult("failed")
    } finally {
      // The shared PDF reader releases the document and worker on abort.
      controller.abort()
    }
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!name || undefined}
    >
      <FileDropPicker
        compactName
        buttonRef={picker}
        name={name}
        onFile={open}
        labels={m}
        icon={Palette}
        accept=".pdf,application/pdf"
        formats={"PDF · 64 MiB · " + m.limits}
      />
      {name && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {!result ? (
            <p role="status" className="flex items-center gap-2 text-sm">
              <LoaderCircle className="size-4 motion-safe:animate-spin" />
              {status}
            </p>
          ) : typeof result === "string" ? (
            <p role="alert" className="text-sm text-destructive">
              {m[result]}
            </p>
          ) : (
            <h2 className="font-medium">{m.review}</h2>
          )}
          <Button
            className={button}
            variant="outline"
            onClick={() => {
              flushSync(clear)
              picker.current?.focus()
            }}
          >
            {result ? m.clear : m.cancel}
          </Button>
        </div>
      )}
      {Array.isArray(result) && (
        <Results pages={result} lang={lang} messages={m} />
      )}
    </div>
  )
}

const batch = 12
function Results({ pages, lang, messages: m }: Props & { pages: Page[] }) {
  const [start, setStart] = useState(0)
  const end = Math.min(pages.length, start + batch)
  const [changes, setChanges] = useState(new Set<number>())
  const format = (n: number) => n.toLocaleString(lang)
  const pageLabel = (n: number) => m.page.replace("{number}", format(n))
  const firstTile = useRef<HTMLButtonElement>(null)
  function showBatch(offset: number) {
    flushSync(() => setStart(offset))
    firstTile.current?.focus()
  }
  const color = (page: Page) => page.color !== changes.has(page.number)
  const groups: { color: number[]; mono: number[] } = { color: [], mono: [] }
  for (const page of pages)
    groups[color(page) ? "color" : "mono"].push(page.number)
  function toggle(n: number) {
    const next = new Set(changes)
    if (next.has(n)) next.delete(n)
    else next.add(n)
    setChanges(next)
  }
  return (
    <>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        {(["color", "mono"] as const).map((key) => {
          const list = ranges(groups[key])
          return (
            <section
              key={key}
              className="grid min-w-0 content-start gap-2 rounded-xl border bg-card p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  aria-live="polite"
                  className="flex items-center gap-2 font-medium"
                >
                  <span className="text-xl font-semibold tabular-nums">
                    {format(groups[key].length)}
                  </span>
                  {m[key]}
                </h3>
                <ToolCopyButton
                  key={list}
                  value={list}
                  ariaLabel={m.copy + " · " + m[key]}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.copyFailed}
                  className="h-auto min-h-9 max-w-full whitespace-normal"
                />
              </div>
              <p dir="ltr" className="max-h-24 overflow-auto font-mono text-sm">
                {list || "—"}
              </p>
            </section>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className={button}
          disabled={!changes.size}
          onClick={() => setChanges(new Set())}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {pages.slice(start, end).map((page) => (
          <button
            key={page.number}
            ref={page.number === start + 1 ? firstTile : undefined}
            type="button"
            aria-label={pageLabel(page.number) + " · " + m.color}
            aria-pressed={color(page)}
            onClick={() => toggle(page.number)}
            className="grid min-w-0 cursor-pointer content-start gap-1 rounded-xl border bg-card p-2 text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-primary"
          >
            <img
              className="mb-1 h-36 w-full rounded-md bg-muted object-contain"
              src={page.image}
              alt=""
            />
            <span className="font-medium">{pageLabel(page.number)}</span>
            <span className="text-xs text-muted-foreground">
              {color(page) ? m.color : m.mono}
            </span>
          </button>
        ))}
      </div>
      {pages.length > batch && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            className={button}
            variant="outline"
            disabled={!start}
            onClick={() => showBatch(start - batch)}
          >
            {m.previous}
          </Button>
          <bdi dir="ltr" role="status">
            {format(start + 1)}
            {end > start + 1 && "–" + format(end)} / {format(pages.length)}
          </bdi>
          <Button
            className={button}
            variant="outline"
            disabled={end === pages.length}
            onClick={() => showBatch(start + batch)}
          >
            {m.next}
          </Button>
        </div>
      )}
    </>
  )
}
