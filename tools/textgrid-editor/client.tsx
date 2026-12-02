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
  Plus,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { readRecording, type Recording } from "./audio"
import { decodeTextGrid, formatTextGrid } from "./core/textgrid"
import { example, makeTier, type TextGrid, type Tier } from "./core/tiers"
import TierEditor from "./tier-editor"
import Timeline from "./timeline"

import type english from "./messages/en.json"

type Project = {
  grid: TextGrid
  kind: "example" | "blank" | "annotation"
  source?: string
}
type Session = {
  project?: Project
  audio?: Recording
  active: number
  cursor: number
  revision: number
}
type FileKind = "audio" | "grid"

function emptyProject(duration: number, tierName: string): Project {
  const grid: TextGrid = { start: 0, end: duration, tiers: [] }
  return {
    grid: { ...grid, tiers: [makeTier(grid, "interval", tierName)] },
    kind: "blank",
  }
}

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
  const [{ project, audio, active, cursor, revision }, setSession] =
    useState<Session>({ active: 0, cursor: 0, revision: 0 })
  const [status, setStatus] = useState<
    Partial<Record<FileKind, "reading" | "error">>
  >({})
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
        setSession((current) => {
          const { project } = current
          const revision = current.revision + 1
          if (project?.kind === "annotation") {
            return { ...current, audio: recording, revision }
          }
          return {
            project: emptyProject(recording.duration, m.intervalTier),
            audio: recording,
            active: 0,
            cursor: 0,
            revision,
          }
        })
      } else {
        const imported = decodeTextGrid(await file.arrayBuffer())
        if (request !== requests.current[kind]) return
        setSession((current) => ({
          ...current,
          project: { grid: imported, kind: "annotation", source: file.name },
          active: 0,
          cursor: imported.start,
          revision: current.revision + 1,
        }))
      }
      setStatus((current) => ({ ...current, [kind]: undefined }))
    } catch {
      if (request === requests.current[kind])
        setStatus((current) => ({ ...current, [kind]: "error" }))
    }
  }

  function startProject() {
    requests.current.audio += 1
    requests.current.grid += 1
    setStatus({})
    const project: Project = audio
      ? emptyProject(audio.duration, m.intervalTier)
      : { grid: example, kind: "example" }
    setSession((current) => ({
      project,
      audio,
      active: 0,
      cursor: project.grid.start,
      revision: current.revision + 1,
    }))
  }

  function editTiers(tiers: Tier[], selected?: number) {
    setSession((current) =>
      current.revision === revision && current.project
        ? {
            ...current,
            active: selected ?? current.active,
            project: {
              ...current.project,
              kind:
                current.project.kind === "blank"
                  ? "annotation"
                  : current.project.kind,
              grid: { ...current.project.grid, tiers },
            },
          }
        : current
    )
  }

  function selectTier(index: number) {
    setSession((current) =>
      current.revision === revision ? { ...current, active: index } : current
    )
  }

  function moveCursor(time: number) {
    setSession((current) =>
      current.revision === revision ? { ...current, cursor: time } : current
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
            onClick={startProject}
          >
            {audio ? (
              <Plus aria-hidden="true" data-icon="inline-start" />
            ) : (
              <FlaskConical aria-hidden="true" data-icon="inline-start" />
            )}
            {audio ? m.newGrid : m.tryExample}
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
              key={revision}
              grid={grid}
              tier={tier}
              audio={audio}
              cursor={cursor}
              onMove={moveCursor}
              formatTime={formatTime}
              messages={m}
            />
            <TierEditor
              grid={grid}
              active={active}
              cursor={cursor}
              onSelect={selectTier}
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
