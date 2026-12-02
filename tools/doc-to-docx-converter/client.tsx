import { useEffect, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FilePenLine, FileText } from "@workspace/ui/icons"
import type { Failure, Progress } from "@workspace/libreoffice/convert-editable"
import type English from "./messages/en.json"

type State =
  | { kind: "working"; stage: "opening" | Progress }
  | { kind: "ready"; file: Blob }
  | { kind: "error"; code: Failure }

const docxMime =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"

export default function Client({ messages: m }: { messages: typeof English }) {
  const job = useRef<AbortController | null>(null)
  const action = useRef<HTMLButtonElement>(null)
  const [source, setSource] = useState<File | null>(null)
  const [state, setState] = useState<State | null>(null)

  useEffect(() => () => job.current?.abort(), [])

  function reset() {
    job.current?.abort()
    job.current = null
    setState(null)
  }

  function choose(file: File) {
    reset()
    setSource(file)
  }

  function cancel() {
    reset()
    action.current?.focus()
  }

  async function convert() {
    if (!source || job.current) return
    const controller = new AbortController()
    const { signal } = controller
    const update = (value: State) => {
      if (!signal.aborted) setState(value)
    }
    job.current = controller
    update({ kind: "working", stage: "opening" })
    try {
      const { convertEditable, EditableConversionError } =
        await import("@workspace/libreoffice/convert-editable")
      try {
        const bytes = await convertEditable(
          source,
          { format: "doc", output: "docx" },
          signal,
          (stage) => update({ kind: "working", stage })
        )
        update({ kind: "ready", file: new Blob([bytes], { type: docxMime }) })
      } catch (error) {
        update({
          kind: "error",
          code:
            error instanceof EditableConversionError ? error.code : "invalid",
        })
      }
    } catch {
      update({ kind: "error", code: "engineUnavailable" })
    } finally {
      if (job.current === controller) job.current = null
    }
  }

  const busy = state?.kind === "working"
  const ready = state?.kind === "ready" && source

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={source?.name ?? ""}
        compactName
        accept=".doc"
        formats=".doc"
        icon={FileText}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
        }}
        onFile={choose}
      />
      <div className="flex flex-wrap gap-2 [&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal">
        {ready ? (
          <DocumentDownload
            file={state.file}
            filename={`${source.name.replace(/\.doc$/i, "") || "document"}.docx`}
            label={m.download}
            focusOnReady
          />
        ) : (
          <Button
            ref={action}
            type="button"
            className="min-h-11 aria-disabled:opacity-50"
            disabled={!source}
            aria-disabled={busy || undefined}
            onClick={() => void convert()}
          >
            {busy ? (
              <Spinner aria-hidden="true" />
            ) : (
              <FilePenLine data-icon="inline-start" aria-hidden="true" />
            )}
            {m.convert}
          </Button>
        )}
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
      <p
        role="status"
        className={
          ready ? "sr-only" : "text-sm text-muted-foreground empty:sr-only"
        }
      >
        {busy ? m[state.stage] : ready ? m.download : ""}
      </p>
      {state?.kind === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m[state.code]}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
