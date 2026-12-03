import { useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileCheck, Upload } from "@workspace/ui/icons"

import type { Messages } from "./messages"
import { Results } from "./results"
import { sample, validateFeed } from "./validate"
import type { Report } from "./validate"

export default function GoogleFeedValidator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const sourceId = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState({ source: "", name: "" })
  const [report, setReport] = useState<{
    source: string
    result: Report
  } | null>(null)
  const [reading, setReading] = useState(false)
  const [error, setError] = useState("")
  const current = report?.source === input.source ? report.result : null

  function check(next = input) {
    setReport({ source: next.source, result: validateFeed(next.source) })
    setInput(next)
    setError("")
  }

  async function openFile(file: File) {
    setReading(true)
    setError("")
    try {
      const bytes = new Uint8Array(await file.arrayBuffer())
      let encoding = "utf-8"
      if (bytes[0] === 0xff && bytes[1] === 0xfe) encoding = "utf-16le"
      if (bytes[0] === 0xfe && bytes[1] === 0xff) encoding = "utf-16be"
      const source = new TextDecoder(encoding, { fatal: true }).decode(bytes)
      check({ source, name: file.name })
    } catch {
      setError(messages.fileError)
    } finally {
      setReading(false)
    }
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-6">
      <form
        className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 rounded-xl border bg-card p-4 sm:p-5"
        onSubmit={(event) => {
          event.preventDefault()
          check()
        }}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <input
            hidden
            ref={fileInput}
            type="file"
            accept=".xml,.rss,.atom,.txt,.tsv,.csv,text/xml,application/xml,text/plain,text/tab-separated-values,text/csv"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void openFile(file)
            }}
          />
          <Button
            type="button"
            variant="outline"
            disabled={reading}
            onClick={() => fileInput.current?.click()}
          >
            <Upload data-icon="inline-start" />
            {reading ? messages.reading : messages.openFile}
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={reading}
            onClick={() => check({ source: sample, name: "" })}
          >
            {messages.loadSample}
          </Button>
        </div>

        <div className="grid min-w-0 gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
            <label htmlFor={sourceId} className="text-sm font-medium">
              {messages.source}
            </label>
            {input.name && (
              <bdi className="min-w-0 text-xs [overflow-wrap:anywhere] text-muted-foreground">
                {input.name}
              </bdi>
            )}
          </div>
          <Textarea
            id={sourceId}
            dir="ltr"
            wrap="off"
            spellCheck={false}
            value={input.source}
            className="[field-sizing:fixed] h-36 min-h-28 resize-y font-mono sm:h-64"
            placeholder={messages.placeholder}
            disabled={reading}
            onChange={(event) => {
              setInput({ ...input, source: event.currentTarget.value })
              setError("")
            }}
          />
        </div>
        <Button
          type="submit"
          disabled={reading || !input.source.trim()}
          className="justify-self-start"
        >
          <FileCheck data-icon="inline-start" />
          {messages.check}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
      <Results
        report={current}
        stale={report !== null && current === null}
        lang={lang}
        messages={messages}
      />
    </div>
  )
}
