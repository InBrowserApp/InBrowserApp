import { useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  Eraser,
  FileJson2,
  FlaskConical,
  Pencil,
  Search,
} from "@workspace/ui/icons"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Scan } from "./core/redact"
import { Review } from "./review"
import type { Messages } from "./types"

const example = `{
  "orderId": 9007199254740993,
  "contacts": [
    { "email": "ada@example.com", "role": "owner" },
    { "email": "sam@example.com", "role": "editor" }
  ],
  "shipping": {
    "city": "Toronto",
    "phone": "+1 202-555-0148"
  }
}`

const action = "h-auto min-h-11 whitespace-normal sm:min-h-9"
export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const editor = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState("")
  const [state, setState] = useState<
    Scan | "opening" | "scanning" | "fileError" | null
  >(null)
  const task = useWorkerTask<string, Scan>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )
  const busy = state === "opening" || state === "scanning"
  const error = typeof state === "string" && !busy ? m[state] : null
  const fields = state && typeof state === "object" ? state : null

  function edit(value: string) {
    setText(value)
    setState(null)
  }
  function find(value: string) {
    setState("scanning")
    task.run(value, setState, () => setState("failed"))
  }
  async function open(file: File) {
    setState("opening")
    try {
      edit(
        new TextDecoder("utf-8", { fatal: true }).decode(
          await file.arrayBuffer()
        )
      )
    } catch {
      setState("fileError")
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      {fields ? (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => edit(text)}
          >
            <Pencil aria-hidden="true" />
            {m.edit}
          </Button>
          <Button variant="ghost" className={action} onClick={() => edit("")}>
            <Eraser aria-hidden="true" />
            {m.clear}
          </Button>
        </div>
      ) : (
        <Card className="min-w-0">
          <CardContent className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor={id}>{m.input}</Label>
              <input
                ref={picker}
                type="file"
                hidden
                accept=".json,.txt,application/json,text/plain"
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
              id={id}
              ref={editor}
              dir="ltr"
              className="h-64 resize-y font-mono leading-6 wrap-anywhere sm:h-80"
              value={text}
              onChange={(e) => edit(e.currentTarget.value)}
              placeholder={m.placeholder}
              readOnly={busy}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              aria-invalid={state === "invalid"}
              aria-describedby={error ? id + "-error" : undefined}
            />
            {error && (
              <p
                id={id + "-error"}
                role="alert"
                className="text-sm text-destructive"
              >
                {error}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                className={action}
                disabled={busy || state === "fileError" || !text.trim()}
                onClick={() => find(text)}
              >
                <Search aria-hidden="true" />
                {state === "scanning" ? m.scanning : m.scan}
              </Button>
              {state === "scanning" ? (
                <Button
                  className={action}
                  variant="outline"
                  onClick={() => {
                    task.cancel()
                    setState(null)
                  }}
                >
                  {m.cancel}
                </Button>
              ) : text ? (
                <Button
                  className={action}
                  variant="ghost"
                  disabled={busy}
                  onClick={() => {
                    edit("")
                    editor.current!.focus()
                  }}
                >
                  <Eraser aria-hidden="true" />
                  {m.clear}
                </Button>
              ) : (
                <Button
                  className={action}
                  variant="outline"
                  disabled={busy}
                  onClick={() => {
                    setText(example)
                    find(example)
                  }}
                >
                  <FlaskConical aria-hidden="true" />
                  {m.example}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
      {fields && <Review input={text} data={fields} lang={lang} messages={m} />}
      <p className="text-sm text-muted-foreground">{m.local}</p>
    </div>
  )
}
