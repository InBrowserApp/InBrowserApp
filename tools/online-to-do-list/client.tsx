import { useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { TaskEditor } from "./task-editor"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  Download,
  Eraser,
  Plus,
  Pencil,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseTasks, checklist, tooLarge, type Task } from "./core/tasks"
import { useList } from "./use-list"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function OnlineToDoList({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const { tasks, ready, warning, undo, update } = useList()
  const [editing, setEditing] = useState<number>()
  const focusEdit = useRef<number | undefined>(undefined)
  const active = editing !== undefined
  const text = checklist(tasks)
  const done = tasks.filter((t) => t.done).length
  return (
    <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 [overflow-wrap:anywhere] sm:p-5">
      <NewTasks
        tasks={tasks}
        update={update}
        disabled={!ready || active}
        m={m}
      />
      {warning && (
        <p role="alert" className="text-sm text-destructive">
          {m[warning]}
        </p>
      )}
      {(tasks.length > 0 || undo) && (
        <div className="grid gap-2">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
            <span role="status" className="text-sm font-medium">
              {m.progress
                .replace("{done}", done.toLocaleString(lang))
                .replace("{total}", tasks.length.toLocaleString(lang))}
            </span>
            <div className="flex flex-wrap gap-1">
              {undo && (
                <Button
                  disabled={active}
                  variant="outline"
                  size="sm"
                  className="h-auto min-h-10 max-w-full whitespace-normal"
                  onClick={() => update(undo)}
                >
                  <Undo2 />
                  {m.undo}
                </Button>
              )}
              {done > 0 && (
                <Button
                  disabled={active}
                  variant="ghost"
                  size="sm"
                  className="h-auto min-h-10 max-w-full whitespace-normal"
                  onClick={() =>
                    update(
                      tasks.filter((t) => !t.done),
                      true
                    )
                  }
                >
                  <Eraser />
                  {m.clear}
                </Button>
              )}
            </div>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary"
              style={{ width: (done / (tasks.length || 1)) * 100 + "%" }}
            />
          </div>
        </div>
      )}
      {tasks.length > 0 && (
        <ul className="grid min-w-0 divide-y">
          {tasks.map((task, i) => {
            const number = (i + 1).toLocaleString(lang)
            const edit = m.edit.replace("{number}", number)
            return (
              <li key={i} className="flex min-w-0 items-center gap-1 py-1">
                {editing === i ? (
                  <TaskEditor
                    tasks={tasks}
                    editing={i}
                    edit={edit}
                    m={m}
                    finish={(next) => {
                      if (next) update(next)
                      setEditing(undefined)
                    }}
                  />
                ) : (
                  <>
                    <label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3">
                      <Checkbox
                        className="size-5 border-muted-foreground"
                        checked={task.done}
                        onCheckedChange={() =>
                          update(
                            tasks.map((t, j) =>
                              i === j ? { ...t, done: !t.done } : t
                            )
                          )
                        }
                      />
                      <bdi
                        className={
                          task.done ? "text-muted-foreground line-through" : ""
                        }
                      >
                        {task.text}
                      </bdi>
                    </label>
                    <Button
                      ref={(node) => {
                        if (node && focusEdit.current === i) {
                          node.focus()
                          focusEdit.current = undefined
                        }
                      }}
                      aria-label={edit}
                      title={edit}
                      disabled={active}
                      variant="ghost"
                      className="size-11"
                      size="icon"
                      onClick={() => {
                        setEditing(i)
                        focusEdit.current = i
                      }}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.repeat) e.preventDefault()
                      }}
                      aria-label={m.remove.replace("{number}", number)}
                      title={m.remove.replace("{number}", number)}
                      disabled={active}
                      variant="ghost"
                      className="size-11"
                      size="icon"
                      onClick={() =>
                        update(
                          tasks.filter((_, j) => j !== i),
                          true
                        )
                      }
                    >
                      <Trash2 />
                    </Button>
                  </>
                )}
              </li>
            )
          })}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
        {!warning && <p className="text-sm text-muted-foreground">{m.local}</p>}
        <div className="flex min-w-0 flex-wrap gap-2">
          <ToolCopyButton
            key={text}
            disabled={active}
            value={text}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
          <Button
            disabled={active || !text}
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() =>
              downloadBlob(
                new Blob([text], { type: "text/plain;charset=utf-8" }),
                "checklist.txt"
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

function NewTasks({
  tasks,
  update,
  disabled,
  m,
}: {
  tasks: Task[]
  update: (tasks: Task[]) => void
  disabled: boolean
  m: Messages
}) {
  const [input, setInput] = useState("")
  const id = useId()
  const entry = useRef<HTMLTextAreaElement>(null)
  const additions = parseTasks(input)
  const next = tasks.concat(additions)
  const limit = tooLarge(next)
  const canAdd = !disabled && additions.length > 0 && !limit
  function add() {
    if (!canAdd) return
    update(next)
    setInput("")
    entry.current!.focus()
  }
  return (
    <div className="grid min-w-0 gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Textarea
          ref={entry}
          rows={1}
          aria-label={m.newTasks}
          aria-describedby={id}
          aria-invalid={limit}
          placeholder={m.placeholder}
          dir="auto"
          disabled={disabled}
          className="max-h-56 min-h-11 min-w-0 flex-1 basis-48 resize-none md:text-base"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault()
              add()
            }
          }}
        />
        <Button
          onClick={add}
          disabled={!canAdd}
          className="h-auto min-h-11 max-w-full whitespace-normal"
        >
          <Plus />
          {m.add}
        </Button>
      </div>
      <p
        id={id}
        className={
          limit ? "text-sm text-destructive" : "text-sm text-muted-foreground"
        }
      >
        {limit ? m.limit : m.hint}
      </p>
    </div>
  )
}
