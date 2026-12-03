import { useId, useRef, useState, type FormEvent } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Folder, Workflow } from "@workspace/ui/icons"
import { decodeLog, type LogLine } from "./core/frame"
import { Results } from "./results"
import type { Messages } from "./types"

const example = `TX: 01 03 00 00 00 02 C4 0B
RX: 01 03 04 00 64 00 C8 BA 7A
RX: 01 83 02 C0 F1
RX: 01 03 02 00 64 00 00`

type Inspection = { source: string; lines: LogLine[]; revision: number }

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const version = useRef(0)
  const [source, setSource] = useState("")
  const [result, setResult] = useState<Inspection>()
  const [status, setStatus] = useState<"reading" | "readError">()

  function inspect(text: string) {
    const revision = ++version.current
    setSource(text)
    setResult({ source: text, lines: decodeLog(text), revision })
    setStatus(undefined)
  }

  async function open(file: File) {
    const request = ++version.current
    setStatus("reading")
    try {
      const contents = await file.text()
      if (request === version.current) inspect(contents)
    } catch {
      if (request === version.current) setStatus("readError")
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    inspect(source)
  }

  return (
    <div className="grid gap-4">
      <ToolPanelCard>
        <ToolPanelCardContent>
          <form className="grid gap-3" onSubmit={submit}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={id} className="text-sm font-medium">
                {m.input}
              </label>
              <input
                ref={picker}
                className="hidden"
                type="file"
                accept=".txt,.log,.hex,text/plain"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0]
                  event.currentTarget.value = ""
                  if (file) void open(file)
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => picker.current?.click()}
              >
                <Folder aria-hidden="true" />
                {m.open}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground" id={`${id}-help`}>
              {m.inputHelp}
            </p>
            <Textarea
              id={id}
              aria-describedby={`${id}-help`}
              dir="ltr"
              spellCheck={false}
              className="min-h-36 font-mono"
              placeholder="01 03 00 00 00 02 C4 0B"
              value={source}
              onChange={(event) => {
                version.current++
                setStatus(undefined)
                setSource(event.target.value)
              }}
            />
            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={!source.trim()}>
                <Workflow aria-hidden="true" />
                {m.decode}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => inspect(example)}
              >
                {m.example}
              </Button>
            </div>
          </form>
          {status && (
            <p
              className="mt-3 text-sm text-muted-foreground"
              role={status === "reading" ? "status" : "alert"}
            >
              {m[status]}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
      {result && source === result.source && (
        <Results key={result.revision} lines={result.lines} lang={lang} m={m} />
      )}
    </div>
  )
}
