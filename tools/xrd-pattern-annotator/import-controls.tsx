import { useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/ui/dialog"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Clipboard, Download, FlaskConical, Folder } from "@workspace/ui/icons"

import type English from "./messages/en.json"

type Messages = Pick<
  typeof English,
  | "open"
  | "paste"
  | "pasteHint"
  | "pastePlaceholder"
  | "plotData"
  | "example"
  | "download"
>

export function ImportControls({
  messages: m,
  onOpen,
  onPaste,
  onExample,
  onDownload,
}: {
  messages: Messages
  onOpen: (file: File) => void
  onPaste: (text: string) => string | null
  onExample: () => void
  onDownload: () => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="flex flex-wrap gap-2">
      <input
        ref={input}
        type="file"
        hidden
        accept=".csv,.xy,.xye,.txt,.tsv,.dat,text/plain,text/csv"
        aria-label={m.open}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ""
          if (file) onOpen(file)
        }}
      />
      <Button
        type="button"
        variant="outline"
        onClick={() => input.current?.click()}
      >
        <Folder aria-hidden="true" />
        {m.open}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button type="button" variant="outline">
            <Clipboard aria-hidden="true" />
            {m.paste}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{m.paste}</DialogTitle>
            <DialogDescription>{m.pasteHint}</DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              const problem = onPaste(text)
              setError(problem)
              if (!problem) {
                setOpen(false)
                setText("")
              }
            }}
          >
            <Textarea
              aria-label={m.pasteHint}
              aria-invalid={!!error || undefined}
              dir="ltr"
              value={text}
              placeholder={m.pastePlaceholder}
              onChange={(event) => {
                setText(event.target.value)
                setError(null)
              }}
              className="min-h-36 font-mono"
              spellCheck={false}
            />
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <DialogFooter>
              <Button type="submit">{m.plotData}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Button type="button" variant="ghost" onClick={onExample}>
        <FlaskConical aria-hidden="true" />
        {m.example}
      </Button>
      <Button
        type="button"
        variant="ghost"
        className="sm:ms-auto"
        onClick={onDownload}
      >
        <Download aria-hidden="true" />
        {m.download}
      </Button>
    </div>
  )
}
