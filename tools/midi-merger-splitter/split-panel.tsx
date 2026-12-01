import { useRef, useState } from "react"
import { zipSync } from "fflate"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileArchive, FileMusic } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { MidiFileError, readMidi, splitMidi, type MidiPart } from "./core/midi"
import { splitExample } from "./example"

import type english from "./messages/en.json"

type Result = { parts: MidiPart[]; byChannel: boolean }
type State = {
  name: string
  result?: Result
  error?: "unreadable" | "timingRange"
}

export default function SplitPanel({
  messages: m,
}: {
  messages: typeof english
}) {
  const [selection, setSelection] = useState<State>()
  const [exportError, setExportError] = useState(false)
  const request = useRef(0)
  const result = selection?.result

  async function open(file: File) {
    const id = ++request.current
    const name = file.name
    setSelection({ name })
    setExportError(false)
    try {
      const bytes = await file.arrayBuffer()
      if (id !== request.current) return
      const data = readMidi(new Uint8Array(bytes))
      const parts = splitMidi(data)
      setSelection({ name, result: { parts, byChannel: data.format === 0 } })
    } catch (error) {
      if (id === request.current)
        setSelection({
          name,
          error: error instanceof MidiFileError ? error.code : "unreadable",
        })
    }
  }

  const base =
    selection?.name.replace(/\.(mid|midi)$/i, "").replace(/[/\\]/g, "_") ||
    "midi"
  const partFilename = (part: MidiPart) =>
    `${base}-${result?.byChannel ? "channel" : "track"}-${part.number}.mid`

  function downloadZip(parts: MidiPart[]) {
    setExportError(false)
    try {
      const files = Object.fromEntries(
        parts.map((part) => [partFilename(part), part.bytes])
      )
      downloadBlob(
        new Blob([new Uint8Array(zipSync(files, { level: 0 }))], {
          type: "application/zip",
        }),
        `${base}-parts.zip`
      )
    } catch {
      setExportError(true)
    }
  }

  return (
    <div className="space-y-3">
      <FileDropPicker
        name={selection?.name ?? ""}
        accept=".mid,.midi,audio/midi,audio/x-midi"
        formats=".mid · .midi"
        icon={FileMusic}
        labels={m}
        onFile={(file) => void open(file)}
        example={{
          label: m.splitExample,
          onClick: () => void open(splitExample()),
        }}
      />
      {selection && !result && (
        <p
          role={selection.error ? "alert" : "status"}
          className={
            selection.error
              ? "text-sm text-destructive"
              : "text-sm text-muted-foreground"
          }
        >
          {selection.error ? m[selection.error] : m.reading}
        </p>
      )}
      {result && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-3">
            {result.parts.length ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-medium">
                    {result.byChannel ? m.byChannel : m.byTrack}
                  </h2>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-auto min-h-9 whitespace-normal"
                    onClick={() => downloadZip(result.parts)}
                  >
                    <FileArchive aria-hidden="true" data-icon="inline-start" />
                    {m.zip}
                  </Button>
                </div>
                <ul className="divide-y rounded-lg border">
                  {result.parts.map((part) => {
                    const label = (
                      result.byChannel ? m.channel : m.track
                    ).replace("{number}", String(part.number))
                    return (
                      <li
                        key={part.number}
                        className="flex min-w-0 flex-wrap items-center justify-between gap-2 p-3 text-sm"
                      >
                        <p className="min-w-0 wrap-anywhere">
                          {label}
                          {part.name && (
                            <>
                              {" "}
                              <span aria-hidden="true">·</span>{" "}
                              <bdi>{part.name}</bdi>
                            </>
                          )}
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-auto min-h-9 whitespace-normal"
                          aria-label={`${m.download} ${label}`}
                          onClick={() =>
                            downloadBlob(
                              new Blob([part.bytes], { type: "audio/midi" }),
                              partFilename(part)
                            )
                          }
                        >
                          <Download
                            aria-hidden="true"
                            data-icon="inline-start"
                          />
                          {m.download}
                        </Button>
                      </li>
                    )
                  })}
                </ul>
                {exportError && (
                  <p role="alert" className="text-sm text-destructive">
                    {m.exportError}
                  </p>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.noParts}</p>
            )}
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
