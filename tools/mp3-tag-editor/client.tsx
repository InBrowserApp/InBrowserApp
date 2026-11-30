import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Download,
  FileMusic,
  LoaderCircle,
  TriangleAlert,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { CoverEditor } from "./cover-editor"
import { fieldNames } from "./mp3-fields"
import type englishMessages from "./messages/en.json"
import type { Mp3 } from "./mp3"

type Messages = typeof englishMessages
type Track = { id: number; name: string; data: Mp3 }

function Editor({ track, messages: m }: { track: Track; messages: Messages }) {
  const { data, name } = track
  const id = useId()
  const [fields, setFields] = useState(data.fields)
  const [cover, setCover] = useState<Blob | null>()
  const [coverPending, setCoverPending] = useState(false)
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle"
  )

  async function save() {
    setStatus("saving")
    try {
      const output = await data.save(fields, cover)
      downloadBlob(output, `${name.replace(/\.[^.]+$/, "")}-edited.mp3`)
      setStatus("saved")
    } catch {
      setStatus("error")
    }
  }

  const saving = status === "saving"
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.42fr)]">
          <section
            aria-labelledby={id + "-title"}
            className="grid content-start gap-3"
          >
            <h2 id={id + "-title"} className="text-sm font-semibold">
              {m.tags}
            </h2>
            <div className="grid gap-3 min-[360px]:grid-cols-2">
              {fieldNames.map((field) => (
                <div
                  key={field}
                  className={
                    field === "title"
                      ? "grid min-w-0 gap-1.5 min-[360px]:col-span-2"
                      : "grid min-w-0 gap-1.5"
                  }
                >
                  <Label htmlFor={id + "-" + field}>{m[field]}</Label>
                  <Input
                    id={id + "-" + field}
                    name={field}
                    autoComplete="off"
                    dir="auto"
                    value={fields[field]}
                    className="min-h-11"
                    onChange={(event) =>
                      setFields({
                        ...fields,
                        [field]: event.currentTarget.value,
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </section>
          <CoverEditor
            cover={cover === undefined ? data.cover : cover}
            messages={m}
            onChange={setCover}
            pending={coverPending}
            onPendingChange={setCoverPending}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t pt-4">
          <Button
            type="button"
            className="min-h-11 w-full sm:w-auto"
            disabled={saving || coverPending}
            onClick={() => void save()}
          >
            {saving ? (
              <LoaderCircle
                aria-hidden="true"
                data-icon="inline-start"
                className="motion-safe:animate-spin"
              />
            ) : (
              <Download aria-hidden="true" data-icon="inline-start" />
            )}
            {saving ? m.saving : m.download}
          </Button>
          <span
            role="status"
            className={
              status === "saved" ? "text-sm text-muted-foreground" : "sr-only"
            }
          >
            {status === "saved" ? m.saved : null}
          </span>
        </div>
        {status === "error" && (
          <Alert variant="destructive">
            <TriangleAlert aria-hidden="true" />
            <AlertDescription>{m.saveError}</AlertDescription>
          </Alert>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export default function Mp3TagEditor({ messages: m }: { messages: Messages }) {
  const request = useRef(0)
  const [track, setTrack] = useState<Track>()
  const [status, setStatus] = useState<"idle" | "reading" | "error">("idle")
  useEffect(
    () => () => {
      request.current++
    },
    []
  )

  async function open(file: File) {
    const current = ++request.current
    setStatus("reading")
    try {
      const { readMp3 } = await import("./mp3")
      const data = await readMp3(file)
      if (current !== request.current) return
      setTrack({ id: current, name: file.name, data })
      setStatus("idle")
    } catch {
      if (current === request.current) setStatus("error")
    }
  }

  const reading = status === "reading"
  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(track) || undefined}
    >
      <FileDropPicker
        name={track?.name ?? ""}
        accept=".mp3,audio/mpeg"
        formats="MP3"
        icon={FileMusic}
        labels={m}
        onFile={(file) => void open(file)}
      />
      <div
        role="status"
        className={reading ? "flex items-center gap-2 text-sm" : "sr-only"}
      >
        {reading && (
          <>
            <LoaderCircle
              className="size-4 shrink-0 motion-safe:animate-spin"
              aria-hidden="true"
            />
            {m.reading}
          </>
        )}
      </div>
      {status === "error" && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.readError}</AlertDescription>
        </Alert>
      )}
      {track && <Editor key={track.id} track={track} messages={m} />}
    </div>
  )
}
