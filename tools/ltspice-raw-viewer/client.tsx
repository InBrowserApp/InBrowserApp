import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Activity } from "@workspace/ui/icons"
import { parseRaw, type RawResult } from "./core/raw"
import { Results } from "./results"
import type { Messages } from "./types"

function exampleFile() {
  const points = 161
  const lines = [
    "Title: RC step response",
    "Plotname: Transient Analysis",
    "Flags: real forward",
    "No. Variables: 3",
    `No. Points: ${points}`,
    "Variables:",
    "0 time time",
    "1 V(in) voltage",
    "2 V(out) voltage",
    "Values:",
  ]
  for (let i = 0; i < points; i++) {
    const time = i * 0.0001
    lines.push(`${i} ${time} 1 ${1 - Math.exp(-time / 0.003)}`)
  }
  return new TextEncoder().encode(lines.join("\n")).buffer
}

type Inspection = { filename: string; result: RawResult; version: number }

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const version = useRef(0)
  const [input, setInput] = useState<Inspection>()
  const [status, setStatus] = useState<"loading" | "readError">()

  function inspect(buffer: ArrayBuffer, filename: string) {
    const request = ++version.current
    setInput({ filename, version: request, result: parseRaw(buffer) })
    setStatus(undefined)
  }

  async function open(file: File) {
    const request = ++version.current
    setStatus("loading")
    try {
      const buffer = await file.arrayBuffer()
      if (request === version.current) inspect(buffer, file.name)
    } catch {
      if (request === version.current) setStatus("readError")
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={input?.filename ?? ""}
        compactName
        accept=".raw"
        formats={m.formats}
        icon={Activity}
        labels={{ chooseFile: m.open, changeFile: m.open, dropHint: m.drop }}
        onFile={(file) => void open(file)}
        example={{
          label: m.example,
          onClick: () => inspect(exampleFile(), "rc-step.raw"),
        }}
      />
      {(input || status) && (
        <Button
          type="button"
          variant="outline"
          className="justify-self-start"
          onClick={() => {
            version.current++
            setInput(undefined)
            setStatus(undefined)
          }}
        >
          {m.clear}
        </Button>
      )}
      {status && (
        <p
          className="text-sm text-muted-foreground"
          role={status === "loading" ? "status" : "alert"}
        >
          {m[status]}
        </p>
      )}
      {input &&
        ("error" in input.result ? (
          <p
            className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm"
            role="alert"
          >
            {m[input.result.error]}
          </p>
        ) : (
          <Results
            key={input.version}
            data={input.result.data}
            filename={input.filename}
            m={m}
            lang={lang}
            reading={status === "loading"}
          />
        ))}
    </div>
  )
}
