import {
  useCallback,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
type Request = { source: string; includeUrls: boolean }
type Messages = {
  input: string
  placeholder: string
  example: string
  sample: string
  clear: string
  openFile: string
  readError: string
  includeUrls: string
  output: string
  empty: string
  none: string
  working: string
  error: string
  copy: string
  copied: string
  copyFailed: string
  download: string
}
type Result = { text: string } | "working" | "error" | "none"

const panel =
  "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 md:row-span-3 md:grid-rows-subgrid"
const editor =
  "max-h-72 min-h-44 resize-y overflow-auto leading-6 [unicode-bidi:plaintext] md:h-64 md:max-h-none md:field-sizing-fixed"
const action =
  "h-auto min-h-10 max-w-full whitespace-normal max-[360px]:gap-1 max-[360px]:px-1"

export function MarkupToText({
  messages: m,
  accept,
  createWorker,
}: Readonly<{
  messages: Messages
  accept: string
  createWorker: () => Worker
}>) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [source, setSource] = useState("")
  const [includeUrls, setIncludeUrls] = useState(false)
  const [readError, setReadError] = useState(false)
  const [result, setResult] = useState<Result>()
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const { run, cancel } = useWorkerTask<Request, string>(createWorker)

  const readSource = useCallback((node: HTMLTextAreaElement | null) => {
    area.current = node
    // Include text pasted before hydration.
    if (node) setSource(node.value)
  }, [])
  const convert = useEffectEvent(() => {
    run(
      { source, includeUrls },
      (text) => setResult(text ? { text } : "none"),
      () => setResult("error")
    )
  })
  useEffect(() => {
    if (!source.trim()) return
    const timer = window.setTimeout(() => convert(), 120)
    // Only announce progress when a conversion outlasts an ordinary edit.
    const notice = window.setTimeout(() => {
      setResult((current) => current ?? "working")
    }, 500)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(notice)
      cancel()
    }
  }, [source, includeUrls, cancel])

  function edit(text: string) {
    importer.cancel()
    setReadError(false)
    if (text !== source) {
      setResult(undefined)
      setSource(text)
    }
  }

  const output = typeof result === "object" ? result.text : ""
  const Action = source ? Eraser : BookOpen

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-y-3">
      <div className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.input}
          </Label>
          <Button
            type="button"
            variant={source ? "ghost" : "outline"}
            size="sm"
            className={action}
            onClick={() => {
              edit(source ? "" : m.sample)
              area.current?.focus()
            }}
          >
            <Action data-icon="inline-start" />
            {source ? m.clear : m.example}
          </Button>
        </div>
        <Textarea
          ref={readSource}
          id={id}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className={editor}
          placeholder={m.placeholder}
          value={source}
          onChange={(event) => edit(event.currentTarget.value)}
        />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <ToolOpenTextFile
            accept={accept}
            label={m.openFile}
            onFile={(file) => {
              setReadError(false)
              void importer.read(
                file,
                (text) => {
                  area.current?.scrollTo(0, 0)
                  edit(text)
                },
                () => setReadError(true)
              )
            }}
          />
          <Label className="min-h-9 cursor-pointer leading-snug">
            <Checkbox
              checked={includeUrls}
              onCheckedChange={(checked) => {
                setResult(undefined)
                setIncludeUrls(checked === true)
              }}
            />
            {m.includeUrls}
          </Label>
          {readError && (
            <p role="alert" className="text-sm text-destructive">
              {m.readError}
            </p>
          )}
        </div>
      </div>
      <div className={panel}>
        <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id + "-output"} className="text-base leading-snug">
            {m.output}
          </Label>
          <span
            role="status"
            className={
              result === "error"
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {typeof result === "string" && m[result]}
          </span>
        </div>
        <Textarea
          id={id + "-output"}
          readOnly
          spellCheck={false}
          className={editor}
          placeholder={source ? undefined : m.empty}
          value={output}
        />
        <div className="flex flex-wrap items-center gap-2">
          <ToolCopyButton
            key={output}
            value={output}
            variant="default"
            size="default"
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className={action + " grow"}
          />
          <Button
            type="button"
            variant="outline"
            className={action + " grow"}
            disabled={!output}
            onClick={() =>
              downloadBlob(
                new Blob([output], { type: "text/plain;charset=utf-8" }),
                "plain-text.txt"
              )
            }
          >
            <Download data-icon="inline-start" />
            {m.download}
          </Button>
        </div>
      </div>
    </div>
  )
}
