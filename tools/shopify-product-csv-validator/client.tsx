import { useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileCheck, Upload } from "@workspace/ui/icons"

import type { Messages } from "./messages"
import { Results } from "./results"
import { sample, validateCsv } from "./validate"
import type { Mode, Result } from "./validate"

export default function ShopifyCsvValidator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const sourceId = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const [source, setSource] = useState("")
  const [mode, setMode] = useState<Mode>("add")
  const [filename, setFilename] = useState("")
  const [reading, setReading] = useState(false)
  const [error, setError] = useState("")
  const [check, setCheck] = useState<{
    source: string
    mode: Mode
    report: Result
  } | null>(null)
  const freshReport =
    check?.source === source && check.mode === mode ? check.report : null

  function validate(text: string) {
    setError("")
    setCheck({ source: text, mode, report: validateCsv(text, mode) })
  }

  async function importFile(file: File) {
    setReading(true)
    setError("")
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer()
      )
      setSource(text)
      setFilename(file.name)
      validate(text)
    } catch {
      setError(messages.fileError)
    } finally {
      setReading(false)
    }
  }

  function loadSample() {
    setSource(sample)
    setFilename("")
    validate(sample)
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-6">
      <form
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
        onSubmit={(event) => {
          event.preventDefault()
          validate(source)
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <input
            hidden
            type="file"
            accept=".csv,text/csv,text/plain"
            ref={fileInput}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void importFile(file)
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
            onClick={loadSample}
          >
            {messages.loadSample}
          </Button>
        </div>

        <div className="grid min-w-0 gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
            <label htmlFor={sourceId} className="text-sm font-medium">
              {messages.source}
            </label>
            {filename && (
              <bdi className="min-w-0 text-xs [overflow-wrap:anywhere] text-muted-foreground">
                {filename}
              </bdi>
            )}
          </div>
          <Textarea
            id={sourceId}
            dir="ltr"
            wrap="off"
            spellCheck={false}
            value={source}
            className="[field-sizing:fixed] h-36 min-h-28 resize-y font-mono sm:h-56"
            placeholder={messages.placeholder}
            disabled={reading}
            onChange={(event) => {
              setSource(event.currentTarget.value)
              setError("")
            }}
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {messages.importType}
            <select
              value={mode}
              disabled={reading}
              className="h-9 max-w-full rounded-lg border border-input bg-background px-2 text-base font-normal focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring md:text-sm"
              onChange={(event) => setMode(event.currentTarget.value as Mode)}
            >
              <option value="add">{messages.newProducts}</option>
              <option value="update">{messages.updateProducts}</option>
            </select>
          </label>
          <Button type="submit" disabled={reading || !source.trim()}>
            <FileCheck data-icon="inline-start" />
            {messages.check}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>

      <Results
        key={Number(freshReport !== null)}
        report={freshReport}
        stale={check !== null && freshReport === null}
        lang={lang}
        messages={messages}
      />
    </div>
  )
}
