import { useEffect, useRef, useState, type RefObject } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText } from "@workspace/ui/icons"
import type { Progress, Result } from "./handout"
import type English from "./messages/en.json"

type Messages = typeof English
type State = Progress | Result

function stop(job: RefObject<AbortController | null>) {
  const active = job.current
  job.current = null
  active?.abort()
}

function stateLabel(state: State, m: Messages, lang: string) {
  if (state.kind === "rendering") {
    const count = new Intl.NumberFormat(lang)
    return m.rendering
      .replace("{done}", count.format(state.done))
      .replace("{total}", count.format(state.total))
  }
  return state.kind === "ready" ? m.download : m[state.kind]
}

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const job = useRef<AbortController | null>(null)
  const action = useRef<HTMLButtonElement>(null)
  const [source, setSource] = useState<File | null>(null)
  const [includeNotes, setIncludeNotes] = useState(false)
  const [state, setState] = useState<State | null>(null)
  useEffect(() => () => stop(job), [])

  function select(file: File) {
    stop(job)
    setSource(file)
    setState(null)
  }

  function cancel() {
    stop(job)
    setState(null)
    action.current?.focus()
  }

  async function create() {
    if (!source || job.current) return
    const controller = new AbortController()
    job.current = controller
    const progress = (value: State) => {
      if (job.current === controller) setState(value)
    }
    progress({ kind: "opening" })
    try {
      const { createHandout } = await import("./handout")
      controller.signal.throwIfAborted()
      const result = await createHandout({
        file: source,
        includeNotes,
        lang,
        labels: { slide: m.slide, notes: m.notes },
        signal: controller.signal,
        progress,
      })
      progress(result)
    } catch {
      if (!controller.signal.aborted) progress({ kind: "failed" })
    } finally {
      if (job.current === controller) job.current = null
    }
  }

  const busy =
    state?.kind === "opening" ||
    state?.kind === "rendering" ||
    state?.kind === "writing"
  const ready = state?.kind === "ready" && source
  const message = state && stateLabel(state, m, lang)
  const showError =
    state && !busy && state.kind !== "ready" && state.kind !== "noSlides"

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        accept=".pptx"
        formats=".pptx"
        icon={FileText}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
        }}
        onFile={select}
      />
      <Label className="flex min-h-11 w-fit max-w-full items-center gap-2 rounded-lg border bg-card px-3 py-2 wrap-anywhere">
        <input
          type="checkbox"
          className="size-4 shrink-0 accent-primary"
          checked={includeNotes}
          disabled={busy}
          onChange={(event) => {
            setIncludeNotes(event.currentTarget.checked)
            setState(null)
          }}
        />
        {m.includeNotes}
      </Label>
      {ready ? (
        <div className="[&_a]:min-h-11 [&_a]:whitespace-normal">
          <DocumentDownload
            file={state.file}
            filename={`${source.name.replace(/\.pptx$/i, "") || "slides"}-handout.docx`}
            label={m.download}
            focusOnReady
          />
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button
            ref={action}
            type="button"
            className="min-h-11 aria-disabled:opacity-50"
            disabled={!source}
            aria-disabled={busy || undefined}
            onClick={() => void create()}
          >
            {busy ? (
              <Spinner aria-hidden="true" />
            ) : (
              <FileText data-icon="inline-start" aria-hidden="true" />
            )}
            {m.create}
          </Button>
          {busy && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={cancel}
            >
              {m.cancel}
            </Button>
          )}
        </div>
      )}
      <p
        role="status"
        className={
          ready ? "sr-only" : "text-sm text-muted-foreground empty:sr-only"
        }
      >
        {!showError && message}
      </p>
      {showError && (
        <Alert variant="destructive">
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
