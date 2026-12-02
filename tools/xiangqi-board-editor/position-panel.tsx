import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Eraser, MousePointer2 } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { GLYPHS } from "./core/position"
import type { Piece, Side } from "./core/position"
import type { Messages } from "./messages"

export type SetupTool = Piece | "move" | "erase"

export function PositionPanel({
  messages,
  tool,
  side,
  fen,
  draft,
  error,
  onTool,
  onSide,
  onEdit,
  onLoad,
  onDiscard,
}: {
  messages: Messages
  tool: SetupTool
  side: Side
  fen: string
  draft: string | null
  error: boolean
  onTool: (tool: SetupTool) => void
  onSide: (side: Side) => void
  onEdit: (draft: string) => void
  onLoad: (value: string) => void
  onDiscard: () => void
}) {
  const fenId = useId()
  const pending = draft !== null && draft !== fen
  return (
    <div className="grid min-w-0 gap-5">
      <div className="grid gap-2.5">
        <div dir="ltr" className="grid grid-cols-7 gap-1.5">
          {(Object.keys(GLYPHS) as Piece[]).map((piece) => (
            <Button
              key={piece}
              type="button"
              variant={tool === piece ? "secondary" : "outline"}
              className="h-10 px-0 aria-pressed:ring-2 aria-pressed:ring-primary"
              aria-label={messages.pieces[piece]}
              title={messages.pieces[piece]}
              aria-pressed={tool === piece}
              onClick={() => onTool(piece)}
            >
              <span
                aria-hidden="true"
                style={{ fontFamily: "XiangqiBoard, serif" }}
                className={cn(
                  "text-xl leading-none",
                  piece === piece.toUpperCase()
                    ? "text-[#a5272e] dark:text-[#ff9fa2]"
                    : "text-foreground"
                )}
              >
                {GLYPHS[piece]}
              </span>
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={tool === "move" ? "secondary" : "outline"}
            aria-pressed={tool === "move"}
            onClick={() => onTool("move")}
          >
            <MousePointer2 aria-hidden="true" />
            {messages.move}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={tool === "erase" ? "secondary" : "outline"}
            aria-pressed={tool === "erase"}
            onClick={() => onTool("erase")}
          >
            <Eraser aria-hidden="true" />
            {messages.erase}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">{messages.editHint}</p>
      </div>

      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">{messages.side}</legend>
        <div className="flex flex-wrap gap-2">
          {(["red", "black"] as const).map((color) => (
            <Button
              key={color}
              type="button"
              size="sm"
              variant={side === color ? "secondary" : "outline"}
              aria-pressed={side === color}
              onClick={() => onSide(color)}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-3 rounded-full border",
                  color === "red"
                    ? "border-[#a5272e] bg-[#bc3a3e]"
                    : "border-slate-500 bg-slate-900"
                )}
              />
              {messages[color]}
            </Button>
          ))}
        </div>
      </fieldset>

      <form
        className="grid min-w-0 gap-2.5 border-t pt-4"
        onSubmit={(event) => {
          event.preventDefault()
          onLoad(draft ?? fen)
        }}
      >
        <Label htmlFor={fenId}>FEN</Label>
        <Textarea
          id={fenId}
          dir="ltr"
          rows={3}
          spellCheck={false}
          className="field-sizing-fixed min-h-20 resize-y font-mono text-xs break-all"
          value={draft ?? fen}
          onChange={(event) => onEdit(event.target.value)}
          aria-describedby={`${fenId}-hint`}
        />
        <p id={`${fenId}-hint`} className="text-xs text-muted-foreground">
          {messages.fenHint}
        </p>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {messages.invalidFen}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            type="submit"
            size="sm"
            variant={pending ? "default" : "outline"}
          >
            {messages.loadFen}
          </Button>
          {pending && (
            <Button type="button" size="sm" variant="ghost" onClick={onDiscard}>
              {messages.discardDraft}
            </Button>
          )}
          <ToolCopyButton
            value={fen}
            copyLabel={messages.copyFen}
            copiedLabel={messages.copied}
            failedLabel={messages.copyFailed}
            disabled={pending}
          />
        </div>
      </form>
    </div>
  )
}
