import { useEffect, useMemo, useRef, useState } from "react"

import { createZip } from "@workspace/archive/write-zip"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Download,
  FilePenLine,
  LoaderCircle,
  Plus,
  X,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { parseStartNumber, previewRenames } from "./core/rename"
import {
  initialSettings,
  modeRule,
  RenameRuleForm,
  type RenameMessages,
} from "./rule-form"

type Props = Readonly<{ lang: string; messages: RenameMessages }>
type Status = "idle" | "error" | { progress: number }

export default function BatchFileRenamer({ lang, messages }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const picker = useRef<HTMLButtonElement>(null)
  const preview = useRef<HTMLUListElement>(null)
  const focusAfterRemoval = useRef<number | null>(null)
  const active = useRef<AbortController>(null)
  const [files, setFiles] = useState<File[]>([])
  const [settings, setSettings] = useState(initialSettings)
  const [status, setStatus] = useState<Status>("idle")
  const working = typeof status === "object"
  const start = parseStartNumber(settings.start, files.length)
  const invalidStart = settings.mode === "number" && start === null
  const rows = useMemo(
    () =>
      previewRenames(
        files,
        modeRule(settings, start),
        settings.keepExtensions,
        lang
      ),
    [files, settings, start, lang]
  )
  const blocked = rows.some((row) => row.error)
  const canDownload =
    !invalidStart && !blocked && rows.some((row) => row.file.name !== row.name)

  useEffect(() => () => active.current?.abort(), [])
  useEffect(() => {
    const index = focusAfterRemoval.current
    if (index === null) return
    focusAfterRemoval.current = null
    const target = files.length
      ? preview.current?.children[
          Math.min(index, files.length - 1)
        ]?.querySelector<HTMLButtonElement>("button")
      : picker.current
    target?.focus({ preventScroll: files.length > 0 })
  }, [files.length])

  function cancel() {
    active.current?.abort()
    active.current = null
    setStatus("idle")
  }

  async function download() {
    if (active.current || !canDownload) return
    const request = new AbortController()
    active.current = request
    setStatus({ progress: 0 })
    try {
      const blob = await createZip(
        rows.map((row) => ({ path: row.name, file: row.file })),
        0,
        request.signal,
        ({ percent }) => {
          if (active.current === request) setStatus({ progress: percent })
        }
      )
      request.signal.throwIfAborted()
      downloadBlob(blob, "renamed-files.zip")
      setStatus("idle")
    } catch {
      if (!request.signal.aborted) setStatus("error")
    } finally {
      if (active.current === request) active.current = null
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <Card>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              ref={picker}
              type="button"
              className="min-h-11 sm:min-h-0"
              disabled={working}
              onClick={() => input.current?.click()}
            >
              <Plus data-icon="inline-start" />
              {files.length ? messages.addFiles : messages.chooseFiles}
            </Button>
            {files.length > 0 && (
              <Button
                type="button"
                variant="outline"
                className="min-h-11 sm:min-h-0"
                disabled={working}
                onClick={() => {
                  setFiles([])
                  setStatus("idle")
                  picker.current?.focus()
                }}
              >
                {messages.clearFiles}
              </Button>
            )}
            <input
              type="file"
              multiple
              hidden
              disabled={working}
              ref={input}
              onChange={(event) => {
                const added = Array.from(event.currentTarget.files ?? [])
                event.currentTarget.value = ""
                if (!added.length) return
                setFiles((current) => [...current, ...added])
                setStatus("idle")
              }}
            />
          </div>
          <p role="status" className="text-sm text-muted-foreground">
            {files.length > 0
              ? messages.filesSelected.replace(
                  "{count}",
                  files.length.toLocaleString(lang)
                )
              : messages.chooseHelp}
          </p>
        </CardContent>
      </Card>

      {files.length > 0 && (
        <RenameRuleForm
          lang={lang}
          messages={messages}
          settings={settings}
          setSettings={setSettings}
          invalidStart={invalidStart}
          working={working}
        />
      )}

      {files.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FilePenLine className="size-4" aria-hidden="true" />
              {messages.preview}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid min-w-0 gap-3">
            <div
              aria-hidden="true"
              className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2rem] gap-3 px-3 text-sm text-muted-foreground sm:grid"
            >
              <span>{messages.original}</span>
              <span>{messages.renamed}</span>
            </div>
            <ul
              ref={preview}
              className="max-h-96 min-w-0 divide-y overflow-y-auto rounded-lg border"
            >
              {rows.map(({ file, name, error }, index) => (
                <li
                  key={`${file.name}-${file.lastModified}-${index}`}
                  className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2rem] sm:gap-3"
                >
                  <div className="min-w-0 sm:contents">
                    <div className="min-w-0 wrap-anywhere">
                      <span className="block text-xs text-muted-foreground sm:sr-only">
                        {messages.original}
                      </span>
                      <bdi className="font-mono text-sm">{file.name}</bdi>
                    </div>
                    <div className="mt-2 min-w-0 wrap-anywhere sm:mt-0">
                      <span className="block text-xs text-muted-foreground sm:sr-only">
                        {messages.renamed}
                      </span>
                      <bdi className="font-mono text-sm">{name}</bdi>
                      {error && (
                        <p className="text-xs text-destructive">
                          {messages[error]}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button
                    type="button"
                    aria-label={messages.removeFile.replace(
                      "{name}",
                      () => file.name
                    )}
                    title={messages.removeFile.replace(
                      "{name}",
                      () => file.name
                    )}
                    size="icon"
                    variant="ghost"
                    className="size-11 sm:size-8"
                    disabled={working}
                    onClick={() => {
                      focusAfterRemoval.current = index
                      setFiles((current) => {
                        const removal = current.indexOf(file)
                        return current.filter((_, index) => index !== removal)
                      })
                      setStatus("idle")
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
            {blocked && (
              <p className="text-sm text-destructive">
                {messages.resolveNames}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                className="min-h-11 aria-disabled:opacity-50 sm:min-h-0"
                disabled={!canDownload}
                aria-disabled={working || undefined}
                onClick={() => void download()}
              >
                {working ? (
                  <LoaderCircle
                    className="motion-safe:animate-spin"
                    data-icon="inline-start"
                  />
                ) : (
                  <Download data-icon="inline-start" />
                )}
                {working ? messages.packaging : messages.download}
              </Button>
              {working && (
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11 sm:min-h-0"
                  onClick={cancel}
                >
                  {messages.cancel}
                </Button>
              )}
            </div>
            <span role="status" className="sr-only">
              {working && messages.packaging}
            </span>
            {working && (
              <progress
                max={100}
                value={status.progress}
                aria-label={messages.packaging}
                className="h-1.5 w-full overflow-hidden rounded-full bg-muted text-primary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
              />
            )}
            {status === "error" && (
              <p role="alert" className="text-sm text-destructive">
                {messages.downloadError}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
