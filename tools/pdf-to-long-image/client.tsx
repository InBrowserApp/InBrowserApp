import { useEffect, useMemo, useRef, useState, useId } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { parseRange } from "@tool/pdf-to-grayscale/page-range"
import { Result } from "./result"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { FileImage } from "@workspace/ui/icons"

import type { Format } from "./convert"
import type english from "./messages/en.json"
export type Messages = typeof english
type Source = { name: string; pdf?: PDFDocumentProxy | "error" }

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [source, setSource] = useState<Source>()
  const reader = useRef<AbortController>(null)
  useEffect(() => () => reader.current?.abort(), [])
  async function open(file: File) {
    reader.current?.abort()
    const request = new AbortController()
    reader.current = request
    const { name } = file
    setSource({ name })
    if (!file.size || file.size > 64 * 1024 * 1024) {
      setSource({ name, pdf: "error" })
      return
    }
    const pdf = await openEditablePdf(file, request.signal).catch(
      () => "error" as const
    )
    if (!request.signal.aborted) setSource({ name, pdf })
  }
  return (
    <div
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={source ? true : undefined}
    >
      <FileDropPicker
        name={source?.name ?? ""}
        labels={m}
        formats="PDF"
        accept=".pdf,application/pdf"
        icon={FileImage}
        onFile={open}
      />
      <p className="text-center text-sm text-muted-foreground">{m.limits}</p>
      {source &&
        (!source.pdf ? (
          <p role="status">{m.opening}</p>
        ) : source.pdf === "error" ? (
          <p role="alert" className="text-destructive">
            {m.openError}
          </p>
        ) : (
          <Editor pdf={source.pdf} name={source.name} m={m} lang={lang} />
        ))}
    </div>
  )
}

function Editor({
  pdf,
  name,
  m,
  lang,
}: {
  pdf: PDFDocumentProxy
  name: string
  m: Messages
  lang: string
}) {
  const id = useId()
  const [range, setRange] = useState("")
  const [width, setWidth] = useState(1080)
  const [format, setFormat] = useState<Format>("PNG")
  const selection = useMemo(
    () =>
      range.length > 4096
        ? null
        : parseRange(
            range.trim() || "1-" + pdf.numPages,
            pdf.numPages,
            lang,
            32
          ),
    [range, pdf.numPages, lang]
  )
  const pages = selection === "tooMany" ? null : selection
  const total = pdf.numPages.toLocaleString(lang, { useGrouping: false })
  const error =
    selection === null
      ? m.rangeError.replace("{total}", total)
      : selection === "tooMany"
        ? m.tooMany
        : null
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <Label htmlFor={id}>{m.range}</Label>
          <Input
            id={id}
            placeholder={m.all}
            dir="ltr"
            className="h-11"
            value={range}
            aria-invalid={!!error}
            aria-describedby={id + "-hint"}
            onChange={(e) => {
              setRange(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
            }}
          />
          <div id={id + "-hint"} className="text-sm text-muted-foreground">
            <p>{m.hint}</p>
            {selection === "tooMany" && (
              <p>
                {m.all} · {total}
              </p>
            )}
            {!pages ? (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            ) : (
              <p role="status">
                {m.selected
                  .replace("{count}", pages.length.toLocaleString(lang))
                  .replace("{total}", total)}
              </p>
            )}
          </div>
        </div>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.width}
          <select
            dir="ltr"
            className="h-11 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
          >
            {[640, 1080, 1440, 1920].map((n) => (
              <option key={n} value={n}>
                {n} px
              </option>
            ))}
          </select>
        </label>
        <fieldset className="grid min-w-0 gap-2">
          <legend className="mb-2 text-sm font-medium">{m.format}</legend>
          <div className="flex gap-2">
            {(["PNG", "JPG"] as const).map((f) => (
              <Button
                key={f}
                variant={format === f ? "default" : "outline"}
                aria-pressed={format === f}
                className="h-11"
                onClick={() => setFormat(f)}
              >
                {f}
              </Button>
            ))}
          </div>
        </fieldset>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
      {pages && (
        <Result
          key={range + "-" + width + format}
          pdf={pdf}
          name={name}
          numbers={pages}
          width={width}
          format={format}
          lang={lang}
          m={m}
        />
      )}
    </div>
  )
}
