import { useEffect, useId, useRef, useState } from "react"

import {
  ToolOpenTextFile,
  useTextFileImport,
} from "@workspace/ui/components/tool/tool-open-text-file"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Eraser,
  FileJson2,
  LoaderCircle,
  Sparkles,
  TriangleAlert,
} from "@workspace/ui/icons"

import type { ConversionResult, Delimiter } from "./core/convert"
import { CsvOutput } from "./csv-output"
import type Messages from "./messages/en.json"

const example = [
  '{"id":101,"event":"signup","email":"maya@example.com"}',
  '{"id":102,"event":"purchase","tags":["beta","mobile"],"amount":29.50}',
  '{"id":103,"event":"sign-in","device":{"type":"tablet"}}',
].join("\n")

type ConversionState =
  | ConversionResult
  | { kind: "working" }
  | { kind: "failed" }

function JsonlToCsv({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const inputId = useId()
  const delimiterId = useId()
  const escapeId = useId()
  const worker = useRef<Worker | null>(null)
  const fileImport = useTextFileImport()
  const [input, setInput] = useState("")
  const [filename, setFilename] = useState("")
  const [readError, setReadError] = useState(false)
  const [delimiter, setDelimiter] = useState<Delimiter>(",")
  const [escapeFormulas, setEscapeFormulas] = useState(true)
  const [conversion, setConversion] = useState<ConversionState | null>(null)

  useEffect(() => () => worker.current?.terminate(), [])

  function resetConversion() {
    worker.current?.terminate()
    worker.current = null
    setConversion(null)
  }

  function updateInput(text: string, name = "") {
    fileImport.cancel()
    resetConversion()
    setReadError(false)
    setInput(text)
    setFilename(name)
  }

  function convert() {
    if (conversion?.kind === "working") return

    const current = new Worker(
      new URL("./convert.worker.ts", import.meta.url),
      {
        type: "module",
      }
    )
    worker.current = current
    setConversion({ kind: "working" })

    function finish(result: ConversionState) {
      if (worker.current !== current) return
      current.terminate()
      worker.current = null
      setConversion(result)
    }

    current.onmessage = (event: MessageEvent<ConversionResult>) =>
      finish(event.data)
    current.onerror = () => finish({ kind: "failed" })
    current.postMessage({
      source: input,
      options: { delimiter, escapeFormulas },
    })
  }

  const format = new Intl.NumberFormat(lang)
  const result = conversion?.kind === "success" ? conversion : null
  const busy = conversion?.kind === "working"
  const error =
    conversion && "line" in conversion
      ? m[conversion.kind].replace("{line}", format.format(conversion.line))
      : conversion &&
          conversion.kind !== "success" &&
          conversion.kind !== "working"
        ? m[conversion.kind]
        : ""

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileJson2 className="size-4 shrink-0" aria-hidden="true" />
            <h2>
              <label htmlFor={inputId}>{m.input}</label>
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap gap-2">
            <ToolOpenTextFile
              accept=".jsonl,.ndjson,.json,.txt"
              label={m.openFile}
              size="sm"
              onFile={(file) => {
                setReadError(false)
                void fileImport.read(
                  file,
                  (text) => updateInput(text, file.name),
                  () => setReadError(true)
                )
              }}
            />
            {input || filename ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => updateInput("")}
              >
                <Eraser data-icon="inline-start" aria-hidden="true" />
                {m.clear}
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => updateInput(example)}
              >
                <Sparkles data-icon="inline-start" aria-hidden="true" />
                {m.example}
              </Button>
            )}
          </div>
          {filename && (
            <bdi className="text-sm wrap-anywhere text-muted-foreground">
              {filename}
            </bdi>
          )}
          <Textarea
            id={inputId}
            value={input}
            onChange={(event) =>
              updateInput(event.currentTarget.value, filename)
            }
            placeholder={m.inputHint}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            dir="ltr"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            wrap="off"
            className="h-40 resize-y font-mono leading-6 placeholder:text-start lg:h-56 rtl:placeholder:text-right"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Label htmlFor={delimiterId}>{m.delimiter}</Label>
              <select
                id={delimiterId}
                value={delimiter}
                onChange={(event) => {
                  setDelimiter(event.currentTarget.value as Delimiter)
                  resetConversion()
                }}
                className="rounded-md border border-input bg-background px-2 py-1.5 text-sm focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value=",">{m.comma}</option>
                <option value=";">{m.semicolon}</option>
                <option value={"\t"}>{m.tab}</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                id={escapeId}
                checked={escapeFormulas}
                onCheckedChange={(checked) => {
                  setEscapeFormulas(checked === true)
                  resetConversion()
                }}
              />
              <Label htmlFor={escapeId}>{m.escapeFormulas}</Label>
            </div>
          </div>
          {readError && (
            <p role="alert" className="text-sm text-destructive">
              {m.readError}
            </p>
          )}
          {error && (
            <p
              id={`${inputId}-error`}
              role="alert"
              className="flex items-start gap-2 text-sm text-destructive"
            >
              <TriangleAlert
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              {error}
            </p>
          )}
          <Button
            type="button"
            className="justify-self-start"
            disabled={!input}
            aria-disabled={busy}
            onClick={convert}
          >
            {busy && (
              <LoaderCircle
                data-icon="inline-start"
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}
            {m.convert}
          </Button>
        </CardContent>
      </Card>
      <CsvOutput
        messages={m}
        format={format}
        result={result}
        busy={busy}
        filename={filename}
      />
    </div>
  )
}

export default JsonlToCsv
