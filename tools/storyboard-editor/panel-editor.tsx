import { useEffect, useId, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowDown, ArrowUp, ImageUp, Trash2, X } from "@workspace/ui/icons"

import type English from "./messages/en.json"
import { imageAccept, preparePanelImage } from "./panel-image"
import type { Storyboard } from "./storyboard"

type Panel = Storyboard["panels"][number]

export function PanelEditor({
  panel,
  number,
  messages: m,
  ready,
  focus,
  canMoveEarlier,
  canMoveLater,
  onMove,
  onChange,
  onRemove,
}: {
  panel: Panel
  number: string
  messages: Omit<typeof English, "article">
  ready: boolean
  focus: boolean
  canMoveEarlier: boolean
  canMoveLater: boolean
  onMove: (direction: -1 | 1) => void
  onChange: (patch: Partial<Pick<Panel, "image" | "notes">>) => void
  onRemove: () => void
}) {
  const id = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const addImageButton = useRef<HTMLButtonElement>(null)
  const [imageState, setImageState] = useState<"idle" | "busy" | "error">(
    "idle"
  )
  const busy = imageState === "busy"

  useEffect(() => {
    if (focus) addImageButton.current?.focus()
  }, [focus])

  async function selectImage(file: File) {
    if (busy) return
    setImageState("busy")
    try {
      onChange({ image: await preparePanelImage(file) })
      setImageState("idle")
    } catch {
      setImageState("error")
    }
  }

  return (
    <li className="min-w-0">
      <section
        aria-labelledby={id + "-title"}
        className="grid h-full content-start gap-3 rounded-xl border bg-card p-3"
      >
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-1">
          <h2 id={id + "-title"} className="min-w-0 text-sm font-semibold">
            {m.panel.replace("{number}", number)}
          </h2>
          <div className="flex items-center">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title={m.moveEarlier}
              aria-label={m.moveEarlier}
              aria-disabled={!canMoveEarlier}
              disabled={!ready}
              className="aria-disabled:opacity-35"
              onClick={() => {
                if (canMoveEarlier) onMove(-1)
              }}
            >
              <ArrowUp aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title={m.moveLater}
              aria-label={m.moveLater}
              aria-disabled={!canMoveLater}
              disabled={!ready}
              className="aria-disabled:opacity-35"
              onClick={() => {
                if (canMoveLater) onMove(1)
              }}
            >
              <ArrowDown aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              title={m.remove}
              aria-label={m.remove}
              disabled={!ready}
              onClick={onRemove}
            >
              <Trash2 aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div
          className="relative grid aspect-video overflow-hidden rounded-lg border bg-muted/65"
          onDragOver={(event) => {
            if (ready && !busy && event.dataTransfer.types.includes("Files")) {
              event.preventDefault()
              event.dataTransfer.dropEffect = "copy"
            }
          }}
          onDrop={(event) => {
            event.preventDefault()
            const file = event.dataTransfer.files[0]
            if (ready && file) void selectImage(file)
          }}
        >
          {panel.image ? (
            <img
              src={panel.image}
              alt={m.imageAlt.replace("{number}", number)}
              draggable={false}
              className="absolute inset-0 size-full object-contain"
            />
          ) : (
            <button
              ref={addImageButton}
              type="button"
              disabled={!ready || busy}
              onClick={() => fileInput.current?.click()}
              className="flex size-full min-w-0 cursor-pointer flex-col items-center justify-center gap-2 p-3 text-center text-sm font-medium text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-default"
            >
              <ImageUp className="size-6 shrink-0" aria-hidden="true" />
              {m.addImage}
            </button>
          )}
        </div>
        <input
          ref={fileInput}
          type="file"
          hidden
          accept={imageAccept}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            if (file) void selectImage(file)
          }}
          aria-label={m.addImage}
        />
        {panel.image && (
          <div className="-my-1 flex items-center justify-between gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-auto min-h-8 whitespace-normal"
              disabled={busy}
              onClick={() => fileInput.current?.click()}
            >
              <ImageUp data-icon="inline-start" aria-hidden="true" />
              {m.replaceImage}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              title={m.removeImage}
              aria-label={m.removeImage}
              disabled={busy}
              onClick={() => {
                setImageState("idle")
                onChange({ image: null })
              }}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        )}
        <div role="status" className="empty:hidden">
          {imageState !== "idle" && (
            <p
              className={
                imageState === "error"
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {imageState === "error" ? m.imageError : m.imageLoading}
            </p>
          )}
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id + "-notes"}>{m.notes}</Label>
          <Textarea
            id={id + "-notes"}
            dir="auto"
            disabled={!ready}
            value={panel.notes}
            placeholder={m.notesPlaceholder}
            className="min-h-21"
            onChange={(event) => onChange({ notes: event.currentTarget.value })}
          />
        </div>
      </section>
    </li>
  )
}
