import { useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  ChevronDown,
  Download,
  FileJson2,
  FolderInput,
  Plus,
  Printer,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type English from "./messages/en.json"
import { PanelEditor } from "./panel-editor"
import { PrintBoard } from "./print-board"
import {
  blankPanel,
  hasDraft,
  movePanel,
  projectFileName,
  readStoryboard,
} from "./storyboard"
import type { Storyboard } from "./storyboard"
import { useStoryboard } from "./use-storyboard"

type Messages = Omit<typeof English, "article">
type Panel = Storyboard["panels"][number]

export default function StoryboardEditor({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const { draft, ready, saveState, change } = useStoryboard()
  const [removed, setRemoved] = useState<{
    panel: Panel
    index: number
  } | null>(null)
  const [focusPanelId, setFocusPanelId] = useState<string | null>(null)
  const [projectError, setProjectError] = useState(false)
  const [opening, setOpening] = useState(false)
  const titleId = useId()
  const addButton = useRef<HTMLButtonElement>(null)
  const projectInput = useRef<HTMLInputElement>(null)
  const current = useRef(draft)
  current.current = draft
  const numbers = new Intl.NumberFormat(lang, { useGrouping: false })
  const dir = lang === "ar" || lang === "he" ? "rtl" : "ltr"

  function addPanel() {
    const panel = blankPanel(crypto.randomUUID())
    setFocusPanelId(panel.id)
    change((previous) => ({ ...previous, panels: [...previous.panels, panel] }))
  }

  function editPanel(
    id: string,
    patch: Partial<Pick<Panel, "image" | "notes">>
  ) {
    if (!current.current.panels.some((panel) => panel.id === id)) return
    change((previous) => ({
      ...previous,
      panels: previous.panels.map((panel) =>
        panel.id === id ? { ...panel, ...patch } : panel
      ),
    }))
  }

  function removePanel(panel: Panel, index: number) {
    setRemoved({ panel, index })
    setFocusPanelId(null)
    change((previous) => ({
      ...previous,
      panels: previous.panels.filter((entry) => entry.id !== panel.id),
    }))
    addButton.current?.focus()
  }

  function undoRemoval() {
    if (!removed) return
    const { index, panel } = removed
    change((previous) => {
      const panels = previous.panels.slice()
      panels.splice(index, 0, panel)
      return { ...previous, panels }
    })
    setRemoved(null)
    addButton.current?.focus()
  }

  async function openProject(file: File) {
    setOpening(true)
    setProjectError(false)
    try {
      const project = readStoryboard(JSON.parse(await file.text()))
      await Promise.all(
        project.panels.map(async ({ image }) => {
          if (image) {
            const element = new Image()
            element.src = image
            await element.decode()
          }
        })
      )
      if (hasDraft(current.current) && !window.confirm(m.replaceDraft)) return

      setRemoved(null)
      setFocusPanelId(null)
      change(() => ({
        ...project,
        panels: project.panels.map((panel) => ({
          ...panel,
          id: crypto.randomUUID(),
        })),
      }))
    } catch {
      setProjectError(true)
    } finally {
      setOpening(false)
    }
  }

  function downloadProject() {
    const file = new Blob([JSON.stringify(draft)], { type: "application/json" })
    downloadBlob(file, projectFileName(draft.title))
  }

  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex min-w-0 flex-wrap items-end justify-between gap-x-5 gap-y-4 rounded-xl border bg-card p-4">
        <div className="grid min-w-0 flex-[1_1_16rem] gap-2 sm:max-w-sm">
          <Label htmlFor={titleId}>{m.title}</Label>
          <Input
            id={titleId}
            dir="auto"
            disabled={!ready}
            value={draft.title}
            placeholder={m.untitled}
            onChange={(event) => {
              const title = event.currentTarget.value
              change((previous) => ({ ...previous, title }))
            }}
          />
        </div>
        <div className="flex min-w-0 flex-wrap gap-2">
          <Button
            ref={addButton}
            type="button"
            disabled={!ready}
            className="h-auto min-h-10 whitespace-normal"
            onClick={addPanel}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            {m.add}
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!ready || draft.panels.length === 0}
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => window.print()}
          >
            <Printer data-icon="inline-start" aria-hidden="true" />
            {m.print}
          </Button>
          <DropdownMenu dir={dir}>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                disabled={!ready}
                className="h-auto min-h-10 whitespace-normal"
              >
                <FileJson2 data-icon="inline-start" aria-hidden="true" />
                {m.project}
                <ChevronDown data-icon="inline-end" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-max max-w-[calc(100vw-2rem)]"
            >
              <DropdownMenuItem
                disabled={opening}
                onSelect={() => projectInput.current?.click()}
              >
                <FolderInput aria-hidden="true" />
                {m.openProject}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={downloadProject}>
                <Download aria-hidden="true" />
                {m.saveProject}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <input
            ref={projectInput}
            type="file"
            hidden
            accept=".json,application/json"
            aria-label={m.openProject}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ""
              if (file) void openProject(file)
            }}
          />
        </div>
        {saveState !== "idle" && (
          <p
            className={
              saveState === "saveFailed"
                ? "basis-full text-sm text-destructive"
                : "basis-full text-sm text-muted-foreground"
            }
          >
            {m[saveState]}
          </p>
        )}
        <div role="status" className="basis-full empty:hidden">
          {projectError && (
            <p className="text-sm text-destructive">{m.badProject}</p>
          )}
        </div>
      </div>

      {removed && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5">
          <p role="status" className="text-sm">
            {m.removed.replace("{number}", numbers.format(removed.index + 1))}
          </p>
          <Button type="button" variant="ghost" size="sm" onClick={undoRemoval}>
            <Undo2 data-icon="inline-start" aria-hidden="true" />
            {m.undo}
          </Button>
        </div>
      )}

      {draft.panels.length > 0 ? (
        <ol className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {draft.panels.map((panel, index) => (
            <PanelEditor
              key={panel.id}
              panel={panel}
              number={numbers.format(index + 1)}
              messages={m}
              ready={ready}
              focus={focusPanelId === panel.id}
              canMoveEarlier={index > 0}
              canMoveLater={index < draft.panels.length - 1}
              onMove={(direction) =>
                change((previous) => ({
                  ...previous,
                  panels: movePanel(previous.panels, panel.id, direction),
                }))
              }
              onChange={(patch) => editPanel(panel.id, patch)}
              onRemove={() => removePanel(panel, index)}
            />
          ))}
        </ol>
      ) : (
        <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
          {m.empty}
        </p>
      )}
      {ready && draft.panels.length > 0 && (
        <PrintBoard
          title={draft.title}
          panels={draft.panels}
          numbers={numbers}
          messages={m}
          dir={dir}
        />
      )}
    </div>
  )
}
