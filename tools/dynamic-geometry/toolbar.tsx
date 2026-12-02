import { useState } from "react"
import {
  ChevronDown,
  Circle,
  Dot,
  Download,
  File,
  FileJson2,
  FileImage,
  FileText,
  Folder,
  Grid2X2,
  Minus,
  MousePointer2,
  MoveUpRight,
  Redo2,
  RefreshCcw,
  Slash,
  Trash2,
  Triangle,
  Undo2,
  Waypoints,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { requirements, type Tool } from "./construction"
import type { ImageFormat } from "./export-page"

export type Messages = typeof import("./messages/en.json")

const primaryTools = {
  move: MousePointer2,
  point: Dot,
  segment: Minus,
  line: Slash,
  ray: MoveUpRight,
  circle: Circle,
  polygon: Triangle,
}

const basicTools = Object.entries(primaryTools) as [
  keyof typeof primaryTools,
  typeof Circle,
][]
const constructions = (Object.keys(requirements) as Tool[]).filter(
  (tool) => !Object.hasOwn(primaryTools, tool)
)

export function ToolPicker({
  messages,
  tool,
  onSelect,
}: {
  messages: Messages
  tool: Tool
  onSelect: (tool: Tool) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 border-b p-2">
      {basicTools.map(([name, Icon]) => (
        <Button
          key={name}
          type="button"
          variant={tool === name ? "secondary" : "ghost"}
          size="sm"
          aria-pressed={tool === name}
          onClick={() => onSelect(name)}
        >
          <Icon />
          {messages[name]}
        </Button>
      ))}
      <label className="inline-flex items-center gap-1 rounded-md px-2">
        <Waypoints className="size-4" aria-hidden="true" />
        <select
          aria-label={messages.construction}
          value={constructions.includes(tool) ? tool : ""}
          className="max-w-48 bg-transparent py-1 text-sm"
          onChange={(event) => onSelect(event.target.value as Tool)}
        >
          <option value="" disabled>
            {messages.construction}
          </option>
          {constructions.map((name) => (
            <option key={name} value={name}>
              {messages[name]}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

function constructionHint(messages: Messages, tool: Tool, inputCount: number) {
  if (tool === "move") return messages.moveHint
  if (tool === "point") return messages.pointHint
  if (tool === "locus")
    return inputCount ? messages.locusOutput : messages.locusDriver
  if (tool === "polygon" && inputCount >= 3) return messages.closePolygon
  const step = requirements[tool][inputCount]
  if (step === "line") return messages.nextLine
  if (step === "segment") return messages.chooseSegment
  if (step === "polygon") return messages.choosePolygon
  if (step === "curve") return messages.nextCurve
  if ((tool === "angle" || tool === "angleBisector") && inputCount === 1) {
    return messages.angleVertex
  }
  return messages.nextPoint
}

export function EditBar({
  messages,
  tool,
  inputCount,
  notice,
  canUndo,
  canRedo,
  canRemove,
  onUndo,
  onRedo,
  onRemove,
}: {
  messages: Messages
  tool: Tool
  inputCount: number
  notice: string
  canUndo: boolean
  canRedo: boolean
  canRemove: boolean
  onUndo: () => void
  onRedo: () => void
  onRemove: () => void
}) {
  const actions = [
    { label: messages.undo, Icon: Undo2, enabled: canUndo, run: onUndo },
    { label: messages.redo, Icon: Redo2, enabled: canRedo, run: onRedo },
    { label: messages.remove, Icon: Trash2, enabled: canRemove, run: onRemove },
  ]
  return (
    <div className="flex min-h-10 flex-wrap items-center justify-between gap-1 px-3">
      <p role="status" className="text-sm text-muted-foreground">
        {notice || constructionHint(messages, tool, inputCount)}
      </p>
      <div className="flex gap-1">
        {actions.map(({ label, Icon, enabled, run }) => (
          <Button
            key={label}
            variant="ghost"
            size="icon-sm"
            aria-label={label}
            title={label}
            disabled={!enabled}
            onClick={run}
          >
            <Icon />
          </Button>
        ))}
      </div>
    </div>
  )
}

function ExportMenu({
  messages,
  onExport,
}: {
  messages: Messages
  onExport: (format: ImageFormat) => void
}) {
  const [portalContainer, setPortalContainer] = useState<HTMLElement>()
  const formats = [
    { format: "svg", label: messages.exportImage, Icon: FileImage },
    { format: "png", label: messages.exportPng, Icon: FileImage },
    { format: "jpeg", label: messages.exportJpeg, Icon: FileImage },
    { format: "pdf", label: messages.exportPdf, Icon: FileText },
  ] satisfies { format: ImageFormat; label: string; Icon: typeof FileImage }[]
  return (
    <DropdownMenu
      modal={false}
      onOpenChange={(open) => {
        if (!open) return
        // Native fullscreen renders only the fullscreen element's subtree.
        const element = document.fullscreenElement
        setPortalContainer(element instanceof HTMLElement ? element : undefined)
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="sm" className="h-9 sm:h-7">
          <Download aria-hidden="true" />
          {messages.exportDrawing}
          <ChevronDown aria-hidden="true" className="size-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        portalContainer={portalContainer}
        className="w-auto min-w-36"
      >
        {formats.map(({ format, label, Icon }) => (
          <DropdownMenuItem
            key={format}
            className="min-h-9 sm:min-h-8"
            onSelect={() => onExport(format)}
          >
            <Icon aria-hidden="true" />
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DocumentBar({
  messages,
  grid,
  onNew,
  onOpen,
  onSave,
  onExport,
  onToggleGrid,
  onZoom,
  onResetView,
}: {
  messages: Messages
  grid: boolean
  onNew: () => void
  onOpen: () => void
  onSave: () => void
  onExport: (format: ImageFormat) => void
  onToggleGrid: () => void
  onZoom: (factor: number) => void
  onResetView: () => void
}) {
  const files = [
    { label: messages.newSketch, Icon: File, run: onNew },
    { label: messages.importSketch, Icon: Folder, run: onOpen },
    { label: messages.saveSketch, Icon: FileJson2, run: onSave },
  ]
  const view = [
    { label: messages.grid, Icon: Grid2X2, run: onToggleGrid, pressed: grid },
    { label: messages.zoomOut, Icon: ZoomOut, run: () => onZoom(0.8) },
    { label: messages.zoomIn, Icon: ZoomIn, run: () => onZoom(1.25) },
    { label: messages.resetView, Icon: RefreshCcw, run: onResetView },
  ]
  return (
    <div className="flex flex-wrap items-center gap-1 p-2">
      {files.map(({ label, Icon, run }) => (
        <Button
          key={label}
          type="button"
          variant="ghost"
          size="sm"
          className="h-9 sm:h-7"
          onClick={run}
        >
          <Icon aria-hidden="true" />
          {label}
        </Button>
      ))}
      <ExportMenu messages={messages} onExport={onExport} />
      <div className="ms-auto flex shrink-0 gap-1">
        {view.map(({ label, Icon, run, pressed }) => (
          <Button
            key={label}
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-9 sm:size-7"
            aria-label={label}
            title={label}
            aria-pressed={pressed}
            onClick={run}
          >
            <Icon />
          </Button>
        ))}
      </div>
    </div>
  )
}
