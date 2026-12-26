import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  createBook,
  inspect,
  invalidText,
  maxBytes,
  validLanguage,
} from "./book"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank = { title: "", author: "", language: "" }
export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [text, setText] = useState("")
  const [details, setDetails] = useState(blank)
  const [detect, setDetect] = useState(true)
  const [join, setJoin] = useState(false)
  const [busy, setBusy] = useState<"loading" | "reading" | "building" | null>(
    "loading"
  )
  const [error, setError] = useState("")
  const job = useRef<AbortController | null>(null)
  useEffect(() => {
    setBusy(null)
    return () => job.current?.abort()
  }, [])
  const id = useId()
  const title = details.title.trim() || m.untitled
  const preview = useMemo(() => inspect(text, detect), [text, detect])
  const sections = typeof preview === "string" ? [] : preview
  const problem = error || (typeof preview === "string" && m[preview])
  const languageOk = validLanguage(details.language)
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  function replace(source: string, name: string) {
    setText(source)
    setDetails({ ...blank, title: name })
    setError("")
    setDetect(true)
    setJoin(false)
  }

  function open(file: File) {
    if (file.size > maxBytes) {
      setError(m.limit)
      return
    }
    setBusy("reading")
    void importer.read(
      file,
      (source) => {
        // An excessive chapter count can still be fixed by switching detection off.
        const result = inspect(source, false)
        if (typeof result === "string") setError(m[result])
        else if (!result.length) setError(m.readError)
        else replace(source, file.name.replace(/\.txt$/i, ""))
        setBusy(null)
      },
      () => {
        setError(m.readError)
        setBusy(null)
      }
    )
  }

  async function download() {
    const controller = new AbortController()
    job.current = controller
    setBusy("building")
    setError("")
    try {
      const book = await createBook(
        sections,
        {
          title,
          author: details.author.trim(),
          language: details.language.trim(),
        },
        join,
        m.contents,
        controller.signal
      )
      const filename = Array.from(title.replace(/[<>:"/\\|?*]+/g, "-"))
        .slice(0, 100)
        .join("")
        .replace(/[. ]+$/, "")
      downloadBlob(book, (filename || m.untitled) + ".epub")
    } catch {
      if (!controller.signal.aborted) setError(m.failed)
    } finally {
      setBusy(null)
    }
  }
  const empty = !text.trim()
  return (
    <fieldset
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[1.2fr_1fr]"
      disabled={!!busy}
    >
      <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={id} className="font-medium">
            {m.source}
          </label>
          <ToolOpenTextFile
            accept=".txt,text/plain"
            label={m.open}
            onFile={open}
            size="sm"
          />
        </div>
        <Textarea
          spellCheck={false}
          wrap={
            sections.some((section) =>
              section.lines.some((line) => line.length > 65536)
            )
              ? "off"
              : "soft"
          }
          id={id}
          value={text}
          placeholder={m.paste}
          className="field-sizing-fixed h-52 resize-y text-base [unicode-bidi:plaintext] lg:h-96"
          onChange={(e) => {
            setText(e.target.value)
            setError("")
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              empty ? replace(m.sample, m.sampleTitle) : replace("", "")
            }
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
          {busy === "reading" && <Spinner />}
        </div>
        {problem && (
          <p role="alert" className="text-sm text-destructive">
            {problem}
          </p>
        )}
      </div>
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 grid-cols-2 gap-3">
          {(["title", "author", "language"] as const).map((key) => (
            <label
              key={key}
              className="grid min-w-0 content-end gap-2 text-sm font-medium first:col-span-2"
            >
              {m[key]}
              <Input
                dir={key === "language" ? "ltr" : "auto"}
                className="h-11 font-normal"
                value={details[key]}
                maxLength={key === "language" ? 64 : 256}
                placeholder={
                  key === "title"
                    ? m.untitled
                    : key === "language"
                      ? "und"
                      : undefined
                }
                aria-invalid={key === "language" && !languageOk}
                aria-describedby={
                  key === "language" && !languageOk ? id + "lang" : undefined
                }
                onChange={(e) =>
                  !invalidText.test(e.target.value) &&
                  setDetails({ ...details, [key]: e.target.value })
                }
              />
            </label>
          ))}
        </div>
        {!languageOk && (
          <p id={id + "lang"} role="alert" className="text-sm text-destructive">
            {m.badLanguage}
          </p>
        )}
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={detect} onCheckedChange={(v) => setDetect(!!v)} />
          {m.detect}
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={join} onCheckedChange={(v) => setJoin(!!v)} />
          {m.join}
        </label>
        <div className="grid min-w-0 gap-2 border-t pt-4">
          <h2 className="flex items-center justify-between gap-2 font-medium">
            {m.contents}
            <span
              className="text-sm text-muted-foreground tabular-nums"
              aria-live="polite"
            >
              {sections.length > 0 && sections.length.toLocaleString(lang)}
            </span>
          </h2>
          {sections.length ? (
            <ol className="max-h-36 list-decimal overflow-auto ps-6 text-sm">
              {sections.map((s, i) => (
                <li key={i} className="py-1">
                  <bdi>{s.heading || title}</bdi>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          disabled={!sections.length || !languageOk}
          onClick={download}
        >
          {busy === "building" ? <Spinner /> : <Download />}
          {busy === "building" ? m.working : m.download}
        </Button>
      </div>
    </fieldset>
  )
}
