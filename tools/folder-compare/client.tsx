import { useId, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowLeftRight, Folder, LoaderCircle } from "@workspace/ui/icons"

import { compareFolders, type FileChange } from "./core/compare"
import type EnglishMessages from "./messages/en.json"
import FolderChanges from "./results"

type Messages = typeof EnglishMessages
type FolderSelection = { name: string; files: File[] }
const sides = ["baseline", "current"] as const
type Side = (typeof sides)[number]

function FolderPicker({
  label,
  messages,
  language,
  folder,
  busy,
  onPick,
}: {
  label: string
  messages: Messages
  language: string
  folder: FolderSelection | undefined
  busy: boolean
  onPick: (files: File[]) => void
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-muted/25 p-4">
      <div className="flex items-center gap-2 font-medium" id={id}>
        <Folder
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        {label}
      </div>
      {folder && (
        <div id={`${id}-selection`} className="grid gap-1 text-sm">
          <p className="font-medium wrap-anywhere">
            <bdi>{folder.name}</bdi>
          </p>
          <p className="text-muted-foreground">
            {messages.fileCount.replace(
              "{count}",
              folder.files.length.toLocaleString(language)
            )}
          </p>
        </div>
      )}
      <input
        ref={input}
        type="file"
        {...{ webkitdirectory: "" }}
        hidden
        disabled={busy}
        aria-labelledby={id}
        onChange={(event) => {
          onPick(Array.from(event.currentTarget.files ?? []))
          event.currentTarget.value = ""
        }}
      />
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="h-auto min-h-9 max-w-full justify-self-start py-2 whitespace-normal"
        disabled={busy}
        aria-labelledby={`${id} ${id}-action`}
        aria-describedby={folder ? `${id}-selection` : undefined}
        onClick={() => input.current?.click()}
      >
        <span id={`${id}-action`}>
          {folder ? messages.changeFolder : messages.chooseFolder}
        </span>
      </Button>
    </div>
  )
}

export default function FolderCompare({
  language,
  messages,
}: {
  language: string
  messages: Messages
}) {
  const [folders, setFolders] = useState<
    Partial<Record<Side, FolderSelection>>
  >({})
  const [comparison, setComparison] = useState<
    FileChange[] | AbortController | null
  >(null)
  const [error, setError] = useState("")
  const { baseline, current } = folders
  const pending = comparison instanceof AbortController ? comparison : null
  const changes = Array.isArray(comparison) ? comparison : null

  function pickFolder(side: Side, files: File[]) {
    const path = files[0]?.webkitRelativePath ?? ""
    const separator = path.indexOf("/")
    if (separator < 0) {
      setError(messages.folderError)
      return
    }
    setFolders((previous) => ({
      ...previous,
      [side]: { name: path.slice(0, separator), files },
    }))
    setComparison(null)
    setError("")
  }

  async function compare() {
    if (!baseline || !current) return
    const controller = new AbortController()
    const { signal } = controller
    setComparison(controller)
    setError("")
    try {
      const result = await compareFolders(baseline.files, current.files, signal)
      if (!signal.aborted) setComparison(result)
    } catch {
      if (!signal.aborted) {
        setComparison(null)
        setError(messages.readError)
      }
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {sides.map((side) => (
              <FolderPicker
                key={side}
                label={messages[side]}
                messages={messages}
                language={language}
                folder={folders[side]}
                busy={pending !== null}
                onPick={(files) => pickFolder(side, files)}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="lg"
              className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
              disabled={Boolean(pending) || !baseline || !current}
              onClick={compare}
            >
              {pending ? (
                <LoaderCircle
                  className="motion-safe:animate-spin"
                  data-icon="inline-start"
                  aria-hidden="true"
                />
              ) : (
                <ArrowLeftRight data-icon="inline-start" aria-hidden="true" />
              )}
              {messages.compare}
            </Button>
            {pending && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => {
                  pending.abort()
                  setComparison(null)
                }}
              >
                {messages.cancel}
              </Button>
            )}
            <p
              role="status"
              className="text-sm text-muted-foreground empty:hidden"
            >
              {pending && messages.comparing}
              {changes &&
                (changes.length ? (
                  <span className="sr-only">{messages.results}</span>
                ) : (
                  messages.noChanges
                ))}
            </p>
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
      {changes && changes.length > 0 && (
        <FolderChanges
          changes={changes}
          language={language}
          messages={messages}
        />
      )}
    </div>
  )
}
