import { useEffect, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, Eraser, Undo2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type english from "./messages/en.json"

export type Messages = typeof english
const key = "tools:online-notepad:note"

function readSaved() {
  return localStorage.getItem(key) ?? ""
}

export default function OnlineNotepad({ messages: m }: { messages: Messages }) {
  const editor = useRef<HTMLTextAreaElement>(null)
  const saved = useRef("")
  const [draft, setDraft] = useState<string | null>(null)
  const text = draft ?? ""
  const [cleared, setCleared] = useState("")
  const [warning, setWarning] = useState<"conflict" | "storage" | null>(null)

  useEffect(() => {
    try {
      saved.current = readSaved()
    } catch {
      setWarning("storage")
    }
    setDraft(saved.current)
    function check(event: StorageEvent) {
      if (event.key !== key && event.key !== null) return
      // The event may predate a more recent write in this tab.
      try {
        if (readSaved() !== saved.current) setWarning("conflict")
      } catch {
        setWarning((current) => current ?? "storage")
      }
    }
    window.addEventListener("storage", check)
    return () => window.removeEventListener("storage", check)
  }, [])

  function edit(next: string, undo = "") {
    setDraft(next)
    setCleared(undo)
    if (warning === "conflict") return
    try {
      // A storage event may still be queued when the user types.
      if (readSaved() !== saved.current) {
        setWarning("conflict")
        return
      }
      if (next) localStorage.setItem(key, next)
      else localStorage.removeItem(key)
      saved.current = next
      setWarning(null)
    } catch {
      setWarning("storage")
    }
  }

  return (
    <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-3 [overflow-wrap:anywhere] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">{m.note}</span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="min-h-10 max-w-full whitespace-normal"
          disabled={!text && !cleared}
          onClick={() => {
            edit(cleared, text)
            editor.current!.focus()
          }}
        >
          {cleared ? <Undo2 /> : <Eraser />}
          {cleared ? m.undo : m.clear}
        </Button>
      </div>
      <Textarea
        ref={editor}
        aria-label={m.note}
        dir="auto"
        className="field-sizing-fixed h-[45svh] min-h-56 resize-y p-4 leading-relaxed md:text-base"
        disabled={draft === null}
        placeholder={m.placeholder}
        autoComplete="off"
        spellCheck={false}
        value={text}
        onChange={(e) => edit(e.currentTarget.value)}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        {warning ? (
          <p role="alert" className="flex-1 basis-56 text-sm text-destructive">
            {m[warning]}
          </p>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {text ? m.saved : m.local}
          </p>
        )}
        <div className="flex min-w-0 flex-wrap gap-2">
          <ToolCopyButton
            key={text}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
          <Button
            type="button"
            disabled={!text}
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() =>
              downloadBlob(
                new Blob([text], { type: "text/plain;charset=utf-8" }),
                "note.txt"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
    </div>
  )
}
