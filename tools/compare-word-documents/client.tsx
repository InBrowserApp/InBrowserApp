import { useEffect, useRef, useState, type RefObject } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertTitle } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileDiff, FileText } from "@workspace/ui/icons"
import type { Result } from "./compare"
import type EnglishMessages from "./messages/en.json"

type Messages = typeof EnglishMessages
type State = Result | { kind: "working" }

const addedStyle =
  "bg-emerald-100 text-emerald-950 underline dark:bg-emerald-950 dark:text-emerald-100"
const removedStyle =
  "bg-rose-100 text-rose-950 line-through dark:bg-rose-950 dark:text-rose-100"

function stopWorker(worker: RefObject<Worker | null>) {
  const active = worker.current
  worker.current = null
  active?.terminate()
}

function Differences({
  parts,
  m,
}: {
  parts: Extract<Result, { kind: "changes" }>["parts"]
  m: Messages
}) {
  return (
    <Card>
      <CardContent className="space-y-3">
        <h2 className="text-base font-semibold">{m.result}</h2>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className={addedStyle}>{m.added}</span>
          <span className={removedStyle}>{m.removed}</span>
        </div>
        <div
          className="leading-relaxed wrap-anywhere whitespace-pre-wrap [unicode-bidi:plaintext] [&>del+ins]:ms-1 [&>ins+del]:ms-1"
          dir="auto"
        >
          {parts.map(({ added, removed, value }, index) => {
            if (added || removed) {
              const Change = added ? "ins" : "del"
              return (
                <Change
                  key={index}
                  className={added ? addedStyle : removedStyle}
                >
                  <bdi className="sr-only">{added ? m.added : m.removed} </bdi>
                  {value}
                </Change>
              )
            }
            return <span key={index}>{value}</span>
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export default function Client({ messages: m }: { messages: Messages }) {
  const [files, setFiles] = useState<readonly [File | null, File | null]>([
    null,
    null,
  ])
  const [state, setState] = useState<State | null>(null)
  const worker = useRef<Worker | null>(null)
  const [original, revised] = files
  const working = state?.kind === "working"
  const hasFiles = Boolean(original && revised)

  useEffect(() => () => stopWorker(worker), [])

  function selectFile(side: 0 | 1, file: File) {
    stopWorker(worker)
    setFiles(([previousOriginal, previousRevised]) =>
      side === 0 ? [file, previousRevised] : [previousOriginal, file]
    )
    setState(null)
  }

  function compare() {
    if (!original || !revised || worker.current) return
    try {
      const active = new Worker(new URL("./worker.ts", import.meta.url), {
        type: "module",
      })
      worker.current = active
      const finish = (result: Result) => {
        if (worker.current !== active) return
        stopWorker(worker)
        setState(result)
      }
      active.onmessage = (event: MessageEvent<Result>) => finish(event.data)
      active.onerror = () => finish({ kind: "failed" })
      setState({ kind: "working" })
      active.postMessage([original, revised])
    } catch {
      stopWorker(worker)
      setState({ kind: "failed" })
    }
  }

  const error =
    state?.kind === "invalid" || state?.kind === "noText"
      ? m[state.kind].replace("{file}", () => `\u2068${state.name}\u2069`)
      : state?.kind === "failed" || state?.kind === "tooDifferent"
        ? m[state.kind]
        : null

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {([0, 1] as const).map((side) => {
          const heading = side === 0 ? m.original : m.revised
          return (
            <section
              key={side}
              aria-label={heading}
              className="flex min-w-0 flex-col gap-2"
            >
              <h2 className="text-sm font-medium">{heading}</h2>
              <div className="flex-1">
                <FileDropPicker
                  name={files[side]?.name ?? ""}
                  compactName
                  accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  formats=".docx"
                  icon={FileText}
                  labels={m}
                  onFile={(file) => selectFile(side, file)}
                />
              </div>
            </section>
          )
        })}
      </div>
      <Button
        type="button"
        className="min-h-11 aria-disabled:opacity-50"
        disabled={!hasFiles}
        aria-disabled={working || undefined}
        onClick={compare}
      >
        {working ? (
          <Spinner data-icon="inline-start" aria-hidden="true" />
        ) : (
          <FileDiff data-icon="inline-start" aria-hidden="true" />
        )}
        {m.compare}
      </Button>
      <div
        role="status"
        className={
          state?.kind === "changes"
            ? "sr-only"
            : "text-sm text-muted-foreground empty:sr-only"
        }
      >
        {working
          ? m.working
          : state?.kind === "same"
            ? m.same
            : state?.kind === "changes"
              ? m.result
              : null}
      </div>
      {error ? (
        <Alert variant="destructive">
          <AlertTitle className="wrap-anywhere">{error}</AlertTitle>
        </Alert>
      ) : null}
      {state?.kind === "changes" ? (
        <Differences parts={state.parts} m={m} />
      ) : null}
    </div>
  )
}
