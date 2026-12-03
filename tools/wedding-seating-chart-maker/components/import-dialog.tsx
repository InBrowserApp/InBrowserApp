import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/ui/dialog"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Upload } from "@workspace/ui/icons"
import { parseGuestList } from "../guest-list"
import type { Messages } from "../model"

type Props = {
  messages: Messages
  onImport: (names: string[]) => void
  onClose: () => void
}

export function ImportDialog({ messages, onImport, onClose }: Props) {
  const [text, setText] = useState("")
  const [error, setError] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const active = useRef(true)

  useEffect(() => {
    active.current = true
    return () => {
      active.current = false
    }
  }, [])

  return (
    <form
      className="grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault()
        setError("")
        setBusy(true)
        try {
          const names = parseGuestList(
            file ? await file.text() : text,
            Boolean(file)
          )
          if (!active.current) return
          if (names.length) onImport(names)
          else setError(messages.importError)
        } catch {
          if (active.current)
            setError(file ? messages.fileError : messages.importError)
        } finally {
          if (active.current) setBusy(false)
        }
      }}
    >
      <DialogHeader className="text-start sm:text-start">
        <DialogTitle>{messages.importTitle}</DialogTitle>
        <DialogDescription>{messages.importHint}</DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        <Label htmlFor="seating-paste">{messages.pasteNames}</Label>
        <Textarea
          disabled={busy}
          id="seating-paste"
          className="min-h-32"
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            setFile(null)
            setError("")
          }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Label className="cursor-pointer rounded-md border px-3 py-2 focus-within:ring-2 focus-within:ring-ring hover:bg-accent">
          <Upload aria-hidden="true" className="size-4" />
          {messages.uploadCsv}
          <input
            aria-label={messages.uploadCsv}
            className="sr-only"
            type="file"
            disabled={busy}
            accept=".csv,text/csv"
            onChange={(event) => {
              const selected = event.target.files?.[0]
              if (!selected) return
              setFile(selected)
              setText("")
              setError("")
              event.currentTarget.value = ""
            }}
          />
        </Label>
        {file && (
          <bdi className="min-w-0 text-sm break-all text-muted-foreground">
            {file.name}
          </bdi>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          {messages.cancel}
        </Button>
        <Button type="submit" disabled={busy || (!file && !text.trim())}>
          {messages.importGuests}
        </Button>
      </DialogFooter>
    </form>
  )
}
