import { useEffect, useId, useRef, useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FileText, RotateCcw } from "@workspace/ui/icons"

import type { SampleMode, SampleOutcome } from "./core/sample"
import type englishMessages from "./messages/en.json"
import SampleResult from "./sample-result"
import type { Request } from "./worker"

export type Messages = typeof englishMessages

const example = [
  "city,visits",
  "Osaka,42",
  "Lima,61",
  "Accra,38",
  "Oslo,29",
  "Taipei,57",
  "Hanoi,45",
].join("\n")

const initialSettings = {
  mode: "rows" as SampleMode,
  rows: "3",
  percentage: "10",
  header: true,
  seed: "",
  separator: "",
}

const selectClass =
  "h-11 min-w-0 rounded-md border border-input bg-background px-2 text-base text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50 sm:text-sm"

export default function CsvRandomSampler({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const worker = useRef<Worker | null>(null)
  const [source, setSource] = useState(example)
  const [file, setFile] = useState<File | null>(null)
  const [settings, setSettings] = useState(initialSettings)
  const [outcome, setOutcome] = useState<
    SampleOutcome | { kind: "sampling" } | null
  >(null)
  const busy = outcome?.kind === "sampling"
  const result = outcome?.kind === "sample" ? outcome : null
  const number = new Intl.NumberFormat(lang)
  const sizeError =
    outcome?.kind === "invalidRows" || outcome?.kind === "invalidPercent"

  useEffect(() => () => worker.current?.terminate(), [])

  function updateSettings(patch: Partial<typeof initialSettings>) {
    setSettings((current) => ({ ...current, ...patch }))
    setOutcome(null)
  }

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (worker.current) return
    setOutcome({ kind: "sampling" })

    function finish(next: SampleOutcome) {
      worker.current?.terminate()
      worker.current = null
      setOutcome(next)
    }

    try {
      const next = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = next
      next.onmessage = ({ data }: MessageEvent<SampleOutcome>) => finish(data)
      next.onerror = () => finish({ kind: "failed" })
      next.postMessage({
        source: file ?? source,
        options: {
          lang,
          mode: settings.mode,
          size: settings[settings.mode],
          header: settings.header,
          seed: settings.seed,
          separator: settings.separator || undefined,
        },
      } satisfies Request)
    } catch {
      finish({ kind: "failed" })
    }
  }

  const error =
    outcome && outcome.kind !== "sample" && outcome.kind !== "sampling"
      ? outcome.kind === "invalidRows"
        ? messages.invalidRows.replace("{total}", number.format(outcome.total))
        : messages[outcome.kind]
      : null

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
      <form
        onSubmit={generate}
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 max-[360px]:gap-2 sm:p-6"
      >
        <fieldset
          disabled={busy}
          aria-label={messages.source}
          className="contents"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={file ? undefined : id + "-source"}>
              {messages.source}
            </Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-label={messages.example}
              title={messages.example}
              className="min-h-10 whitespace-normal max-[360px]:size-10 max-[360px]:px-0"
              onClick={() => {
                setFile(null)
                setSource(example)
                setSettings(initialSettings)
                setOutcome(null)
              }}
            >
              <RotateCcw data-icon="inline-start" aria-hidden="true" />
              <span className="max-[360px]:sr-only">{messages.example}</span>
            </Button>
          </div>
          {file ? (
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
              <bdi className="min-w-0 font-medium [overflow-wrap:anywhere]">
                {file.name}
              </bdi>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFile(null)
                  setOutcome(null)
                }}
              >
                {messages.remove}
              </Button>
            </div>
          ) : (
            <Textarea
              id={id + "-source"}
              dir="ltr"
              className="field-sizing-fixed h-32 resize-y font-mono sm:h-40"
              value={source}
              spellCheck={false}
              placeholder={messages.placeholder}
              onChange={(event) => {
                setSource(event.currentTarget.value)
                setOutcome(null)
              }}
            />
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label={messages.open}
              title={messages.open}
              className="min-h-10 whitespace-normal max-[360px]:size-10 max-[360px]:px-0"
              onClick={() => fileInput.current?.click()}
            >
              <FileText data-icon="inline-start" aria-hidden="true" />
              <span className="max-[360px]:sr-only">{messages.open}</span>
            </Button>
            <input
              ref={fileInput}
              type="file"
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
              className="hidden"
              onChange={(event) => {
                const selected = event.currentTarget.files?.[0]
                event.currentTarget.value = ""
                if (selected) {
                  setFile(selected)
                  setOutcome(null)
                }
              }}
            />
            <label className="flex min-h-10 min-w-0 items-center gap-2 text-sm max-[360px]:flex-1">
              <input
                type="checkbox"
                checked={settings.header}
                className="size-4 shrink-0 accent-primary"
                onChange={(event) =>
                  updateSettings({ header: event.currentTarget.checked })
                }
              />
              <span>{messages.header}</span>
            </label>
          </div>
          <details className="min-w-0">
            <summary className="cursor-pointer py-1 text-sm text-muted-foreground">
              {messages.separator}
            </summary>
            <select
              aria-label={messages.separator}
              className={selectClass + " mt-2 w-full"}
              value={settings.separator}
              onChange={(event) =>
                updateSettings({ separator: event.currentTarget.value })
              }
            >
              <option value="">{messages.auto}</option>
              <option value=",">{messages.comma}</option>
              <option value={"\t"}>{messages.tab}</option>
              <option value=";">{messages.semicolon}</option>
            </select>
          </details>
          <div className="grid min-w-0 gap-2">
            <Label htmlFor={id + "-size"}>{messages.size}</Label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                id={id + "-size"}
                className="h-11 font-mono"
                inputMode={settings.mode === "rows" ? "numeric" : "decimal"}
                dir="ltr"
                value={settings[settings.mode]}
                aria-invalid={sizeError || undefined}
                aria-describedby={sizeError ? id + "-error" : undefined}
                onChange={(event) =>
                  updateSettings({ [settings.mode]: event.currentTarget.value })
                }
              />
              <select
                aria-label={messages.size}
                className={selectClass}
                value={settings.mode}
                onChange={(event) =>
                  updateSettings({
                    mode: event.currentTarget.value as SampleMode,
                  })
                }
              >
                <option value="rows">{messages.rows}</option>
                <option value="percentage">{messages.percentage}</option>
              </select>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={id + "-seed"}>{messages.seed}</Label>
            <Input
              id={id + "-seed"}
              className="h-11 font-mono"
              value={settings.seed}
              spellCheck={false}
              onChange={(event) =>
                updateSettings({ seed: event.currentTarget.value })
              }
            />
          </div>
        </fieldset>
        {error && (
          <p
            id={id + "-error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        <Button
          type="submit"
          className="min-h-11 justify-self-start whitespace-normal"
          disabled={busy}
        >
          {busy ? messages.sampling : messages.sample}
        </Button>
      </form>

      <SampleResult
        busy={busy}
        id={id + "-result"}
        messages={messages}
        number={number}
        result={result}
      />
    </div>
  )
}
