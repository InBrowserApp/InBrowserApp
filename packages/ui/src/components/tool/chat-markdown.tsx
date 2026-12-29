import { useEffect, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, MessagesSquare } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
type Batch = { notes: { title: string; file: File }[]; skipped: number }
type Failure = "invalid" | "missing" | "empty" | "large"
type Messages = {
  chooseFile: string
  changeFile: string
  dropHint: string
  privacy: string
  clear: string
  reading: string
  packing: string
  invalid: string
  missing: string
  empty: string
  large: string
  failed: string
  chats: string
  skipped: string
  search: string
  select: string
  matches: string
  scope: string
  preview: string
  partial: string
  download: string
  all: string
  copy: string
  copied: string
  copyFailed: string
  untitled: string
  user: string
}

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
function Preview({ file, m }: { file: File; m: Messages }) {
  const [text, setText] = useState("")
  const [error, setError] = useState(false)
  useEffect(() => {
    let active = true
    file.text().then(
      (t) => {
        if (active) setText(t)
      },
      () => {
        if (active) setError(true)
      }
    )
    return () => {
      active = false
    }
  }, [file])
  const limit = 32000
  return (
    <>
      <div className={bar}>
        <span className="font-medium">{m.preview}</span>
        <div className="flex flex-wrap gap-2">
          <ToolCopyButton
            className={action}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
          <Button
            className={action}
            onClick={() => downloadBlob(file, file.name)}
          >
            <Download data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      </div>
      {error ? (
        <p role="alert" className="text-destructive">
          {m.invalid}
        </p>
      ) : (
        <Textarea
          aria-label={m.preview}
          dir="auto"
          readOnly
          spellCheck={false}
          value={text.slice(0, limit)}
          className="field-sizing-fixed h-80 min-w-0 font-mono text-sm"
        />
      )}
      {text.length > limit && (
        <p className="text-muted-foreground">{m.partial}</p>
      )}
    </>
  )
}
export function ChatMarkdown({
  createWorker,
  archiveName,
  multiple,
  messages: m,
  lang,
}: {
  messages: Messages
  createWorker: () => Worker
  archiveName: string
  multiple: boolean
  lang: string
}) {
  const [name, setName] = useState("")
  const [batch, setBatch] = useState<Batch>()
  const [error, setError] = useState<Failure | "failed">()
  const [busy, setBusy] = useState<"reading" | "packing">()
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const picker = useRef<HTMLButtonElement>(null)
  const worker = useRef<Worker | null>(null)
  const packing = useRef<AbortController | null>(null)
  function stop() {
    worker.current?.terminate()
    worker.current = null
    packing.current?.abort()
  }
  useEffect(() => stop, [])
  function open(files: File[]) {
    stop()
    setBatch(undefined)
    setQuery("")
    setIndex(0)
    setError(undefined)
    setName(files.map((f) => f.name).join(", "))
    setBusy(files.length ? "reading" : undefined)
    if (!files.length) return
    function finish(data: Batch | Failure) {
      stop()
      setBusy(undefined)
      if (typeof data === "string") setError(data)
      else setBatch(data)
    }
    try {
      const job = createWorker()
      worker.current = job
      job.onmessage = ({ data }: MessageEvent<Batch | Failure>) => {
        if (worker.current === job) finish(data)
      }
      job.onerror = () => {
        if (worker.current === job) finish("invalid")
      }
      job.postMessage({ files, labels: { untitled: m.untitled, user: m.user } })
    } catch {
      finish("invalid")
    }
  }
  async function saveAll(data: Batch) {
    const controller = new AbortController()
    packing.current = controller
    setBusy("packing")
    setError(undefined)
    try {
      const zip = await createZip(
        data.notes.map(({ file }) => ({ file, path: file.name })),
        0,
        controller.signal,
        () => {}
      )
      if (!controller.signal.aborted) downloadBlob(zip, archiveName)
    } catch {
      if (!controller.signal.aborted) setError("failed")
    }
    if (!controller.signal.aborted) setBusy(undefined)
  }
  const searchKey = (value: string) => value.normalize().toLocaleLowerCase(lang)
  const search = searchKey(query.trim())
  const notes = batch?.notes ?? []
  const matches = search
    ? notes.filter((n) => searchKey(n.title).includes(search))
    : notes
  const current = matches[index]
  const fmt = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 text-sm [overflow-wrap:anywhere]">
      <FileDropPicker
        buttonRef={picker}
        compactName
        name={name}
        accept=".zip,.json"
        formats="ZIP · JSON"
        icon={MessagesSquare}
        labels={m}
        {...(multiple
          ? { onFiles: open }
          : { onFile: (file: File) => open([file]) })}
      />
      {name && (
        <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <div className={bar}>
            <div
              role="status"
              className="flex flex-wrap items-center gap-3 font-medium"
            >
              {busy && m[busy]}
              {batch && (
                <>
                  <span>
                    {m.chats} · {fmt(batch.notes.length)}
                  </span>
                  {batch.skipped > 0 && (
                    <span>
                      {m.skipped} · {fmt(batch.skipped)}
                    </span>
                  )}
                </>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {batch && (
                <Button
                  variant="outline"
                  className={action}
                  disabled={!!busy}
                  onClick={() => saveAll(batch)}
                >
                  <Download data-icon="inline-start" />
                  {m.all}
                </Button>
              )}
              <Button
                variant="ghost"
                className={action}
                onClick={() => {
                  open([])
                  picker.current?.focus()
                }}
              >
                {m.clear}
              </Button>
            </div>
          </div>
          {error && (
            <p role="alert" className="text-destructive">
              {m[error]}
            </p>
          )}
          {batch && (
            <>
              <p className="text-muted-foreground">{m.scope}</p>
              {batch.notes.length > 1 && (
                <div className="grid min-w-0 gap-3 sm:grid-cols-[1fr_2fr]">
                  <Input
                    type="search"
                    spellCheck={false}
                    autoComplete="off"
                    aria-label={m.search}
                    placeholder={m.search}
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value)
                      setIndex(0)
                    }}
                    className="h-11 min-w-0 md:text-base"
                  />
                  {current ? (
                    <select
                      aria-label={m.select}
                      className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
                      value={index}
                      onChange={(e) => setIndex(Number(e.target.value))}
                    >
                      {matches.map(({ file, title }, i) => (
                        <option key={file.name} value={i}>
                          {file.name.split("-")[0]} · {title.slice(0, 180)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p role="status" className="self-center">
                      {m.matches}
                    </p>
                  )}
                </div>
              )}
              {current && (
                <Preview key={current.file.name} file={current.file} m={m} />
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
