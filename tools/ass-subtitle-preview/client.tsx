import { useEffect, useRef, useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Captions, CaseSensitive, X } from "@workspace/ui/icons"
import exampleVideo from "./assets/meadow.mp4?url&no-inline"
import exampleSubtitles from "./assets/meadow.ass?raw"
import { FileField } from "./file-field"
import { Player } from "./player"
import type { Messages } from "./types"

const encodings = [
  "UTF-8",
  "UTF-16LE",
  "UTF-16BE",
  "Windows-1250",
  "Windows-1251",
  "Windows-1252",
  "Shift_JIS",
  "GB18030",
  "Big5",
  "EUC-KR",
]

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [video, setVideo] = useState<File | null>(null)
  const [subtitles, setSubtitles] = useState<File | null>(null)
  const [fontFiles, setFontFiles] = useState<File[]>([])
  const [encoding, setEncoding] = useState("auto")
  const [exampleStatus, setExampleStatus] = useState<"loading" | "error">()
  const [dragging, setDragging] = useState(false)
  const dragDepth = useRef(0)
  const fontInput = useRef<HTMLInputElement>(null)
  const exampleRequest = useRef<AbortController | null>(null)

  useEffect(() => () => exampleRequest.current?.abort(), [])

  function abortExample() {
    exampleRequest.current?.abort()
    setExampleStatus(undefined)
  }

  function choose(kind: "video" | "subtitles", file: File) {
    abortExample()
    if (kind === "video") setVideo(file)
    else setSubtitles(file)
  }

  function appendFonts(added: File[]) {
    setFontFiles((current) => {
      const files = new Map(current.map((file) => [file.name, file]))
      for (const file of added) files.set(file.name, file)
      return [...files.values()]
    })
  }

  function dropFiles(files: FileList) {
    const values = Array.from(files)
    const nextVideo = values.find(
      (file) =>
        file.type.startsWith("video/") ||
        /\.(mp4|m4v|mov|webm|mkv|ogg|ogv|avi)$/i.test(file.name)
    )
    const nextSubtitles = values.find((file) => /\.(ass|ssa)$/i.test(file.name))
    const nextFonts = values.filter((file) =>
      /\.(ttf|otf|woff2?)$/i.test(file.name)
    )
    if (nextVideo) choose("video", nextVideo)
    if (nextSubtitles) choose("subtitles", nextSubtitles)
    if (nextFonts.length) appendFonts(nextFonts)
  }

  async function openExample() {
    const controller = new AbortController()
    exampleRequest.current = controller
    setExampleStatus("loading")
    try {
      const response = await fetch(exampleVideo, { signal: controller.signal })
      if (!response.ok) throw new Error("Example video unavailable")
      const blob = await response.blob()
      if (controller.signal.aborted) return
      setEncoding("auto")
      setVideo(new File([blob], "meadow.mp4", { type: "video/mp4" }))
      setSubtitles(new File([exampleSubtitles], "meadow.ass"))
      setExampleStatus(undefined)
    } catch {
      if (!controller.signal.aborted) setExampleStatus("error")
    }
  }

  return (
    <section
      data-tool="ass-subtitle-preview"
      className="relative min-w-0 overflow-hidden rounded-xl border bg-background"
      onDragEnter={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        dragDepth.current += 1
        setDragging(true)
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1)
        if (!dragDepth.current) setDragging(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        dragDepth.current = 0
        setDragging(false)
        dropFiles(event.dataTransfer.files)
      }}
    >
      <div className="grid gap-2 border-b p-3 sm:grid-cols-2">
        <FileField
          label={m.video}
          open={m.chooseVideo}
          replace={m.replaceVideo}
          file={video}
          accept="video/*,.mkv,.ogv,.webm"
          onFile={(file) => choose("video", file)}
        />
        <FileField
          label={m.subtitles}
          open={m.chooseSubtitles}
          replace={m.replaceSubtitles}
          file={subtitles}
          accept=".ass,.ssa"
          onFile={(file) => choose("subtitles", file)}
        />
      </div>
      {(subtitles || fontFiles.length > 0) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b p-3">
          <label className="flex flex-wrap items-center gap-2 text-sm">
            {m.encoding}
            <select
              className="h-8 rounded-md border bg-background px-2 text-sm"
              value={encoding}
              onChange={(event) => setEncoding(event.target.value)}
            >
              <option value="auto">{m.auto}</option>
              {encodings.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fontInput.current?.click()}
          >
            <CaseSensitive data-icon="inline-start" aria-hidden="true" />
            {m.fontFiles}
          </Button>
          {fontFiles.length > 0 && (
            <div className="flex items-center gap-1">
              <span
                title={fontFiles.map(({ name }) => name).join("\n")}
                className="text-xs text-muted-foreground"
              >
                {m.fontCount.replace(
                  "{count}",
                  new Intl.NumberFormat(lang).format(fontFiles.length)
                )}
              </span>
              <DocumentIconButton
                label={m.removeFonts}
                onClick={() => setFontFiles([])}
              >
                <X aria-hidden="true" />
              </DocumentIconButton>
            </div>
          )}
          <input
            ref={fontInput}
            type="file"
            aria-label={m.fontFiles}
            accept=".ttf,.otf,.woff,.woff2"
            multiple
            hidden
            onChange={(event) => {
              appendFonts(Array.from(event.target.files ?? []))
              event.target.value = ""
            }}
          />
        </div>
      )}
      {video ? (
        <Player
          video={video}
          subtitles={subtitles}
          fontFiles={fontFiles}
          encoding={encoding}
          messages={m}
        />
      ) : (
        <Empty className="min-h-64">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Captions aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{m.dropVideo}</EmptyTitle>
            {!subtitles && (
              <p className="text-sm text-muted-foreground">{m.dropSubtitles}</p>
            )}
            <EmptyDescription>{m.privacy}</EmptyDescription>
          </EmptyHeader>
          <Button
            type="button"
            variant="outline"
            onClick={openExample}
            disabled={exampleStatus === "loading"}
          >
            {exampleStatus === "loading" && <Spinner aria-hidden="true" />}
            {exampleStatus === "loading" ? m.loadingExample : m.example}
          </Button>
          {exampleStatus === "error" && (
            <Alert variant="destructive">
              <AlertDescription>{m.exampleError}</AlertDescription>
            </Alert>
          )}
        </Empty>
      )}
      {dragging && (
        <div
          role="status"
          className="pointer-events-none absolute inset-0 z-20 grid place-items-center border-2 border-dashed border-primary bg-background/95 p-4 text-center"
        >
          {m.dropFiles}
        </div>
      )}
    </section>
  )
}
