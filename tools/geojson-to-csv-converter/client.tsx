import { useEffect, useId, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Folder } from "@workspace/ui/icons"
import { Preview } from "./preview"
import example from "./example"
import type { Reply } from "./convert.worker"
import type English from "./messages/en.json"

export type Messages = typeof English

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [text, setText] = useState("")
  const [reply, setReply] = useState<Reply | "pending">()
  const worker = useRef<Worker>(null)
  const inputId = useId()
  const result = reply && typeof reply !== "string" ? reply : undefined
  const pending = reply === "pending"
  const error =
    reply === "invalid" || reply === "noProperties" ? reply : undefined

  function cancel() {
    worker.current?.terminate()
    worker.current = null
  }
  useEffect(() => cancel, [])

  function convert(source: File | string) {
    cancel()
    setReply("pending")
    const task = new Worker(new URL("./convert.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = task
    function finish(data: Reply) {
      if (worker.current !== task) return
      cancel()
      setReply(data)
    }
    task.onmessage = ({ data }: MessageEvent<Reply>) => finish(data)
    task.onerror = (event) => {
      event.preventDefault()
      finish("invalid")
    }
    task.postMessage(source)
  }

  function open(next: File | null) {
    setFile(next)
    if (next) convert(next)
    else {
      cancel()
      setReply(undefined)
    }
  }

  return (
    <DocumentWorkspace
      tool="geojson-to-csv-converter"
      file={file}
      onFile={open}
      accept=".geojson,.json,application/geo+json,application/json"
      active={Boolean(result)}
      fitContent
      lang={lang}
      messages={m}
      renderEmpty={(chooseFile) => (
        <div className="space-y-3 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              data-file-open
              variant="outline"
              onClick={chooseFile}
            >
              <Folder aria-hidden="true" data-icon="inline-start" />
              {m.open}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setText(example)
                convert(example)
              }}
            >
              {m.example}
            </Button>
          </div>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (text.trim()) convert(text)
            }}
          >
            <div className="space-y-2">
              <Label htmlFor={inputId}>{m.input}</Label>
              <Textarea
                id={inputId}
                dir="ltr"
                spellCheck={false}
                autoCapitalize="none"
                value={text}
                placeholder={m.paste}
                className="h-44 min-h-24 resize-y font-mono text-sm"
                onChange={(event) => {
                  cancel()
                  setText(event.target.value)
                  setReply(undefined)
                }}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={!text.trim() || pending}>
                {m.convert}
              </Button>
              <p className="text-sm text-muted-foreground">{m.privacy}</p>
            </div>
          </form>
        </div>
      )}
    >
      {pending && (
        <p role="status" className="flex items-center gap-2 p-4 text-sm">
          <Spinner aria-hidden="true" />
          {m.converting}
        </p>
      )}
      {error && (
        <Alert variant="destructive" role="alert" className="m-3 w-auto">
          <AlertDescription>{m[error]}</AlertDescription>
        </Alert>
      )}
      {result && (
        <Preview
          result={result}
          filename={`${file?.name.replace(/\.[^.]+$/, "") || "attributes"}.csv`}
          messages={m}
          lang={lang}
        />
      )}
    </DocumentWorkspace>
  )
}
