import { useState, useRef, useEffect } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, X } from "@workspace/ui/icons"
import { tooLarge, type Task } from "./core/tasks"
import type { Messages } from "./client"

export function TaskEditor({
  tasks,
  editing,
  edit,
  m,
  finish,
}: {
  tasks: Task[]
  editing: number
  edit: string
  m: Messages
  finish: (next?: Task[]) => void
}) {
  const [draft, setDraft] = useState(tasks[editing]!.text)
  const field = useRef<HTMLInputElement>(null)
  useEffect(() => {
    field.current!.focus()
  }, [])
  const text = draft.trim()
  const edited = tasks.map((task, i) =>
    i === editing ? { ...task, text } : task
  )
  const editLimit = tooLarge(edited)
  const canSave = !!text && !editLimit
  return (
    <form
      className="flex min-w-0 flex-1 flex-wrap items-center gap-1"
      onSubmit={(e) => {
        e.preventDefault()
        if (!canSave) return
        finish(text === tasks[editing]!.text ? undefined : edited)
      }}
    >
      <Input
        ref={field}
        dir="auto"
        aria-label={edit}
        aria-invalid={editLimit}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !e.nativeEvent.isComposing) finish()
        }}
        className="h-11 min-w-0 flex-1 md:text-base"
      />
      <Button
        type="submit"
        disabled={!canSave}
        size="icon"
        className="size-11"
        aria-label={m.save}
        title={m.save}
      >
        <Check />
      </Button>
      <Button
        type="button"
        size="icon"
        className="size-11"
        variant="ghost"
        onClick={() => finish()}
        aria-label={m.cancel}
        title={m.cancel}
      >
        <X />
      </Button>
      {editLimit && (
        <p role="alert" className="basis-full text-sm text-destructive">
          {m.limit}
        </p>
      )}
    </form>
  )
}
