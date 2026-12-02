import {
  convertEditable,
  EditableConversionError,
  type EditableFormat,
  type Failure,
  type Progress,
} from "@workspace/libreoffice/convert-editable"
import { useEffect, useRef, useState } from "react"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FilePenLine, FileText } from "@workspace/ui/icons"

type State =
  | { kind: "working"; stage: "opening" | Progress }
  | { kind: "ready"; file: Blob }
  | { kind: "error"; code: Failure }

const mime: Record<EditableFormat["output"], string> = {
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  odt: "application/vnd.oasis.opendocument.text",
}

type Messages = Record<
  | Failure
  | Progress
  | "chooseFile"
  | "changeFile"
  | "dropHint"
  | "convert"
  | "download"
  | "cancel"
  | "opening",
  string
>

export function OfficeFormatConverter({
  formats,
  messages: m,
}: {
  formats: readonly [EditableFormat, ...EditableFormat[]]
  messages: Messages
}) {
  const job = useRef<AbortController | null>(null)
  const action = useRef<HTMLButtonElement>(null)
  const [source, setSource] = useState<File | null>(null)
  const [state, setState] = useState<State | null>(null)
  const sourceName = source?.name ?? ""
  const lowerName = sourceName.toLowerCase()
  const selectedFormat = formats.find(({ format }) =>
    lowerName.endsWith("." + format)
  )
  const format =
    selectedFormat ?? (formats.length === 1 ? formats[0] : undefined)
  const allowed = formats.map(({ format }) => "." + format)
  const outputName = format?.output.toUpperCase() ?? ""
  const convertLabel = m.convert.replace("{format}", outputName)
  const downloadLabel = m.download.replace("{format}", outputName)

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
    if (!source || !format || job.current) return
    const controller = new AbortController()
    const { signal } = controller
    const update = (value: State) => {
      if (!signal.aborted) setState(value)
    }
    job.current = controller
    setState({ kind: "working", stage: "opening" })
    try {
      const bytes = await convertEditable(source, format, signal, (stage) =>
        update({ kind: "working", stage })
      )
      update({
        kind: "ready",
        file: new Blob([bytes], { type: mime[format.output] }),
      })
    } catch (error) {
      update({
        kind: "error",
        code: error instanceof EditableConversionError ? error.code : "invalid",
      })
    } finally {
      if (job.current === controller) job.current = null
    }
  }

  const basename = selectedFormat
    ? sourceName.slice(0, -selectedFormat.format.length - 1)
    : sourceName
  const busy = state?.kind === "working"
  const ready = state?.kind === "ready"
  const error =
    state?.kind === "error" ? m[state.code] : source && !format ? m.invalid : ""

  return (
    <div className="min-w-0 space-y-4">
      <FileDropPicker
        name={sourceName}
        compactName
        accept={allowed.join(",")}
        formats={allowed.join(", ")}
        icon={FileText}
        labels={{
          chooseFile: m.chooseFile,
          changeFile: m.changeFile,
          dropHint: m.dropHint,
        }}
        onFile={choose}
      />
      {format && (
        <div className="flex flex-wrap gap-2 [&_a]:min-h-11 [&_a]:max-w-full [&_a]:whitespace-normal">
          {ready ? (
            <DocumentDownload
              file={state.file}
              filename={`${basename || "document"}.${format.output}`}
              label={downloadLabel}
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
              {convertLabel}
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
      )}
      <p
        role="status"
        className={
          ready ? "sr-only" : "text-sm text-muted-foreground empty:sr-only"
        }
      >
        {busy ? m[state.stage] : ready ? downloadLabel : ""}
      </p>
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
