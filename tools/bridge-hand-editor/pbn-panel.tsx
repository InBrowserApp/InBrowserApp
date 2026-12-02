import { useId, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Download, Upload } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./messages"

export function PbnPanel({
  messages,
  preview,
  source,
  draft,
  error,
  onEdit,
  onLoad,
  onDiscard,
  onOpen,
}: {
  messages: Messages
  preview: string
  source: string
  draft: string | null
  error: string | null
  onEdit: (draft: string) => void
  onLoad: (value: string) => void
  onDiscard: () => void
  onOpen: (file: File) => void
}) {
  const field = useId()
  const picker = useRef<HTMLInputElement>(null)
  const pending = draft !== null && draft !== preview
  return (
    <form
      className="grid min-w-0 gap-2.5 border-t pt-4"
      onSubmit={(event) => {
        event.preventDefault()
        onLoad(draft ?? preview)
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={field}>PBN</Label>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => picker.current?.click()}
        >
          <Upload aria-hidden="true" />
          {messages.openPbn}
        </Button>
        <input
          ref={picker}
          type="file"
          accept=".pbn,.txt,text/plain,application/x-bridge-pbn"
          hidden
          onChange={(event) => {
            const file = event.currentTarget.files?.[0]
            if (file) onOpen(file)
            event.currentTarget.value = ""
          }}
        />
      </div>
      <Textarea
        id={field}
        dir="ltr"
        rows={4}
        spellCheck={false}
        className="field-sizing-fixed min-h-24 resize-y font-mono text-xs"
        value={draft ?? preview}
        onChange={(event) => onEdit(event.target.value)}
        aria-describedby={`${field}-hint`}
      />
      <p id={`${field}-hint`} className="text-xs text-muted-foreground">
        {messages.pbnHint}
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
          {messages.loadPbn}
        </Button>
        {pending && (
          <Button type="button" size="sm" variant="ghost" onClick={onDiscard}>
            {messages.discardDraft}
          </Button>
        )}
        <ToolCopyButton
          value={source}
          copyLabel={messages.copyPbn}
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
              new Blob([source], { type: "text/plain;charset=us-ascii" }),
              "bridge-deal.pbn"
            )
          }
        >
          <Download aria-hidden="true" />
          {messages.downloadPbn}
        </Button>
      </div>
    </form>
  )
}
