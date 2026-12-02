import { Button } from "@workspace/ui/components/ui/button"
import { Trash2 } from "@workspace/ui/icons"
import { maxWidth, sizeBox } from "./core/layout"
import type { Box, Messages } from "./types"

export function SignatureControls({
  box,
  messages,
  onChange,
  onRemove,
}: {
  box: Box
  messages: Messages
  onChange: (box: Box) => void
  onRemove: () => void
}) {
  const aspect = box.width / box.height
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card px-4 py-3">
      <label className="flex min-w-0 flex-1 basis-48 items-center gap-3 text-sm">
        <span>{messages.size}</span>
        <input
          type="range"
          min={5}
          max={100}
          value={Math.round((box.width / maxWidth(aspect)) * 100)}
          onChange={(event) =>
            onChange(
              sizeBox(box.x, box.y, event.currentTarget.valueAsNumber, aspect)
            )
          }
          className="min-w-12 flex-1 accent-primary"
        />
      </label>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="min-h-10"
        onClick={onRemove}
      >
        <Trash2 data-icon="inline-start" aria-hidden="true" />
        {messages.remove}
      </Button>
      <p className="basis-full text-xs text-muted-foreground">
        {messages.moveHint}
      </p>
    </div>
  )
}
