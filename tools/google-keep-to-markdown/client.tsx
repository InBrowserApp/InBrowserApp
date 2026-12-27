import { useEffect, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, ListTodo } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Batch, Failure, Input as KeepInput } from "./core/open"
import type Messages from "./messages/en.json"

const action = "h-auto min-h-10 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
function Preview({ file, m }: { file: File; m: typeof Messages }) {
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
export default function Client({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const [name, setName] = useState("")
  const [batch, setBatch] = useState<Batch>()
  const [error, setError] = useState<Failure | "failed">()
  const [busy, setBusy] = useState<"reading" | "packing">()
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const { run, cancel } = useWorkerTask<KeepInput, Batch | Failure>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const packing = useRef<AbortController | null>(null)
  const picker = useRef<HTMLButtonElement>(null)
  useEffect(() => () => packing.current?.abort(), [])
  function open(files: File[]) {
    packing.current?.abort()
    setBatch(undefined)
    setQuery("")
    setIndex(0)
    setError(undefined)
    setName(
      files.length > 1
        ? files[0]!.name + " (+" + fmt(files.length - 1) + ")"
        : (files[0]?.name ?? "")
    )
    setBusy(files.length ? "reading" : undefined)
    if (!files.length) {
      cancel()
      picker.current?.focus()
      return
    }
    function finish(data: Batch | Failure) {
      setBusy(undefined)
      if (typeof data === "string") setError(data)
      else setBatch(data)
    }
    run({ files, untitled: m.untitled }, finish, () => finish("invalid"))
  }
  function example() {
    const note = {
      title: m.sampleTitle,
      isTrashed: false,
      isPinned: true,
      listContent: [
        { text: m.done, isChecked: true },
        { text: m.todo, isChecked: false },
      ],
    }
    open([new File([JSON.stringify(note)], "example.json")])
  }
  async function saveAll(data: Batch) {
    const controller = new AbortController()
    packing.current = controller
    setBusy("packing")
    setError(undefined)
    try {
      const zip = await createZip(
        [
          ...data.notes.map(({ file }) => ({ file, path: file.name })),
          ...data.media.map((file) => ({ file, path: "media/" + file.name })),
        ],
        0,
        controller.signal,
        () => {}
      )
      if (!controller.signal.aborted) downloadBlob(zip, "keep-notes.zip")
    } catch {
      if (!controller.signal.aborted) setError("failed")
    }
    if (!controller.signal.aborted) setBusy(undefined)
  }
  const search = query.trim().toLocaleLowerCase(lang)
  const notes = batch?.notes ?? []
  const matches = search
    ? notes.filter((n) => n.title.toLocaleLowerCase(lang).includes(search))
    : notes
  const current = matches[index]
  const fmt = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 text-sm [overflow-wrap:anywhere]">
      <FileDropPicker
        compactName
        name={name}
        accept=".zip,.json"
        formats="ZIP · JSON"
        icon={ListTodo}
        labels={m}
        buttonRef={picker}
        example={{ label: m.example, onClick: example }}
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
                    {m.notes} · {fmt(batch.notes.length)}
                  </span>
                  {batch.media.length > 0 && (
                    <span>
                      {m.media} · {fmt(batch.media.length)}
                    </span>
                  )}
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
              {m[error]}
            </p>
          )}
          {batch && (
            <>
              <p className="text-muted-foreground">{m.scope}</p>
              {batch.missing > 0 && (
                <p role="status" className="font-medium">
                  {m.missing} · {fmt(batch.missing)}
                </p>
              )}
              {batch.notes.length > 1 && (
                <div className="grid min-w-0 gap-3 sm:grid-cols-[1fr_2fr]">
                  <Input
                    type="search"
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
