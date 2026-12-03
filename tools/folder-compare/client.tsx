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
type Side = "baseline" | "current"
type FolderSelection = { name: string; files: File[] }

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
        <div className="grid gap-1 text-sm">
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
        className="max-w-full justify-self-start whitespace-normal"
        disabled={busy}
        aria-labelledby={`${id} ${id}-action`}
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
  const [changes, setChanges] = useState<FileChange[] | null>(null)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const { baseline, current } = folders

  function pickFolder(side: Side, files: File[]) {
    const path = files[0]?.webkitRelativePath ?? ""
    if (!path.includes("/")) {
      setError(messages.folderError)
      return
    }
    setFolders((previous) => ({
      ...previous,
      [side]: { name: path.slice(0, path.indexOf("/")), files },
    }))
    setChanges(null)
    setError("")
  }

  async function compare() {
    if (!baseline || !current) return
    setBusy(true)
    setChanges(null)
    setError("")
    try {
      setChanges(await compareFolders(baseline.files, current.files))
    } catch {
      setError(messages.readError)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-w-0 gap-4">
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {(["baseline", "current"] as const).map((side) => (
              <FolderPicker
                key={side}
                label={messages[side]}
                messages={messages}
                language={language}
                folder={folders[side]}
                busy={busy}
                onPick={(files) => pickFolder(side, files)}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              size="lg"
              className="max-w-full whitespace-normal"
              disabled={busy || !baseline || !current}
              onClick={compare}
            >
              {busy ? (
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
            <p
              role="status"
              className="text-sm text-muted-foreground empty:hidden"
            >
              {busy && messages.comparing}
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
