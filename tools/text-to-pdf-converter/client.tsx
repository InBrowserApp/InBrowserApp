import { useEffect, useId, useRef, useState } from "react"
import { createPortal, flushSync } from "react-dom"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Printer } from "@workspace/ui/icons"
import { decode } from "./core/decode"
import type english from "./messages/en.json"
import "./print.css"
export type Messages = typeof english
// Laying out a million log characters in a mobile-width editor already takes about a second.
const limit = 1_000_000
function tooLong(text: string) {
  if (text.length <= limit) return false
  let count = 0
  for (const _ of text) if (++count > limit) return true
  return false
}
const fonts = { sans: "sans-serif", serif: "serif", mono: "monospace" }
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const select =
  "h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base font-normal"

export default function TextToPdf({ messages: m }: { messages: Messages }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [text, setText] = useState("")
  const [paper, setPaper] = useState("A4")
  const [font, setFont] = useState<keyof typeof fonts>("sans")
  const [size, setSize] = useState("12")
  const [status, setStatus] = useState<
    "reading" | "failed" | "empty" | "limit" | null
  >(null)
  const editor = useRef<HTMLTextAreaElement>(null)
  const id = useId()
  const files = useTextFileImport(decode)
  const style = { fontFamily: fonts[font], fontSize: size + "pt" }
  function edit(value: string) {
    files.cancel()
    if (tooLong(value)) {
      setStatus("limit")
      return
    }
    setStatus(null)
    setText(value)
  }
  function replace(value: string) {
    flushSync(() => edit(value))
    const area = editor.current!
    area.focus()
    area.setSelectionRange(0, 0)
    area.scrollTop = 0
  }
  function open(file: File) {
    // Allow up to four bytes per character (including UTF-16 CRLF) plus the BOM.
    if (file.size > 4 * limit + 3) {
      files.cancel()
      setStatus("limit")
      return
    }
    setStatus("reading")
    void files.read(
      file,
      (value) => {
        if (!value.trim()) {
          setStatus("empty")
          return
        }
        replace(value)
      },
      () => setStatus("failed")
    )
  }
  const printable = ready && !!text.trim() && status !== "reading"
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,1fr)_21rem]"
    >
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-semibold">
            {m.text}
          </label>
          <div className="flex min-w-0 flex-wrap gap-2 [&>button]:h-auto [&>button]:min-h-11 [&>button]:max-w-full [&>button]:whitespace-normal">
            <ToolOpenTextFile
              accept=".txt,.log,text/plain"
              label={m.open}
              onFile={open}
            />
            <Button
              variant="outline"
              onClick={() => {
                replace(text ? "" : m.sample)
              }}
            >
              {text ? <Eraser /> : <BookOpen />}
              {text ? m.clear : m.example}
            </Button>
          </div>
        </div>
        {status && (
          <p
            role={status === "reading" ? "status" : "alert"}
            className={
              status === "reading" ? "text-sm" : "text-sm text-destructive"
            }
          >
            {m[status]}
          </p>
        )}
        <Textarea
          ref={editor}
          id={id}
          dir="auto"
          className="txt-pdf-content field-sizing-fixed h-64 min-h-44 resize-y p-3 lg:h-96"
          placeholder={m.placeholder}
          spellCheck={false}
          autoComplete="off"
          value={text}
          onPaste={(e) => {
            const area = e.currentTarget
            const pasted = e.clipboardData
              .getData("text/plain")
              .replace(/\r\n?/g, "\n")
            if (
              tooLong(
                text.slice(0, area.selectionStart) +
                  pasted +
                  text.slice(area.selectionEnd)
              )
            ) {
              e.preventDefault()
              files.cancel()
              setStatus("limit")
            }
          }}
          onChange={(e) => edit(e.target.value)}
          style={style}
        />
      </div>
      <section
        className={
          panel +
          " [&_label]:grid [&_label]:min-w-0 [&_label]:gap-1.5 [&_label]:text-sm [&_label]:font-medium"
        }
      >
        <h2 className="font-semibold">{m.layout}</h2>
        <label>
          {m.paper}
          <select
            className={select}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option value="A4">A4</option>
            <option value="letter">{m.letter}</option>
          </select>
        </label>
        <label>
          {m.font}
          <select
            className={select}
            value={font}
            onChange={(e) => setFont(e.target.value as keyof typeof fonts)}
          >
            {(["sans", "serif", "mono"] as const).map((f) => (
              <option key={f} value={f}>
                {m[f]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {m.size}
          <select
            className={select}
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            {[8, 9, 10, 11, 12, 14, 16, 18, 20, 24].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <Button
          className={button}
          disabled={!printable}
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
      {ready &&
        createPortal(
          <div
            className="txt-pdf-print txt-pdf-content"
            dir="auto"
            data-size={paper}
            style={style}
          >
            {printable ? text : ""}
          </div>,
          document.body
        )}
    </fieldset>
  )
}
