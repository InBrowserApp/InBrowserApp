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
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Database,
  Eraser,
  LoaderCircle,
  Sparkles,
  Table2,
  TriangleAlert,
} from "@workspace/ui/icons"
import type { ConversionResult, Options } from "./core/convert"
import { CsvOptions } from "./csv-options"
import type Messages from "./messages/en.json"
import { SqlOutput } from "./sql-output"

const example = String.raw`sku,name,note
0012,Amina,C:\imports\new
0041,O'Connor,"Gift, include card"
0703,Lin,`

const defaults: Options = {
  table: "inventory",
  schema: "",
  dialect: "sqlite",
  delimiter: "auto",
  header: true,
  emptyAsNull: false,
}

type Conversion = ConversionResult | { kind: "working" | "failed" }

function formatError(
  conversion: Conversion | null,
  messages: typeof Messages,
  format: Intl.NumberFormat
) {
  if (
    !conversion ||
    conversion.kind === "success" ||
    conversion.kind === "working"
  )
    return ""
  const { kind, ...params } = conversion
  return Object.entries(params).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, format.format(value)),
    messages[kind]
  )
}

export default function CsvToSqlInsert({
  messages: m,
  lang,
}: {
  messages: typeof Messages
  lang: string
}) {
  const inputId = useId()
  const worker = useRef<Worker | null>(null)
  const fileImport = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const [{ source, filename }, setInput] = useState({
    source: "",
    filename: "",
  })
  const [readError, setReadError] = useState(false)
  const [options, setOptions] = useState(defaults)
  const [conversion, setConversion] = useState<Conversion | null>(null)

  useEffect(() => () => worker.current?.terminate(), [])

  function resetResult() {
    worker.current?.terminate()
    worker.current = null
    setConversion(null)
  }

  function updateInput(text: string, name = "") {
    fileImport.cancel()
    resetResult()
    setReadError(false)
    setInput({ source: text, filename: name })
  }

  function changeOptions(patch: Partial<Options>) {
    resetResult()
    setOptions((previous) => ({ ...previous, ...patch }))
  }

  function convert() {
    if (worker.current) return
    setReadError(false)
    const current = new Worker(
      new URL("./convert.worker.ts", import.meta.url),
      {
        type: "module",
      }
    )
    worker.current = current
    setConversion({ kind: "working" })
    function finish(next: Conversion) {
      if (worker.current !== current) return
      current.terminate()
      worker.current = null
      setConversion(next)
    }
    current.onmessage = ({ data }: MessageEvent<ConversionResult>) =>
      finish(data)
    current.onerror = () => finish({ kind: "failed" })
    current.postMessage({ source, options, filename })
  }

  const format = new Intl.NumberFormat(lang)
  const error = readError ? m.readError : formatError(conversion, m, format)
  const busy = conversion?.kind === "working"
  const hasInput = !!(source || filename)
  const SourceAction = hasInput ? Eraser : Sparkles

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Table2 className="size-4 shrink-0" aria-hidden="true" />
            <h2 id={inputId}>{m.input}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid min-w-0 gap-3">
          <div className="flex flex-wrap gap-2">
            <ToolOpenTextFile
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values"
              label={m.open}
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
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                updateInput(hasInput ? "" : example)
                if (!hasInput) setOptions(defaults)
              }}
            >
              <SourceAction data-icon="inline-start" aria-hidden="true" />
              {hasInput ? m.clear : m.example}
            </Button>
          </div>
          {filename && (
            <bdi className="text-sm wrap-anywhere text-muted-foreground">
              {filename}
            </bdi>
          )}
          <Textarea
            aria-labelledby={inputId}
            placeholder={m.inputHint}
            dir="ltr"
            value={source}
            onChange={(event) =>
              updateInput(event.currentTarget.value, filename)
            }
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            wrap="off"
            className="h-36 resize-y font-mono leading-6 lg:h-48 rtl:placeholder:text-right"
          />
          <CsvOptions options={options} change={changeOptions} messages={m} />
          {error && (
            <p role="alert" className="flex gap-2 text-sm text-destructive">
              <TriangleAlert
                className="mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              {error}
            </p>
          )}
          <Button
            type="button"
            className="justify-self-start aria-disabled:opacity-60"
            disabled={!source}
            aria-disabled={busy}
            onClick={convert}
          >
            {busy ? (
              <LoaderCircle
                data-icon="inline-start"
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Database data-icon="inline-start" aria-hidden="true" />
            )}
            {m.convert}
          </Button>
        </CardContent>
      </Card>
      <SqlOutput
        messages={m}
        format={format}
        result={conversion?.kind === "success" ? conversion : null}
        busy={busy}
        filename={filename}
      />
    </div>
  )
}
