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
  | "working"
  | "ready"
  | "imagesOmitted"
  | "fileError"
  | "empty"
  | "failed"

async function readMarkdown(file: File) {
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
}

export default function Client({ messages: m }: { messages: Messages }) {
  const [source, setSource] = useState("")
  const [filename, setFilename] = useState("document.docx")
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const revision = useRef(0)
  const editor = useRef<HTMLTextAreaElement>(null)
  const fileImport = useTextFileImport(readMarkdown)

  useEffect(
    () => () => {
      revision.current += 1
    },
    []
  )

  function resetResult() {
    revision.current += 1
    setFeedback(null)
  }

  function edit(text: string) {
    fileImport.cancel()
    resetResult()
    setSource(text)
  }

  function openFile(file: File) {
    resetResult()
    void fileImport.read(
      file,
      (text) => {
        setSource(text)
        setFilename(`${file.name.replace(/\.[^.]*$/, "") || "document"}.docx`)
      },
      () => setFeedback("fileError")
    )
  }

  async function download() {
    if (!source.trim() || feedback === "working") return
    fileImport.cancel()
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

  const working = feedback === "working"
  const error =
    feedback === "failed" || feedback === "empty" || feedback === "fileError"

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
          dir="auto"
          value={source}
          placeholder={m.placeholder}
          spellCheck={false}
          onChange={(event) => edit(event.currentTarget.value)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            className="min-h-11"
            disabled={!source.trim()}
            aria-disabled={working || undefined}
            onClick={() => void download()}
          >
            {working ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Download data-icon="inline-start" aria-hidden="true" />
            )}
            {m.download}
          </Button>
          {!source.trim() ? (
            <Button
              type="button"
              variant="ghost"
              className="min-h-11"
              onClick={() => {
                edit(m.exampleSource)
                setFilename("document.docx")
                editor.current?.focus()
              }}
            >
              {m.example}
            </Button>
          ) : null}
        </div>
        {error ? (
          <Alert variant="destructive">
            <AlertTitle>{m[feedback]}</AlertTitle>
          </Alert>
        ) : (
          <div
            role="status"
            className="text-sm text-muted-foreground empty:hidden"
          >
            {feedback && m[feedback]}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
