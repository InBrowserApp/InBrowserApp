import { useEffect, useRef, useState } from "react"
import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type EnglishMessages from "./messages/en.json"

type Messages = typeof EnglishMessages
type Feedback =
  | "reading"
  | "working"
  | "ready"
  | "imagesOmitted"
  | "fileError"
  | "empty"
  | "failed"

const defaultFilename = "document.docx"

async function readMarkdown(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function Client({ messages: m }: { messages: Messages }) {
  const [{ source, filename }, setDraft] = useState({
    source: "",
    filename: defaultFilename,
  })
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const revision = useRef(0)
  const editor = useRef<HTMLTextAreaElement>(null)
  const fileImport = useTextFileImport(readMarkdown)
  const hasSource = Boolean(source.trim())
  const busy = feedback === "reading" || feedback === "working"
  const error =
    feedback === "failed" || feedback === "empty" || feedback === "fileError"
  const feedbackText = feedback && feedback !== "reading" ? m[feedback] : null

  useEffect(
    () => () => {
      revision.current += 1
    },
    []
  )

  function resetResult(next: Feedback | null = null) {
    revision.current += 1
    setFeedback(next)
  }

  function edit(source: string, nextFilename = filename) {
    fileImport.cancel()
    resetResult()
    setDraft({ source, filename: nextFilename })
  }

  function openFile(file: File) {
    resetResult("reading")
    void fileImport.read(
      file,
      (source) => {
        const stem = file.name.replace(/\.[^.]*$/, "")
        setDraft({ source, filename: stem ? `${stem}.docx` : defaultFilename })
        setFeedback(null)
      },
      () => setFeedback("fileError")
    )
  }

  async function download() {
    if (!hasSource || busy) return
    const current = ++revision.current
    setFeedback("working")
    try {
      const { convertMarkdown } = await import("./convert")
      const result = await convertMarkdown(source)
      if (current !== revision.current) return
      if (!result) {
        setFeedback("empty")
        return
      }
      downloadBlob(result.file, filename)
      setFeedback(result.imagesOmitted ? "imagesOmitted" : "ready")
    } catch {
      if (current === revision.current) setFeedback("failed")
    }
  }

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Label htmlFor="markdown-word-source">{m.source}</Label>
          <ToolOpenTextFile
            accept=".md,.markdown,.mdown,.txt,text/markdown,text/plain"
            label={m.openFile}
            onFile={openFile}
          />
        </div>
        <Textarea
          id="markdown-word-source"
          ref={editor}
          className="field-sizing-fixed h-64 resize-y font-mono sm:h-72"
          dir={source ? "auto" : undefined}
          value={source}
          placeholder={m.placeholder}
          spellCheck={false}
          onChange={(event) => edit(event.currentTarget.value)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            className="min-h-11 aria-disabled:opacity-50"
            disabled={!hasSource}
            aria-disabled={busy || undefined}
            onClick={() => void download()}
          >
            {busy ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Download data-icon="inline-start" aria-hidden="true" />
            )}
            {m.download}
          </Button>
          {!hasSource ? (
            <Button
              type="button"
              variant="ghost"
              className="min-h-11"
              onClick={() => {
                edit(m.exampleSource, defaultFilename)
                editor.current?.focus()
              }}
            >
              {m.example}
            </Button>
          ) : null}
        </div>
        {error ? (
          <Alert variant="destructive">
            <AlertTitle>{feedbackText}</AlertTitle>
          </Alert>
        ) : null}
        <div
          role="status"
          className="text-sm text-muted-foreground empty:sr-only"
        >
          {!error && feedbackText}
        </div>
      </CardContent>
    </Card>
  )
}
