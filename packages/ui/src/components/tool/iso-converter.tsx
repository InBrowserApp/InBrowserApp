import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { ArrowRight, Check, Disc3, Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"

import type { IsoOutput } from "@workspace/disc-image"

type Issue = { message: string; addFiles?: boolean }

type Messages = {
  chooseFile: string
  dropFiles: string
  replaceFiles: string
  working: string
  convert: string
  converting: string
  saveIso: string
  written: string
  cancel: string
  unsupportedFile: string
  audioOmitted?: string
  addFiles?: string
}

type Selection = {
  files: File[]
  waiting?: boolean
  output?: IsoOutput
  issue?: Issue
}

type Conversion =
  | { state: "converting" }
  | { state: "download"; blob: Blob }
  | { state: "saved" }

type FilePickerWindow = Window & {
  showSaveFilePicker?: (options: {
    suggestedName: string
  }) => Promise<FileSystemFileHandle>
}

async function selectDestination(suggestedName: string) {
  try {
    return await (window as FilePickerWindow).showSaveFilePicker?.({
      suggestedName,
    })
  } catch (error) {
    if (
      error instanceof DOMException &&
      (error.name === "SecurityError" || error.name === "NotAllowedError")
    ) {
      return undefined
    }
    throw error
  }
}

export function IsoConverter({
  messages,
  lang,
  accept,
  prepare,
  errorMessage,
  resumeSelection,
}: {
  messages: Messages
  lang: string
  accept: string
  prepare: (files: File[]) => Promise<IsoOutput>
  errorMessage: (error: unknown, files: readonly File[]) => Issue
  resumeSelection?: (current: File[], incoming: File[]) => File[]
}) {
  const [selection, setSelection] = useState<Selection>({ files: [] })
  const [conversion, setConversion] = useState<Conversion>()
  const active = useRef(0)
  const operation = useRef<AbortController | undefined>(undefined)
  const { files, issue, output, waiting } = selection
  const converting = conversion?.state === "converting"
  const download =
    conversion?.state === "download" ? conversion.blob : undefined
  const formats = accept.split(",")
  const formatSize = fileSizeFormatter(lang)

  useEffect(() => () => operation.current?.abort(), [])

  function cancelConversion() {
    operation.current?.abort()
    operation.current = undefined
    setConversion(undefined)
  }

  async function pick(incoming: File[]) {
    if (
      incoming.some(
        (file) => !formats.some((ext) => file.name.toLowerCase().endsWith(ext))
      )
    ) {
      return setSelection((current) => ({
        ...current,
        issue: { ...current.issue, message: messages.unsupportedFile },
      }))
    }
    const request = ++active.current
    cancelConversion()
    const next =
      issue?.addFiles && resumeSelection
        ? resumeSelection(files, incoming)
        : incoming
    setSelection({ files: next, waiting: true })
    let updated: Selection
    try {
      updated = { files: next, output: await prepare(next) }
    } catch (error) {
      updated = { files: next, issue: errorMessage(error, next) }
    }
    if (active.current === request) setSelection(updated)
  }

  async function convert(iso: IsoOutput) {
    if (operation.current) return
    const controller = new AbortController()
    const { signal } = controller
    operation.current = controller
    setConversion({ state: "converting" })
    setSelection((current) => ({ ...current, issue: undefined }))
    let completed: Conversion | undefined
    try {
      const handle = await selectDestination(iso.name)
      signal.throwIfAborted()
      const chunks: BlobPart[] = []
      const writable = handle
        ? await handle.createWritable()
        : new WritableStream<Uint8Array<ArrayBuffer>>({
            write(chunk) {
              chunks.push(chunk)
            },
          })
      await iso.stream().pipeTo(writable, { signal })
      completed = handle
        ? { state: "saved" }
        : { state: "download", blob: new Blob(chunks) }
    } catch (error) {
      if (
        operation.current === controller &&
        !signal.aborted &&
        !(error instanceof DOMException && error.name === "AbortError")
      ) {
        const issue = errorMessage(error, files)
        setSelection((current) => ({
          ...current,
          issue,
          output: issue.addFiles ? undefined : current.output,
        }))
      }
    } finally {
      if (operation.current === controller) {
        operation.current = undefined
        setConversion(signal.aborted ? undefined : completed)
      }
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <FileDropPicker
        name={files.map(({ name }) => name).join(" · ")}
        compactName
        accept={accept}
        formats={formats.join(", ")}
        icon={Disc3}
        labels={{
          chooseFile: messages.chooseFile,
          changeFile:
            (issue?.addFiles && messages.addFiles) || messages.replaceFiles,
          dropHint: messages.dropFiles,
        }}
        {...(resumeSelection
          ? { onFiles: (incoming: File[]) => void pick(incoming) }
          : { onFile: (file: File) => void pick([file]) })}
      />
      {waiting && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {messages.working}
        </p>
      )}
      {issue && (
        <Alert variant={issue.addFiles ? "default" : "destructive"}>
          <AlertDescription className="min-w-0 wrap-anywhere">
            {issue.message}
          </AlertDescription>
        </Alert>
      )}
      {output && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Disc3
                aria-hidden="true"
                className="size-5 shrink-0 text-muted-foreground"
              />
              <div className="min-w-0 flex-1 basis-24">
                <p className="font-medium wrap-anywhere">
                  <bdi>{output.name}</bdi>
                </p>
                <p className="text-sm text-muted-foreground">
                  <bdi>{formatSize(output.size)}</bdi>
                </p>
              </div>
              {download ? (
                <Button
                  className="min-h-11 sm:min-h-0"
                  onClick={() => downloadBlob(download, output.name)}
                >
                  <Download aria-hidden="true" data-icon="inline-start" />
                  {messages.saveIso}
                </Button>
              ) : (
                <Button
                  className="min-h-11 sm:min-h-0"
                  disabled={converting}
                  onClick={() => void convert(output)}
                >
                  {converting ? (
                    <Spinner aria-hidden="true" />
                  ) : (
                    <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
                  )}
                  {converting ? messages.converting : messages.convert}
                </Button>
              )}
              {converting && (
                <Button
                  variant="outline"
                  className="min-h-11 sm:min-h-0"
                  onClick={cancelConversion}
                >
                  {messages.cancel}
                </Button>
              )}
            </div>
            {conversion?.state === "saved" && (
              <p role="status" className="flex items-center gap-2 text-sm">
                <Check aria-hidden="true" className="size-4" />
                {messages.written}
              </p>
            )}
            {output.hasOtherTracks && messages.audioOmitted && (
              <p className="text-sm text-muted-foreground">
                {messages.audioOmitted}
              </p>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
