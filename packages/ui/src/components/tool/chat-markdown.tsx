import { useEffect, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import {
  FileDropPicker,
  type FileDropPickerLabels,
} from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, MessagesSquare } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"

type ChatInput = { files: File[]; labels: Pick<Messages, "untitled" | "user"> }
type Batch = { notes: { title: string; file: File }[]; skipped: number }
type Failure = "invalid" | "missing" | "empty" | "large"
type Messages = FileDropPickerLabels &
  Record<Failure, string> & {
    clear: string
    reading: string
    packing: string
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
function excerpt(text: string, limit: number) {
  return text.slice(0, limit).replace(/\p{Cs}$/u, "")
}

function Preview({ file, m }: { file: File; m: Messages }) {
  const [preview, setPreview] = useState<string | null>("")
  const text = preview ?? ""
  useEffect(() => {
    let active = true
    file.text().then(
      (t) => {
        if (active) setPreview(t)
      },
      () => {
        if (active) setPreview(null)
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
      {preview === null ? (
        <p role="alert" className="text-destructive">
          {m.invalid}
        </p>
      ) : (
        <Textarea
          aria-label={m.preview}
          dir="auto"
          readOnly
          spellCheck={false}
          value={excerpt(text, limit)}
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
  const [loaded, setLoaded] = useState<Batch & { name: string }>()
  const [error, setError] = useState<Failure | "failed" | "dropHint">()
  const [busy, setBusy] = useState<"reading" | "packing">()
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const picker = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<ChatInput, Batch | Failure>(
    createWorker
  )
  const packing = useRef<AbortController | null>(null)
  useEffect(() => () => packing.current?.abort(), [])
  function open(files: File[]) {
    packing.current?.abort()
    const filename = files.map((f) => f.name).join(", ")
    setError(undefined)
    setName(filename)
    if (!multiple && files.length > 1) {
      cancel()
      setBusy(undefined)
      setError("dropHint")
      return
    }
    setBusy(files.length ? "reading" : undefined)
    if (!files.length) {
      setLoaded(undefined)
      setQuery("")
      setIndex(0)
      cancel()
      picker.current?.focus()
      return
    }
    function finish(data: Batch | Failure) {
      setBusy(undefined)
      if (typeof data === "string") setError(data)
      else {
        setQuery("")
        setIndex(0)
        setLoaded({ ...data, name: filename })
      }
    }
    run({ files, labels: { untitled: m.untitled, user: m.user } }, finish, () =>
      finish("invalid")
    )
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
  const batch = busy === "reading" ? undefined : loaded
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
        name={batch?.name ?? name}
        accept=".zip,.json"
        formats="ZIP · JSON"
        icon={MessagesSquare}
        labels={m}
        multiple={multiple}
        onFiles={open}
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
                onClick={() => open([])}
              >
                {m.clear}
              </Button>
            </div>
          </div>
          {error && (
            <p role="alert" className="text-destructive">
              {batch && error !== "failed" && (
                <>
                  <bdi>{name}</bdi> ·{" "}
                </>
              )}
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
                          {file.name.split("-", 1)[0]} · {excerpt(title, 180)}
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
