import { useId, useMemo, useRef, useState, useEffect } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Eraser,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { splitText, type Unit } from "./core/split"
import type english from "./messages/en.json"
export type Messages = typeof english
const button = "min-h-11 h-auto max-w-full whitespace-normal"
const area = "field-sizing-fixed h-48 resize-y md:h-64"
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const header = "flex flex-wrap items-center justify-between gap-2"
export default function TextSplitter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [limit, setLimit] = useState("2000")
  const [unit, setUnit] = useState<Unit>("visible")
  const [words, setWords] = useState(true)
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState<"idle" | "working" | "zipError">("idle")
  const active = useRef<AbortController>(null)
  useEffect(() => () => active.current?.abort(), [])
  function reset() {
    active.current?.abort()
    setStatus("idle")
    setIndex(0)
  }
  const result = useMemo(
    () => splitText(text, limit, unit, words),
    [text, limit, unit, words]
  )
  const parts = Array.isArray(result) ? result : []
  const part = parts[index]
  const count = (n: number) => n.toLocaleString(lang, { useGrouping: false })
  async function download() {
    const job = new AbortController()
    active.current = job
    setStatus("working")
    try {
      const files = parts.map((p, i) => {
        const path = "part-" + String(i + 1).padStart(4, "0") + ".txt"
        return {
          path,
          file: new File([p.text], path, { type: "text/plain;charset=utf-8" }),
        }
      })
      const blob = await createZip(files, 0, job.signal, () => {})
      if (!job.signal.aborted) {
        downloadBlob(blob, "text-parts.zip")
        setStatus("idle")
      }
    } catch {
      if (!job.signal.aborted) setStatus("zipError")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className={header}>
          <label className="font-medium" htmlFor={id}>
            {m.source}
          </label>
          <Button
            size="sm"
            variant="ghost"
            className={button}
            onClick={() => {
              reset()
              if (!text) {
                setLimit("32")
                setUnit("visible")
                setWords(true)
              }
              setText(text ? "" : m.sample)
              source.current?.focus()
            }}
          >
            {text ? <Eraser /> : <BookOpen />}
            {text ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          id={id}
          ref={source}
          dir="auto"
          spellCheck={false}
          className={area}
          placeholder={m.paste}
          value={text}
          onChange={(e) => {
            reset()
            setText(e.target.value)
          }}
        />
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <label className="grid min-w-0 content-between gap-2 text-sm font-medium">
            {m.limit}
            <Input
              inputMode="numeric"
              dir="ltr"
              className="h-11 font-normal md:text-base"
              value={limit}
              aria-invalid={result === "invalid"}
              aria-describedby={result === "invalid" ? id + "error" : undefined}
              onChange={(e) => {
                reset()
                setLimit(e.target.value)
              }}
            />
          </label>
          <label className="grid min-w-0 content-between gap-2 text-sm font-medium">
            {m.unit}
            <select
              className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
              value={unit}
              onChange={(e) => {
                reset()
                setUnit(e.target.value as Unit)
              }}
            >
              <option value="visible">{m.visible}</option>
              <option value="utf16">{m.utf16}</option>
            </select>
          </label>
        </div>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={words}
            onChange={(e) => {
              reset()
              setWords(e.target.checked)
            }}
          />
          {m.words}
        </label>
        {typeof result === "string" && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[result]}
          </p>
        )}
      </div>
      <section className={panel}>
        <div className={header}>
          <label className="font-medium" htmlFor={id + "part"}>
            {m.result}
          </label>
          <ToolCopyButton
            variant="default"
            key={index + "-" + (part?.text ?? "")}
            value={part?.text ?? ""}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <Textarea
          key={index}
          id={id + "part"}
          className={area}
          dir="auto"
          readOnly
          spellCheck={false}
          placeholder={m.preview}
          value={part?.text ?? ""}
        />
        <div className={header}>
          <Button
            className="size-11"
            variant="outline"
            aria-label={m.previous}
            disabled={!index}
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" />
          </Button>
          <span aria-live="polite" className="text-sm font-medium tabular-nums">
            {m.part}{" "}
            <bdi dir="ltr">
              {count(part ? index + 1 : 0)} / {count(parts.length)}
            </bdi>
          </span>
          <Button
            className="size-11"
            variant="outline"
            aria-label={m.next}
            disabled={index + 1 >= parts.length}
            onClick={() => setIndex(index + 1)}
          >
            <ChevronRight className="rtl:rotate-180" />
          </Button>
        </div>
        <div className={header}>
          <span className="text-sm text-muted-foreground">
            {m[unit]} · <bdi dir="ltr">{count(part?.size ?? 0)}</bdi>
          </span>
          <Button
            variant="outline"
            className={button}
            disabled={!part || status === "working"}
            onClick={() => void download()}
          >
            <Download />
            {status === "working" ? m.working : m.download}
          </Button>
        </div>
        {status === "zipError" && (
          <p role="alert" className="text-sm text-destructive">
            {m.zipError}
          </p>
        )}
      </section>
    </div>
  )
}
