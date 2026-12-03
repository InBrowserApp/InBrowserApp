import { useCallback, useEffect, useRef, useState } from "react"

import { OcrImageSource } from "@workspace/ui/components/tool/ocr-image-source"
import { OcrLanguagePicker } from "@workspace/ui/components/tool/ocr-language-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { LoaderCircle, ScanText } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { defaultLanguage } from "@workspace/ocr-models/languages"

import { EditableTable } from "./editable-table"
import sampleUrl from "./sample-quote.png?url"
import type { Messages } from "./types"

type Status =
  | { kind: "recognizing"; progress: number }
  | {
      kind:
        | "loading"
        | "ready"
        | "emptyResult"
        | "recognitionFailed"
        | "exampleFailed"
    }

async function loadSample(signal: AbortSignal) {
  const response = await fetch(sampleUrl, { signal })
  if (!response.ok) throw new Error("Sample image could not be loaded")
  return new File([await response.blob()], "sample-quote.png", {
    type: "image/png",
  })
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [image, setImage] = useState<File | null>(null)
  const [language, setLanguage] = useState(() => defaultLanguage(lang))
  const [rows, setRows] = useState<string[][]>([])
  const [status, setStatus] = useState<Status>()
  const job = useRef<AbortController | null>(null)
  const busy = status?.kind === "loading" || status?.kind === "recognizing"

  useEffect(() => () => job.current?.abort(), [])

  const changeImage = useCallback((file: File) => {
    job.current?.abort()
    setImage(file)
    setRows([])
    setStatus(undefined)
  }, [])

  async function recognize(source: File | "sample") {
    job.current?.abort()
    const run = new AbortController()
    const { signal } = run
    job.current = run
    setStatus({ kind: "loading" })
    const inputLanguage = source === "sample" ? "eng" : language
    let failure: "exampleFailed" | "recognitionFailed" = "exampleFailed"
    try {
      const file = source === "sample" ? await loadSample(signal) : source
      if (source === "sample") {
        signal.throwIfAborted()
        setImage(file)
        setLanguage(inputLanguage)
      }
      failure = "recognitionFailed"
      const { recognizeTable } = await import("./recognize")
      signal.throwIfAborted()
      const result = await recognizeTable(
        file,
        inputLanguage,
        signal,
        (progress) => {
          if (!signal.aborted) setStatus({ kind: "recognizing", progress })
        }
      )
      if (signal.aborted) return
      if (result.length) setRows(result)
      setStatus({ kind: result.length ? "ready" : "emptyResult" })
    } catch {
      if (!signal.aborted) setStatus({ kind: failure })
    } finally {
      if (job.current === run) job.current = null
    }
  }

  return (
    <div
      className={cn(
        "grid items-start gap-4",
        rows.length > 0 && "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      )}
    >
      <OcrImageSource
        image={image}
        messages={m}
        onImage={changeImage}
        previewCloseLabel={m.close}
        example={{
          label: m.example,
          disabled: busy,
          onClick: () => void recognize("sample"),
        }}
      >
        {image && (
          <div className="flex flex-wrap items-end gap-3">
            <OcrLanguagePicker
              lang={lang}
              language={language}
              disabled={busy}
              messages={m}
              onChange={setLanguage}
            />
            <Button
              type="button"
              variant={rows.length ? "outline" : "default"}
              className="max-sm:min-h-10"
              disabled={busy}
              onClick={() => void recognize(image)}
            >
              {busy ? (
                <LoaderCircle className="animate-spin" aria-hidden="true" />
              ) : (
                <ScanText data-icon="inline-start" aria-hidden="true" />
              )}
              {m.recognize}
            </Button>
          </div>
        )}
        <div
          role="status"
          className={cn(
            "text-sm text-muted-foreground",
            (!status || status.kind === "ready") && "sr-only"
          )}
        >
          {status && m[status.kind]}
        </div>
        {status?.kind === "recognizing" && (
          <progress
            className="h-1.5 w-full accent-primary"
            max={1}
            value={status.progress}
            aria-label={m.recognizing}
          />
        )}
      </OcrImageSource>
      {image && rows.length > 0 && (
        <EditableTable
          imageName={image.name}
          rows={rows}
          messages={m}
          onRows={setRows}
          busy={busy}
        />
      )}
    </div>
  )
}
