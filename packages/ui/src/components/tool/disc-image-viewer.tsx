import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Disc3, Download, File as FileIcon, Folder } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import { useId, useRef, useState } from "react"

import type {
  DiscEntry,
  DiscFile,
  DiscFolder,
  DiscVolume,
} from "@workspace/disc-image"
export type DiscViewerMessages = {
  chooseFile: string
  dropFiles: string
  replaceFiles: string
  working: string
  discContents: string
  root: string
  empty: string
  download: string
  unsupportedFile: string
  addFiles?: string
}

type InputIssue = { message: string; addFiles?: boolean }

type Location = {
  volume: DiscVolume
  path: DiscFolder[]
  entries: DiscEntry[]
}

type BrowserState = {
  files: File[]
  location?: Location
  reading?: boolean
  issue?: InputIssue
}

export function DiscImageViewer({
  messages,
  lang,
  accept,
  icon = Disc3,
  loadFiles,
  errorMessage,
  resumeSelection,
}: {
  messages: DiscViewerMessages
  lang: string
  accept: string
  icon?: typeof Disc3
  loadFiles: (files: File[]) => Promise<DiscVolume>
  errorMessage: (error: unknown, selection?: readonly File[]) => InputIssue
  resumeSelection?: (current: File[], incoming: File[]) => File[]
}) {
  const [browser, setBrowser] = useState<BrowserState>({ files: [] })
  const [downloading, setDownloading] = useState<DiscFile>()
  const [downloadError, setDownloadError] = useState<string>()
  const activeImage = useRef({ read: 0 })
  const breadcrumb = useRef<HTMLElement>(null)
  const fileListId = useId()
  const { files, location, reading, issue } = browser
  const error = issue?.message ?? downloadError
  const formats = accept.split(",")
  const formatSize = fileSizeFormatter(lang)
  const collator = new Intl.Collator(lang, { numeric: true })

  async function readLocation(volume: DiscVolume, path: DiscFolder[]) {
    const entries = await path.at(-1)!.list()
    entries.sort((left, right) => {
      if (left.kind !== right.kind) return left.kind === "folder" ? -1 : 1
      return collator.compare(left.name, right.name)
    })
    return { volume, path, entries }
  }

  async function showLocation(
    files: File[],
    read: () => Promise<Location>,
    previous?: Location
  ) {
    const image = activeImage.current
    const request = ++image.read
    setBrowser({ files, location: previous, reading: true })
    let result: BrowserState
    try {
      result = { files, location: await read() }
    } catch (error) {
      result = {
        files,
        location: previous,
        issue: errorMessage(error, previous ? undefined : files),
      }
    }
    if (activeImage.current === image && image.read === request)
      setBrowser(result)
  }

  function selectFiles(incoming: File[]) {
    if (
      incoming.some(
        (file) => !formats.some((ext) => file.name.toLowerCase().endsWith(ext))
      )
    ) {
      return setBrowser((current) => ({
        ...current,
        issue: { ...current.issue, message: messages.unsupportedFile },
      }))
    }
    activeImage.current = { read: 0 }
    setDownloading(undefined)
    setDownloadError(undefined)
    const next =
      issue?.addFiles && resumeSelection
        ? resumeSelection(files, incoming)
        : incoming
    void showLocation(next, async () => {
      const volume = await loadFiles(next)
      return readLocation(volume, [volume.root])
    })
  }

  function navigate(from: Location, path: DiscFolder[]) {
    breadcrumb.current?.focus()
    setDownloadError(undefined)
    void showLocation(files, () => readLocation(from.volume, path), from)
  }

  async function save(entry: DiscFile) {
    const image = activeImage.current
    setDownloadError(undefined)
    setDownloading(entry)
    try {
      const blob = await entry.download()
      if (activeImage.current === image) downloadBlob(blob, entry.name)
    } catch (error) {
      if (activeImage.current === image)
        setDownloadError(errorMessage(error).message)
    } finally {
      if (activeImage.current === image) setDownloading(undefined)
    }
  }

  return (
    <div
      className="flex flex-col gap-4"
      data-suppress-language-suggestion={files.length > 0 || undefined}
    >
      <FileDropPicker
        name={files.map(({ name }) => name).join(" · ")}
        compactName
        accept={accept}
        formats={formats.join(", ")}
        icon={icon}
        labels={{
          chooseFile: messages.chooseFile,
          changeFile:
            (issue?.addFiles && messages.addFiles) || messages.replaceFiles,
          dropHint: messages.dropFiles,
        }}
        {...(resumeSelection
          ? { onFiles: selectFiles }
          : { onFile: (file: File) => selectFiles([file]) })}
      />
      {reading && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <Spinner aria-hidden="true" />
          {messages.working}
        </p>
      )}
      {error && (
        <Alert variant={issue?.addFiles ? "default" : "destructive"}>
          <AlertDescription className="min-w-0 text-start wrap-anywhere">
            {error}
          </AlertDescription>
        </Alert>
      )}
      {location && (
        <ToolPanelCard>
          <ToolPanelCardContent className="min-w-0 gap-3" aria-busy={reading}>
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-base font-semibold">
                {messages.discContents}
              </h2>
              {location.volume.label && (
                <p className="text-sm wrap-anywhere text-muted-foreground">
                  <bdi>{location.volume.label}</bdi>
                </p>
              )}
            </div>
            <nav
              ref={breadcrumb}
              tabIndex={-1}
              aria-label={messages.discContents}
              className="rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ol className="flex flex-wrap items-center gap-1 text-sm">
                {location.path.map((folder, index) => {
                  const name = folder.name || messages.root
                  const path = location.path.slice(0, index + 1)
                  return (
                    <li key={index} className="flex min-w-0 items-center gap-1">
                      {index > 0 && <span aria-hidden>/</span>}
                      {index === location.path.length - 1 ? (
                        <span
                          aria-current="location"
                          className="min-w-0 px-2 py-1 font-medium wrap-anywhere"
                        >
                          <bdi>{name}</bdi>
                        </span>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto min-h-11 max-w-full min-w-0 shrink px-2 text-start wrap-anywhere whitespace-normal sm:min-h-7"
                          onClick={() => navigate(location, path)}
                        >
                          <bdi>{name}</bdi>
                        </Button>
                      )}
                    </li>
                  )
                })}
              </ol>
            </nav>
            {location.entries.length === 0 ? (
              <p className="rounded-md border p-4 text-sm text-muted-foreground">
                {messages.empty}
              </p>
            ) : (
              <ul className="divide-y overflow-hidden rounded-md border">
                {location.entries.map((entry, index) => (
                  <li
                    key={index}
                    className="flex min-w-0 items-center gap-2 p-1.5 sm:p-2"
                  >
                    {entry.kind === "folder" ? (
                      <Button
                        variant="ghost"
                        className="h-auto min-h-11 min-w-0 flex-1 justify-start px-2 text-start font-medium wrap-anywhere whitespace-normal sm:min-h-8"
                        onClick={() =>
                          navigate(location, [...location.path, entry])
                        }
                      >
                        <Folder className="text-primary" aria-hidden="true" />
                        <bdi>{entry.name}</bdi>
                      </Button>
                    ) : (
                      <>
                        <FileIcon
                          className="ms-2 size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <p className="min-w-0 flex-1 px-0.5">
                          <bdi
                            className="block text-sm wrap-anywhere"
                            id={`${fileListId}-file-${index}`}
                          >
                            {entry.name}
                          </bdi>
                          <bdi className="block text-xs text-muted-foreground">
                            {formatSize(entry.size)}
                          </bdi>
                        </p>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="min-h-11 min-w-11 shrink-0 px-2 sm:min-h-0"
                          aria-labelledby={`${fileListId}-download-${index} ${fileListId}-file-${index}`}
                          aria-busy={downloading === entry}
                          title={messages.download}
                          disabled={Boolean(downloading)}
                          onClick={() => void save(entry)}
                        >
                          {downloading === entry ? (
                            <Spinner aria-hidden="true" />
                          ) : (
                            <Download aria-hidden="true" />
                          )}
                          <span
                            className="sr-only sm:not-sr-only"
                            id={`${fileListId}-download-${index}`}
                          >
                            {messages.download}
                          </span>
                        </Button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
