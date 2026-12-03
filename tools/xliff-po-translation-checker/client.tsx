import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { FileText, TriangleAlert } from "@workspace/ui/icons"

import type { Catalog } from "./core/catalog"
import { checkCatalog } from "./core/check"
import { examples } from "./examples"
import type { UiMessages } from "./messages"
import Report from "./report"

type State =
  | { kind: "idle" }
  | { kind: "opening"; name: string }
  | {
      kind: "error"
      name: string
      error: "readError" | "invalidPo" | "invalidXliff"
    }
  | { kind: "ready"; name: string; catalog: Catalog }

function analyze(name: string, text: string): State {
  const format =
    text.trimStart().startsWith("<") || /\.(xlf|xliff)$/i.test(name)
      ? "xliff"
      : "po"
  try {
    return { kind: "ready", name, catalog: checkCatalog(text, format) }
  } catch {
    return {
      kind: "error",
      name,
      error: format === "xliff" ? "invalidXliff" : "invalidPo",
    }
  }
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: UiMessages
  lang: string
}) {
  const [state, setState] = useState<State>({ kind: "idle" })
  const sequence = useRef(0)

  async function open(file: File) {
    const ticket = ++sequence.current
    setState({ kind: "opening", name: file.name })
    let text: string
    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer()
      )
    } catch {
      if (ticket === sequence.current)
        setState({ kind: "error", name: file.name, error: "readError" })
      return
    }
    if (ticket === sequence.current) setState(analyze(file.name, text))
  }

  function tryExample(format: keyof typeof examples) {
    sequence.current++
    const example = examples[format]
    setState(analyze(example.name, example.content))
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <FileDropPicker
        name={state.kind === "idle" ? "" : state.name}
        accept=".xlf,.xliff,.po"
        formats=".xlf · .xliff · .po"
        icon={FileText}
        labels={{
          chooseFile: m.choose,
          changeFile: m.change,
          dropHint: m.drop,
          privacy: m.privacy,
        }}
        onFile={open}
      />
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant="outline"
          className="min-h-11 sm:min-h-0"
          onClick={() => tryExample("xliff")}
        >
          {m.exampleXliff}
        </Button>
        <Button
          variant="outline"
          className="min-h-11 sm:min-h-0"
          onClick={() => tryExample("po")}
        >
          {m.examplePo}
        </Button>
      </div>
      {state.kind === "opening" && (
        <p className="text-sm text-muted-foreground" role="status">
          {m.opening}
        </p>
      )}
      {state.kind === "error" && (
        <Alert variant="destructive" role="alert">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m[state.error]}</AlertDescription>
        </Alert>
      )}
      {state.kind === "ready" && (
        <Report
          key={sequence.current}
          catalog={state.catalog}
          name={state.name}
          m={m}
          lang={lang}
        />
      )}
    </div>
  )
}
