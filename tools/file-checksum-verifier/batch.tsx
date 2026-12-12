import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { FolderInput, FileCheck, FileText, Upload } from "@workspace/ui/icons"

import { verifyList } from "./core/list"
import { BatchReport } from "./report"
import type { Props } from "./client"

type State =
  | Awaited<ReturnType<typeof verifyList>>
  | { kind: "working"; percent: number }
  | { kind: "listError" | "readError" }
  | null
const button = "h-auto min-h-11 gap-2 whitespace-normal sm:min-h-9"
export function Batch({ lang, messages: m }: Props) {
  const id = useId()
  const folder = useRef<HTMLInputElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLInputElement>(null)
  const editor = useRef<HTMLTextAreaElement>(null)
  const active = useRef<AbortController>(null)
  const [files, setFiles] = useState<File[]>([])
  const [text, setText] = useState("")
  const [state, setState] = useState<State>(null)
  const [loading, setLoading] = useState(false)
  const working = state?.kind === "working"
  const busy = working || loading
  const invalid =
    state?.kind === "listError" ||
    (state?.kind === "error" && state.message !== "duplicateName")
  const number = new Intl.NumberFormat(lang)
  const name = files[0]?.webkitRelativePath?.split("/")[0]
  useEffect(() => () => active.current?.abort(), [])

  function selectFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const next = Array.from(e.currentTarget.files ?? [])
    e.currentTarget.value = ""
    if (next.length) {
      setFiles(next)
      if (!invalid) setState(null)
    }
  }
  async function openList(file: File) {
    setLoading(true)
    setState(null)
    try {
      const content = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer()
      )
      setText(content.replace(/\r\n?/g, "\n"))
    } catch {
      setState({ kind: "listError" })
    } finally {
      setLoading(false)
    }
  }
  async function verify() {
    const run = new AbortController()
    active.current = run
    setState({ kind: "working", percent: 0 })
    try {
      const result = await verifyList(text, files, run.signal, (percent) =>
        setState({ kind: "working", percent })
      )
      if (run.signal.aborted) return
      setState(result)
      if (result.kind === "error" && result.line) {
        const lines = text.split("\n")
        const start = lines
          .slice(0, result.line - 1)
          .reduce((n, line) => n + line.length + 1, 0)
        editor.current!.focus()
        editor.current!.setSelectionRange(
          start,
          start + lines[result.line - 1]!.length
        )
      }
    } catch {
      if (!run.signal.aborted) setState({ kind: "readError" })
    }
  }
  return (
    <div className="grid min-w-0 gap-4">
      <Card className="min-w-0">
        <CardContent className="grid min-w-0 gap-4">
          <div className="grid min-w-0 gap-3 rounded-lg border border-dashed bg-muted/25 p-4">
            <div className="flex flex-wrap gap-2 max-sm:[&_button]:flex-auto">
              <input
                ref={folder}
                type="file"
                multiple
                hidden
                {...{ webkitdirectory: "" }}
                onChange={selectFiles}
              />
              <input
                ref={picker}
                type="file"
                multiple
                hidden
                onChange={selectFiles}
              />
              <Button
                className={button}
                variant="outline"
                disabled={busy}
                onClick={() => folder.current?.click()}
              >
                <FolderInput aria-hidden="true" />
                {m.chooseFolder}
              </Button>
              <Button
                className={button}
                variant="outline"
                disabled={busy}
                onClick={() => picker.current?.click()}
              >
                <Upload aria-hidden="true" />
                {m.chooseFiles}
              </Button>
            </div>
            {files.length > 0 && (
              <div
                role="status"
                className="flex flex-wrap gap-2 text-sm font-medium wrap-anywhere"
              >
                {name && <bdi>{name}</bdi>}
                {m.selected.replace("{count}", number.format(files.length))}
              </div>
            )}
            <p className="text-sm text-muted-foreground">{m.folderHint}</p>
          </div>
          <div className="grid min-w-0 gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor={id}>{m.checksumList}</Label>
              <input
                type="file"
                hidden
                ref={list}
                onChange={(e) => {
                  const next = e.currentTarget.files?.[0]
                  e.currentTarget.value = ""
                  if (next) void openList(next)
                }}
              />
              <Button
                variant="outline"
                className={button}
                disabled={busy}
                onClick={() => list.current?.click()}
              >
                <FileText aria-hidden="true" />
                {m.loadList}
              </Button>
            </div>
            <Textarea
              ref={editor}
              id={id}
              value={text}
              readOnly={busy}
              dir="ltr"
              spellCheck={false}
              aria-invalid={invalid}
              aria-describedby={invalid ? id + "-error" : id + "-hint"}
              autoCapitalize="off"
              className="max-h-52 min-h-28 resize-y overflow-auto font-mono text-sm wrap-anywhere"
              onChange={(e) => {
                setText(e.currentTarget.value)
                setState(null)
              }}
            />
            <p className="text-sm text-muted-foreground" id={id + "-hint"}>
              {m.listHint}
            </p>
          </div>
          {state?.kind === "error" && (
            <p
              id={id + "-error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m[state.message].replace(
                "{line}",
                number.format(state.line ?? 0)
              )}
            </p>
          )}
          {(state?.kind === "listError" || state?.kind === "readError") && (
            <p
              id={id + "-error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m[state.kind]}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              className={button}
              disabled={
                busy ||
                state?.kind === "listError" ||
                !files.length ||
                !text.trim()
              }
              onClick={() => void verify()}
            >
              <FileCheck aria-hidden="true" />
              {working ? m.verifying : m.verifyFiles}
            </Button>
            {working && (
              <>
                <progress
                  max={100}
                  value={state.percent}
                  className="min-w-20 flex-1"
                  aria-label={m.verifying}
                />
                <Button
                  variant="outline"
                  className={button}
                  onClick={() => {
                    active.current?.abort()
                    setState(null)
                  }}
                >
                  {m.cancel}
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
      {state?.kind === "complete" && (
        <BatchReport lang={lang} messages={m} report={state} />
      )}
    </div>
  )
}
