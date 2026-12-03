import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { ChartSpline } from "@workspace/ui/icons"
import { parseTouchstone, type ParseResult } from "./core/touchstone"
import { Results } from "./results"
import type { Messages } from "./types"

const example = `! Example two-port band-pass response
# GHz S DB R 50
1.00 -2 -38 -33 5 -33 4 -3 -42
1.25 -4 -51 -27 -18 -27 -18 -5 -58
1.50 -6 -69 -20 -42 -20 -43 -7 -76
1.75 -10 -83 -11 -74 -11 -75 -11 -94
2.00 -16 -116 -5 -112 -5 -113 -18 -129
2.25 -23 -159 -2 -148 -2 -147 -25 -166
2.50 -27 170 -1 -178 -1 -178 -28 145
2.75 -21 131 -2 154 -2 156 -23 124
3.00 -14 98 -6 112 -6 113 -15 88
3.25 -9 72 -12 74 -12 74 -10 57
3.50 -5 50 -21 41 -21 43 -6 39
3.75 -3 34 -28 18 -28 17 -4 22
4.00 -2 21 -35 -4 -35 -4 -3 12`

type Inspection = { filename: string; result: ParseResult; version: number }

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
  const error =
    input?.result && "error" in input.result ? input.result : undefined

  function inspect(text: string, filename: string) {
    const next = ++version.current
    setInput({
      filename,
      version: next,
      result: parseTouchstone(text, filename),
    })
    setStatus(undefined)
  }

  async function open(file: File) {
    const request = ++version.current
    setStatus("loading")
    try {
      const text = await file.text()
      if (request === version.current) inspect(text, file.name)
    } catch {
      if (request === version.current) setStatus("readError")
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={input?.filename ?? ""}
        compactName
        accept=".s1p,.s2p,.ts"
        formats={m.formats}
        icon={ChartSpline}
        labels={{ chooseFile: m.open, changeFile: m.open, dropHint: m.drop }}
        example={{
          label: m.example,
          onClick: () => inspect(example, "example.s2p"),
        }}
        onFile={(file) => void open(file)}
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
          role={status === "loading" ? "status" : "alert"}
          className="text-sm text-muted-foreground"
        >
          {m[status]}
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm"
        >
          {m[error.error]}
          {error.line > 0 &&
            ` ${m.atLine.replace("{number}", new Intl.NumberFormat(lang).format(error.line))}.`}
        </p>
      )}
      {input && "network" in input.result && (
        <Results
          key={input.version}
          network={input.result.network}
          filename={input.filename}
          m={m}
          lang={lang}
          loading={status === "loading"}
        />
      )}
    </div>
  )
}
