import { useMemo, useRef, useState, type ReactNode } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  AudioLines,
  Download,
  FileText,
  FlaskConical,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readRecording, type Recording } from "./audio"
import { decodeTextGrid, formatTextGrid } from "./core/textgrid"
import { example, makeTier, type TextGrid, type Tier } from "./core/tiers"
import TierEditor from "./tier-editor"
import Timeline from "./timeline"

import type english from "./messages/en.json"

type Project = { grid: TextGrid; source?: string }
type FileKind = "audio" | "grid"

function FileButton({
  label,
  icon,
  accept,
  onFile,
}: {
  label: string
  icon: ReactNode
  accept: string
  onFile: (file: File) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="h-auto min-h-10 whitespace-normal"
        onClick={() => input.current?.click()}
      >
        {icon}
        {label}
      </Button>
      <input
        ref={input}
        hidden
        type="file"
        accept={accept}
        aria-label={label}
        onChange={(event) => {
          const { files } = event.currentTarget
          if (files?.[0]) onFile(files[0])
          event.currentTarget.value = ""
        }}
      />
    </>
  )
}

export default function TextGridEditor({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof english
}) {
  const requests = useRef({ audio: 0, grid: 0 })
  const [project, setProject] = useState<Project>()
  const [audio, setAudio] = useState<Recording>()
  const [status, setStatus] = useState<
    Partial<Record<FileKind, "reading" | "error">>
  >({})
  const [active, setActive] = useState(0)
  const [cursor, setCursor] = useState(0)
  const formatTime = useMemo(
    () =>
      new Intl.NumberFormat(lang, {
        maximumFractionDigits: 6,
        useGrouping: false,
      }).format,
    [lang]
  )
  const grid = project?.grid
  const tier = grid?.tiers[active]

  async function open(kind: FileKind, file: File) {
    const request = ++requests.current[kind]
    setStatus((current) => ({ ...current, [kind]: "reading" }))
    try {
      if (kind === "audio") {
        const recording = await readRecording(file)
        if (request !== requests.current[kind]) return
        setAudio(recording)
        const blank: TextGrid = { start: 0, end: recording.duration, tiers: [] }
        setProject(
          (current) =>
            current ?? {
              grid: {
                ...blank,
                tiers: [makeTier(blank, "interval", m.intervalTier)],
              },
            }
        )
      } else {
        const imported = decodeTextGrid(await file.arrayBuffer())
        if (request !== requests.current[kind]) return
        setProject({ grid: imported, source: file.name })
        setActive(0)
        setCursor(imported.start)
      }
      setStatus((current) => ({ ...current, [kind]: undefined }))
    } catch {
      if (request === requests.current[kind])
        setStatus((current) => ({ ...current, [kind]: "error" }))
    }
  }

  function loadExample() {
    requests.current.audio += 1
    requests.current.grid += 1
    setProject({ grid: example })
    setAudio(undefined)
    setStatus({})
    setActive(0)
    setCursor(example.start)
  }

  function editTiers(tiers: Tier[]) {
    setProject(
      (current) => current && { ...current, grid: { ...current.grid, tiers } }
    )
  }

  function download() {
    if (!grid) return
    const name = (project?.source ?? audio?.file.name ?? "annotations").replace(
      /\.[^.]+$/,
      ""
    )
    downloadBlob(
      new Blob([formatTextGrid(grid)], { type: "text/plain;charset=utf-8" }),
      `${name}.TextGrid`
    )
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="min-w-0 gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <FileButton
            label={m.openAudio}
            icon={<AudioLines aria-hidden="true" data-icon="inline-start" />}
            accept="audio/*,.wav,.mp3,.m4a,.flac,.ogg,.oga,.aac,.opus,.webm"
            onFile={(file) => void open("audio", file)}
          />
          <FileButton
            label={m.openGrid}
            icon={<FileText aria-hidden="true" data-icon="inline-start" />}
            accept=".TextGrid,.txt"
            onFile={(file) => void open("grid", file)}
          />
          <Button
            type="button"
            variant="ghost"
            className="h-auto min-h-10 whitespace-normal"
            onClick={loadExample}
          >
            <FlaskConical aria-hidden="true" data-icon="inline-start" />
            {m.tryExample}
          </Button>
          {grid && (
            <Button
              type="button"
              className="ms-auto h-auto min-h-10 whitespace-normal max-sm:ms-0"
              onClick={download}
            >
              <Download aria-hidden="true" data-icon="inline-start" />
              {m.download}
            </Button>
          )}
        </div>
        {(status.audio === "reading" || status.grid === "reading") && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.loading}
          </p>
        )}
        {status.audio === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {m.audioError}
          </p>
        )}
        {status.grid === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {m.gridError}
          </p>
        )}
        {grid ? (
          <>
            {project?.source && (
              <p
                title={project.source}
                dir="auto"
                className="truncate text-xs text-muted-foreground"
              >
                {project.source}
              </p>
            )}
            <Timeline
              grid={grid}
              tier={tier}
              audio={audio}
              cursor={cursor}
              onMove={setCursor}
              formatTime={formatTime}
              messages={m}
            />
            <TierEditor
              grid={grid}
              active={active}
              cursor={cursor}
              onSelect={setActive}
              onEdit={editTiers}
              formatTime={formatTime}
              messages={m}
            />
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
