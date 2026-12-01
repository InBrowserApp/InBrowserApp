import { useEffect, useId, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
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
  Braces,
  Check,
  Download,
  Eraser,
  FileJson2,
  LoaderCircle,
  Sparkles,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type { GenerationResult } from "./core/generate"
import type Messages from "./messages/en.json"

const example = `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "id": { "type": "integer", "minimum": 1, "maximum": 1000 },
    "email": { "type": "string", "format": "email" },
    "role": { "enum": ["admin", "member"] },
    "active": { "type": "boolean", "default": true }
  },
  "required": ["id", "email", "role"],
  "additionalProperties": false
}`

type GenerationState = GenerationResult | { kind: "working" | "failed" }

function ExampleGenerator({ messages: m }: { messages: typeof Messages }) {
  const inputId = useId()
  const job = useRef<Worker | null>(null)
  const importer = useTextFileImport(async (file) =>
    new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer())
  )
  const [{ source, filename }, setInput] = useState({
    source: "",
    filename: "",
  })
  const [generation, setGeneration] = useState<GenerationState | null>(null)
  const [readError, setReadError] = useState(false)

  useEffect(() => () => job.current?.terminate(), [])

  function updateInput(text: string, name = "") {
    importer.cancel()
    job.current?.terminate()
    job.current = null
    setGeneration(null)
    setReadError(false)
    setInput({ source: text, filename: name })
  }

  function generate() {
    if (job.current) return
    const worker = new Worker(
      new URL("./generate.worker.ts", import.meta.url),
      { type: "module" }
    )
    job.current = worker
    setGeneration({ kind: "working" })

    function complete(result: GenerationState) {
      if (worker !== job.current) return
      worker.terminate()
      job.current = null
      setGeneration(result)
    }

    worker.onmessage = (event: MessageEvent<GenerationResult>) =>
      complete(event.data)
    worker.onerror = () => complete({ kind: "failed" })
    worker.postMessage(source)
  }

  const hasInput = !!(source || filename)
  const ActionIcon = hasInput ? Eraser : Sparkles
  const working = generation?.kind === "working"
  const result = generation?.kind === "success" ? generation.json : ""
  let error =
    generation && generation.kind !== "success" && generation.kind !== "working"
      ? m[generation.kind]
      : ""
  if (generation?.kind === "numberPrecision") {
    error = error.replace("{value}", generation.value)
  }
  const detail = generation && "detail" in generation ? generation.detail : ""
  const outputName =
    (filename.replace(/\.[^.]+$/, "") || "schema") + ".example.json"

  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Braces className="size-4 shrink-0" aria-hidden="true" />
            <h2>
              <label htmlFor={inputId}>{m.input}</label>
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ToolOpenTextFile
              accept=".json,.txt,application/json"
              label={m.open}
              size="sm"
              onFile={(file) => {
                setReadError(false)
                void importer.read(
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
              onClick={() => updateInput(hasInput ? "" : example)}
            >
              <ActionIcon data-icon="inline-start" aria-hidden="true" />
              {hasInput ? m.clear : m.example}
            </Button>
            {filename && (
              <bdi className="min-w-0 text-sm wrap-anywhere text-muted-foreground">
                {filename}
              </bdi>
            )}
          </div>
          <Textarea
            id={inputId}
            value={source}
            onChange={(event) =>
              updateInput(event.currentTarget.value, filename)
            }
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-issue` : undefined}
            placeholder={m.paste}
            dir="ltr"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            className="h-56 resize-y font-mono leading-6 placeholder:text-start lg:h-80 rtl:placeholder:text-right"
          />
          {readError && (
            <p role="alert" className="text-sm text-destructive">
              {m.readError}
            </p>
          )}
          {error && (
            <div
              id={`${inputId}-issue`}
              role="alert"
              className="grid gap-1 text-sm text-destructive"
            >
              <p>{error}</p>
              {detail && (
                <p dir="auto" className="wrap-anywhere">
                  {detail}
                </p>
              )}
            </div>
          )}
          <Button
            type="button"
            className="justify-self-start"
            disabled={!source.trim()}
            aria-disabled={working}
            onClick={generate}
          >
            {working && (
              <LoaderCircle
                data-icon="inline-start"
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}
            {m.generate}
          </Button>
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileJson2 className="size-4 shrink-0" aria-hidden="true" />
            <h2>{m.output}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid min-w-0 gap-3">
          <div
            role="status"
            className={
              result
                ? "flex min-h-7 items-center gap-2 text-sm text-muted-foreground"
                : "grid min-h-40 place-items-center rounded-lg border border-dashed border-input p-4 text-center text-sm text-muted-foreground lg:mt-10 lg:min-h-80"
            }
          >
            {result && <Check className="size-4 shrink-0" aria-hidden="true" />}
            {working ? m.generating : result ? m.valid : m.empty}
          </div>
          {result && (
            <>
              <Textarea
                aria-label={m.output}
                readOnly
                value={result}
                dir="ltr"
                className="h-56 resize-y font-mono leading-6 lg:h-80"
              />
              <div className="flex flex-wrap gap-2">
                <ToolCopyButton
                  value={result}
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.copyFailed}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    downloadBlob(
                      new Blob([result], { type: "application/json" }),
                      outputName
                    )
                  }
                >
                  <Download data-icon="inline-start" aria-hidden="true" />
                  {m.download}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ExampleGenerator
