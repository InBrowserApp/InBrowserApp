import { useRef, useState } from "react"
import { FileMergePanel } from "@workspace/ui/components/tool/file-merge-panel"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowDown, ArrowUp, Download, FileMusic } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { MidiFileError, readMidi, type MidiSource } from "./core/midi"
import { mergeMidi } from "./core/merge"
import { mergeExamples } from "./example"

import type english from "./messages/en.json"

type Entry = { id: number; name: string; source?: MidiSource | "unreadable" }

export default function MergePanel({
  messages: m,
  lang,
}: {
  messages: typeof english
  lang: string
}) {
  const key = useRef(0)
  const [entries, setEntries] = useState<Entry[]>([])
  const [error, setError] = useState<"timingRange" | "exportError">()
  const sources = entries.flatMap(({ source }) =>
    source && source !== "unreadable" ? [source] : []
  )
  const canMerge = sources.length >= 2 && sources.length === entries.length

  async function readEntry(id: number, file: File) {
    let source: MidiSource | "unreadable"
    try {
      source = readMidi(new Uint8Array(await file.arrayBuffer()))
    } catch {
      source = "unreadable"
    }
    setEntries((previous) =>
      previous.map((item) => (item.id === id ? { ...item, source } : item))
    )
  }

  function add(files: File[]) {
    setError(undefined)
    const pending = files.map((file) => ({ id: key.current++, file }))
    setEntries((previous) => [
      ...previous,
      ...pending.map(({ id, file }) => ({ id, name: file.name })),
    ])
    for (const { id, file } of pending) {
      void readEntry(id, file)
    }
  }

  function remove(id: number) {
    setError(undefined)
    setEntries((previous) => previous.filter((entry) => entry.id !== id))
  }

  function move(index: number, offset: number) {
    setError(undefined)
    setEntries((previous) => {
      const reordered = [...previous]
      const next = index + offset
      ;[reordered[index], reordered[next]] = [
        reordered[next]!,
        reordered[index]!,
      ]
      return reordered
    })
  }

  function download() {
    setError(undefined)
    try {
      const data = mergeMidi(sources)
      downloadBlob(new Blob([data], { type: "audio/midi" }), "merged.mid")
    } catch (error) {
      setError(error instanceof MidiFileError ? "timingRange" : "exportError")
    }
  }

  return (
    <FileMergePanel
      lang={lang}
      accept=".mid,.midi,audio/midi,audio/x-midi"
      formats=".mid · .midi"
      icon={FileMusic}
      messages={m}
      files={entries.map(({ id, name, source }) => ({
        id,
        name,
        count: source === "unreadable" ? source : source?.tracks.length,
      }))}
      onAdd={add}
      onRemove={remove}
      sample={mergeExamples}
      fileActions={(_, index) => (
        <div className="flex shrink-0 gap-0.5">
          {[
            { offset: -1, Icon: ArrowUp, label: m.moveUp },
            { offset: 1, Icon: ArrowDown, label: m.moveDown },
          ].map(({ offset, Icon, label }) => (
            <Button
              key={offset}
              type="button"
              variant="ghost"
              size="icon"
              className="size-9 sm:size-8"
              aria-label={label.replace("{name}", () => entries[index]!.name)}
              disabled={!entries[index + offset]}
              onClick={() => move(index, offset)}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
        </div>
      )}
    >
      {entries.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{m.mergeHelp}</p>
          <Button
            type="button"
            className="h-auto min-h-11 w-full py-2 whitespace-normal sm:w-auto"
            disabled={!canMerge}
            onClick={download}
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.mergeDownload}
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      )}
    </FileMergePanel>
  )
}
