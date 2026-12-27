import { useId, useMemo, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Sparkles,
  Eraser,
  Download,
  ChevronLeft,
  ChevronRight,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseCards, limit } from "./core/cards"
import type english from "./messages/en.json"
export type Messages = typeof english
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-10 [&_button]:h-auto [&_button]:whitespace-normal [&_button]:max-w-full"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
async function decode(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}
export default function CsvToAnkiConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [{ source, fileName }, setInput] = useState({
    source: "",
    fileName: "",
  })
  const [header, setHeader] = useState(false)
  const [name, setName] = useState(m.defaultDeck)
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<"fileError" | "large" | "reading">()
  const [building, setBuilding] = useState(false)
  const [failed, setFailed] = useState(false)
  const task = useTextFileImport(decode)
  function edit(value: string, fileName = "") {
    task.cancel()
    setIndex(0)
    setInput({ source: value, fileName })
    setStatus(undefined)
    setFailed(false)
  }
  function open(file: File) {
    edit("")
    setHeader(false)
    if (file.size > limit) {
      setStatus("large")
      return
    }
    setStatus("reading")
    void task.read(
      file,
      (text) => edit(text.replace(/\r\n?/g, "\n"), file.name),
      () => setStatus("fileError")
    )
  }
  const result = useMemo(
    () => parseCards(source, header, fileName),
    [source, header, fileName]
  )
  const cards = result?.cards
  const error = status === "reading" ? undefined : (status ?? result?.error)
  const clear = !!(source || status)
  const invalid =
    !name.replace(/\p{Cf}/gu, "").trim() || /[":\p{Cc}]/u.test(name)
  async function download() {
    if (!cards || invalid) return
    setBuilding(true)
    setFailed(false)
    try {
      const { build } = await import("./core/package")
      downloadBlob(await build(name.trim(), cards), "anki-deck.apkg")
    } catch {
      setFailed(true)
    } finally {
      setBuilding(false)
    }
  }
  return (
    <fieldset
      disabled={building}
      className="grid min-w-0 items-start gap-4 lg:grid-cols-2"
    >
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <label htmlFor={id} className="font-medium">
            {m.input}
          </label>
          <div className={actions}>
            <ToolOpenTextFile
              label={m.open}
              onFile={open}
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
              size="sm"
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setHeader(false)
                edit(clear ? "" : m.sample)
                document.getElementById(id)?.focus()
              }}
            >
              {clear ? <Eraser /> : <Sparkles />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
        </div>
        <Textarea
          id={id}
          dir="ltr"
          className="field-sizing-fixed h-56 font-mono"
          spellCheck={false}
          placeholder={m.sample}
          value={source}
          onPaste={(e) => {
            const { selectionStart, selectionEnd } = e.currentTarget
            if (
              selectionStart === 0 &&
              selectionEnd === source.length &&
              source
            ) {
              const value = e.clipboardData.getData("text/plain")
              if (!value) return
              e.preventDefault()
              setHeader(false)
              edit(value.replace(/\r\n?/g, "\n"))
            }
          }}
          onChange={(e) => {
            const value = e.target.value
            if (!value) setHeader(false)
            edit(value, value ? fileName : "")
          }}
          aria-invalid={!!error}
          aria-describedby={id + "hint"}
        />
        <label className="flex min-h-10 items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0"
            checked={header}
            onChange={(e) => {
              setHeader(e.target.checked)
              setIndex(0)
              setFailed(false)
            }}
          />
          {m.header}
        </label>
        <div
          id={id + "hint"}
          className="grid gap-2 text-sm text-muted-foreground"
        >
          {error && (
            <p role="alert" className="text-destructive">
              {result?.record && (
                <strong>
                  {m.record.replace("{n}", result.record.toLocaleString(lang))}{" "}
                  ·{" "}
                </strong>
              )}
              {m[error]}
            </p>
          )}
          <p>{m.hint}</p>
          <p>{m.privacy}</p>
        </div>
      </section>
      <section className={panel}>
        <div className={actions + " justify-between"}>
          <h2 className="font-medium">{m.preview}</h2>
          {cards && (
            <span role="status" className="text-sm text-muted-foreground">
              {m.count.replace("{n}", cards.length.toLocaleString(lang))}
            </span>
          )}
        </div>
        {cards ? (
          <>
            <dl
              aria-live="polite"
              className="grid min-w-0 gap-4 rounded-lg border bg-muted/30 p-4"
            >
              {(["front", "back"] as const).map((key, i) => (
                <div key={key} className={i ? "border-t pt-3" : ""}>
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd
                    dir="auto"
                    className="mt-1 max-h-40 overflow-auto text-lg whitespace-pre-wrap"
                  >
                    {cards[index]![i]}
                  </dd>
                </div>
              ))}
            </dl>
            <div className={actions + " justify-center"}>
              <Button
                aria-label={m.previous}
                variant="outline"
                size="icon"
                disabled={!index}
                onClick={() => setIndex(index - 1)}
              >
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
              <bdi dir="ltr" className="text-sm tabular-nums">
                {(index + 1).toLocaleString(lang)} /{" "}
                {cards.length.toLocaleString(lang)}
              </bdi>
              <Button
                aria-label={m.next}
                variant="outline"
                size="icon"
                disabled={index === cards.length - 1}
                onClick={() => setIndex(index + 1)}
              >
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </div>
          </>
        ) : (
          <p
            className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground"
            role="status"
          >
            {status === "reading" ? m.reading : error ? "—" : m.empty}
          </p>
        )}
        <label htmlFor={id + "name"} className="text-sm font-medium">
          {m.deck}
        </label>
        <Input
          id={id + "name"}
          value={name}
          maxLength={100}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : undefined}
          onChange={(e) => {
            setName(e.target.value)
            setFailed(false)
          }}
        />
        {invalid && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m.nameError}
          </p>
        )}
        <Button
          disabled={!cards || invalid || building}
          className="h-auto min-h-11 whitespace-normal"
          onClick={download}
        >
          <Download />
          {building ? m.building : m.download}
        </Button>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.failed}
          </p>
        )}
      </section>
    </fieldset>
  )
}
