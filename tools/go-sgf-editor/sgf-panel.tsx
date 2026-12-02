import { useId, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Download, Upload } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./messages"

export function SgfPanel({
  messages,
  source,
  draft,
  error,
  onEdit,
  onDiscard,
  onLoad,
  onOpen,
  onExample,
}: {
  messages: Messages
  source: string
  draft: string | null
  error: string | null
  onEdit: (draft: string) => void
  onDiscard: () => void
  onLoad: (draft: string) => void
  onOpen: (file: File) => void
  onExample: () => void
}) {
  const id = useId()
  const picker = useRef<HTMLInputElement>(null)
  const pending = draft !== null && draft !== source
  return (
    <form
      className="grid min-w-0 gap-2.5 border-t pt-4"
      onSubmit={(event) => {
        event.preventDefault()
        onLoad(draft ?? source)
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={id}>SGF</Label>
        <div className="flex flex-wrap gap-1">
          <Button type="button" size="sm" variant="ghost" onClick={onExample}>
            {messages.example}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => picker.current?.click()}
          >
            <Upload aria-hidden="true" />
            {messages.openSgf}
          </Button>
          <input
            ref={picker}
            type="file"
            accept=".sgf,.txt,application/x-go-sgf,text/plain"
            hidden
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              if (file) onOpen(file)
              event.currentTarget.value = ""
            }}
          />
        </div>
      </div>
      <Textarea
        id={id}
        rows={5}
        dir="ltr"
        spellCheck={false}
        aria-describedby={`${id}-hint`}
        className="field-sizing-fixed min-h-28 resize-y font-mono text-xs"
        value={draft ?? source}
        onChange={(event) => onEdit(event.target.value)}
      />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {messages.sgfHint}
      </p>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          type="submit"
          size="sm"
          variant={pending ? "default" : "outline"}
        >
          {messages.loadSgf}
        </Button>
        {pending && (
          <Button type="button" size="sm" variant="ghost" onClick={onDiscard}>
            {messages.discardDraft}
          </Button>
        )}
        <ToolCopyButton
          value={source}
          copyLabel={messages.copySgf}
          copiedLabel={messages.copied}
          failedLabel={messages.copyFailed}
          disabled={pending}
        />
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={pending}
          onClick={() =>
            downloadBlob(
              new Blob([source], {
                type: "application/x-go-sgf;charset=utf-8",
              }),
              "game.sgf"
            )
          }
        >
          <Download aria-hidden="true" />
          {messages.downloadSgf}
        </Button>
      </div>
    </form>
  )
}
