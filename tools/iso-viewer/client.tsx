import { DiscError, openDiscImage } from "@workspace/disc-image"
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
import type english from "./messages/en.json"

export type Messages = typeof english

type Location = {
  volume: DiscVolume
  path: DiscFolder[]
  entries: DiscEntry[]
}

type BrowserState = {
  filename: string
  location?: Location
  reading?: boolean
  error?: string
}

const accept = ".iso,.isz"

function errorMessage(error: unknown, messages: Messages) {
  return error instanceof DiscError
    ? messages[error.code]
    : messages.operationFailed
}

export default function Client({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [browser, setBrowser] = useState<BrowserState>({ filename: "" })
  const [downloading, setDownloading] = useState<DiscFile>()
  const [downloadError, setDownloadError] = useState<string>()
  const activeImage = useRef({ read: 0 })
  const breadcrumb = useRef<HTMLElement>(null)
  const fileListId = useId()
  const { filename, location, reading } = browser
  const error = browser.error ?? downloadError
  const formatSize = fileSizeFormatter(lang)
  const collator = new Intl.Collator(lang, { numeric: true })

  async function readLocation(volume: DiscVolume, path: DiscFolder[]) {
    const entries = await path.at(-1)!.list()
    entries.sort((left, right) =>
      left.kind === right.kind
        ? collator.compare(left.name, right.name)
        : left.kind === "folder"
          ? -1
          : 1
    )
    return { volume, path, entries }
  }

  async function showLocation(
    filename: string,
    read: () => Promise<Location>,
    previous?: Location
  ) {
    const image = activeImage.current
    const request = ++image.read
    setBrowser({ filename, location: previous, reading: true })
    let result: BrowserState
    try {
      result = { filename, location: await read() }
    } catch (error) {
      result = {
        filename,
        location: previous,
        error: errorMessage(error, messages),
      }
    }
    if (activeImage.current === image && image.read === request)
      setBrowser(result)
  }

  function openFile(file: File) {
    activeImage.current = { read: 0 }
    setDownloading(undefined)
    setDownloadError(undefined)
    if (!/\.(iso|isz)$/i.test(file.name)) {
      setBrowser({ filename: file.name, error: messages.unsupportedFile })
      return
    }
    void showLocation(file.name, async () => {
      const volume = await openDiscImage(file)
      return readLocation(volume, [volume.root])
    })
  }

  function navigate(from: Location, path: DiscFolder[]) {
    breadcrumb.current?.focus()
    setDownloadError(undefined)
    void showLocation(filename, () => readLocation(from.volume, path), from)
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
        setDownloadError(errorMessage(error, messages))
    } finally {
      if (activeImage.current === image) setDownloading(undefined)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <FileDropPicker
        name={filename}
        accept={accept}
        formats=".iso, .isz"
        icon={Disc3}
        labels={{
          chooseFile: messages.chooseFile,
          changeFile: messages.replaceFiles,
          dropHint: messages.dropFiles,
        }}
        onFile={openFile}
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
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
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
                  const current = index === location.path.length - 1
                  return (
                    <li key={index} className="flex min-w-0 items-center gap-1">
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-muted-foreground"
                        >
                          /
                        </span>
                      )}
                      {current ? (
                        <span
                          aria-current="location"
                          className="px-2 py-1 font-medium wrap-anywhere"
                        >
                          <bdi>{name}</bdi>
                        </span>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="min-h-11 min-w-0 px-2 wrap-anywhere whitespace-normal sm:min-h-0"
                          onClick={() =>
                            navigate(
                              location,
                              location.path.slice(0, index + 1)
                            )
                          }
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
                        <div className="min-w-0 flex-1 px-0.5">
                          <p
                            className="text-sm wrap-anywhere"
                            id={`${fileListId}-file-${index}`}
                          >
                            <bdi>{entry.name}</bdi>
                          </p>
                          <p className="text-xs text-muted-foreground">
                            <bdi>{formatSize(entry.size)}</bdi>
                          </p>
                        </div>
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
