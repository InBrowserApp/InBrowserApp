import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Eraser, FileJson2, FlaskConical, Wrench } from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Messages } from "./types"
import type { Result } from "./core/repair"
import { Output } from "./output"

const example = `{
  name: 'Ada',
  active: True,
  "id": 9007199254740993,
  "colors": ["red", "blue",],
}`
const action = "h-auto min-h-11 whitespace-normal sm:min-h-9"
type State = Result | { kind: "working" | "fileError" } | null

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const editor = useRef<HTMLTextAreaElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState("")
  const [opening, setOpening] = useState(false)
  const [state, setState] = useState<State>(null)
  const task = useWorkerTask<string, Result>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const working = state?.kind === "working"
  const busy = opening || working

  function change(next: string) {
    setState(null)
    setInput(next)
  }
  async function open(file: File) {
    setOpening(true)
    setState(null)
    try {
      change(
        new TextDecoder("utf-8", { fatal: true }).decode(
          await file.arrayBuffer()
        )
      )
    } catch {
      setState({ kind: "fileError" })
    } finally {
      setOpening(false)
    }
  }
  function run(text: string) {
    setState({ kind: "working" })
    task.run(
      text,
      (reply) => {
        setState(reply)
        if (reply.kind === "failed" && reply.location) {
          const position = reply.location.offset
          editor.current!.focus()
          editor.current!.setSelectionRange(position, position + 1)
        }
      },
      () => setState({ kind: "failed" })
    )
  }

  function errorLabel() {
    if (state?.kind === "fileError") return m.fileError
    if (state?.kind !== "failed") return
    if (!state.location) return m.failed
    const { line, column } = state.location
    const number = new Intl.NumberFormat(lang)
    return m.location
      .replace("{line}", number.format(line))
      .replace("{column}", number.format(column))
  }
  const error = errorLabel()

  return (
    <div className="grid min-w-0 gap-4">
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardContent className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor={id}>{m.input}</Label>
              <input
                ref={picker}
                type="file"
                hidden
                accept=".json,.jsonc,.txt,.jsonl,.md,application/json,text/plain"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0]
                  event.currentTarget.value = ""
                  if (file) void open(file)
                }}
              />
              <Button
                className={action}
                variant="outline"
                disabled={busy}
                onClick={() => picker.current?.click()}
              >
                <FileJson2 aria-hidden="true" />
                {m.open}
              </Button>
            </div>
            <Textarea
              ref={editor}
              id={id}
              dir="ltr"
              className="h-64 resize-y font-mono text-sm leading-6 wrap-anywhere sm:h-80"
              value={input}
              onChange={(e) => change(e.currentTarget.value)}
              placeholder={m.placeholder}
              readOnly={busy}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-invalid={state?.kind === "failed"}
              aria-describedby={error ? id + "-error" : undefined}
            />
            {error && (
              <p
                role="alert"
                id={id + "-error"}
                className="text-sm text-destructive"
              >
                {error}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                className={action}
                disabled={busy || state?.kind === "fileError" || !input.trim()}
                onClick={() => run(input)}
              >
                <Wrench aria-hidden="true" />
                {working ? m.working : m.repair}
              </Button>
              {working ? (
                <Button
                  variant="outline"
                  className={action}
                  onClick={() => {
                    task.cancel()
                    setState(null)
                  }}
                >
                  {m.cancel}
                </Button>
              ) : input ? (
                <Button
                  variant="ghost"
                  className={action}
                  disabled={opening}
                  onClick={() => {
                    change("")
                    editor.current!.focus()
                  }}
                >
                  <Eraser aria-hidden="true" />
                  {m.clear}
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className={action}
                  disabled={opening}
                  onClick={() => {
                    setInput(example)
                    run(example)
                  }}
                >
                  <FlaskConical aria-hidden="true" />
                  {m.example}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="min-w-0">
          <CardContent className="grid min-w-0 gap-3">
            <h2 className="flex min-h-9 items-center text-sm font-medium">
              {m.output}
            </h2>
            {state?.kind === "valid" || state?.kind === "repaired" ? (
              <Output result={state} messages={m} />
            ) : (
              <p className="grid min-h-28 place-items-center rounded-md border border-dashed bg-muted/20 p-4 text-center text-sm text-muted-foreground lg:h-80">
                {m.empty}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
      <p className="text-sm text-muted-foreground">{m.local}</p>
    </div>
  )
}
