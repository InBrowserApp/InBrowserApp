import { useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  ChevronDown,
  Download,
  File,
  Film,
  ImageIcon,
  LoaderCircle,
  Upload,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./messages"
import { exportDrawing, SCALES, type ExportKind } from "./export"
import { blankProject, exampleProject, type Project } from "./project"

const FORMATS = [
  ["framePng", ImageIcon],
  ["spriteSheet", ImageIcon],
  ["gif", Film],
  ["apng", Film],
] as const

export function ProjectActions({
  project,
  index,
  error,
  messages: m,
  onProject,
  onOpen,
}: {
  project: Project
  index: number
  error: string
  messages: Messages
  onProject: (next: Project) => void
  onOpen: (file: File) => void
}) {
  const source = useRef<HTMLInputElement>(null)
  const [scale, setScale] = useState<number>(1)
  const [exportStatus, setExportStatus] = useState<
    "idle" | "exporting" | "failed"
  >("idle")
  const busy = exportStatus === "exporting"

  async function saveImage(kind: ExportKind) {
    setExportStatus("exporting")
    try {
      const { blob, name } = await exportDrawing(project, scale, index, kind)
      downloadBlob(blob, name)
      setExportStatus("idle")
    } catch {
      setExportStatus("failed")
    }
  }

  return (
    <div className="grid gap-2">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={m.projectActions}
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" type="button">
              <File aria-hidden="true" /> {m.project}{" "}
              <ChevronDown aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="max-w-[calc(100vw-2rem)]"
          >
            <DropdownMenuItem onSelect={() => onProject(blankProject(project))}>
              <File aria-hidden="true" />
              {m.newProject}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => onProject(exampleProject())}>
              <ImageIcon aria-hidden="true" />
              {m.example}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => source.current?.click()}>
              <Upload aria-hidden="true" />
              {m.open}
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() =>
                downloadBlob(
                  new Blob([JSON.stringify(project)], {
                    type: "application/json",
                  }),
                  "pixel-art-project.json"
                )
              }
            >
              <Download aria-hidden="true" />
              {m.save}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <input
          ref={source}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            if (file) onOpen(file)
            event.currentTarget.value = ""
          }}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" aria-busy={busy} disabled={busy}>
              {busy ? (
                <LoaderCircle
                  aria-hidden="true"
                  className="motion-safe:animate-spin"
                />
              ) : (
                <Download aria-hidden="true" />
              )}
              {m.export} <ChevronDown aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="max-w-[calc(100vw-2rem)]"
          >
            {FORMATS.map(([format, Icon]) => (
              <DropdownMenuItem
                key={format}
                disabled={
                  (format === "gif" || format === "apng") &&
                  project.frames.length < 2
                }
                onSelect={() => {
                  void saveImage(format)
                }}
              >
                <Icon aria-hidden="true" /> {m[format]}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <label className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          {m.scale}
          <select
            className="h-9 rounded-md border bg-background px-1.5 text-sm text-foreground focus-visible:outline-ring"
            value={scale}
            onChange={(event) => setScale(Number(event.currentTarget.value))}
          >
            {SCALES.map((value) => (
              <option key={value} value={value}>
                {value}×
              </option>
            ))}
          </select>
        </label>
      </div>
      {(error || exportStatus === "failed") && (
        <p role="alert" className="text-sm text-destructive">
          {error || m.exportError}
        </p>
      )}
    </div>
  )
}
