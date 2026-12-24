import { type ReactNode, useMemo, useRef, useState } from "react"
import {
  ArrowDown,
  ArrowUp,
  FileText,
  Plus,
  Upload,
  X,
} from "@workspace/ui/icons"
import { Button } from "@workspace/ui/components/ui/button"
import { cn } from "@workspace/ui/lib/utils"
import { ToolPanelCard, ToolPanelCardContent } from "./tool-panel-card"

type Labels = {
  choose: string
  drop: string
  example?: string
  add: string
  files: string
  fileItems: string
  reading: string
  unreadable: string
  remove: string
  privacy: string
}

type FileRow = {
  id: number
  name: string
  count?: number | "unreadable"
}

export function FileMergePanel({
  lang,
  accept,
  formats,
  icon: Icon = FileText,
  messages: m,
  files,
  onAdd,
  onRemove,
  sample,
  children,
  fileActions,
  pickerRef,
}: {
  lang: string
  accept: string
  formats: string
  icon?: typeof FileText
  messages: Labels
  files: readonly FileRow[]
  onAdd: (files: File[]) => void
  onRemove: (id: number) => void
  sample?: () => File[]
  children: ReactNode
  pickerRef?: React.RefObject<HTMLButtonElement | null>
  fileActions?: (id: number, index: number) => ReactNode
}) {
  const input = useRef<HTMLInputElement>(null)
  const localPicker = useRef<HTMLButtonElement>(null)
  const picker = pickerRef ?? localPicker
  const [dragging, setDragging] = useState(false)
  const format = useMemo(() => new Intl.NumberFormat(lang), [lang])

  function focusPicker() {
    requestAnimationFrame(() => picker.current?.focus())
  }

  function add(selected: File[]) {
    if (!selected.length) return
    onAdd(selected)
    if (!files.length) focusPicker()
  }

  return (
    <ToolPanelCard
      className={cn(dragging && "ring-2 ring-primary")}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        event.dataTransfer.dropEffect = "copy"
        setDragging(true)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setDragging(false)
      }}
      onDrop={(event) => {
        event.preventDefault()
        setDragging(false)
        add(Array.from(event.dataTransfer.files))
      }}
    >
      <ToolPanelCardContent className="gap-4">
        <input
          ref={input}
          type="file"
          accept={accept}
          multiple
          hidden
          onChange={(event) => {
            add(Array.from(event.currentTarget.files ?? []))
            event.currentTarget.value = ""
          }}
        />
        {files.length ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-medium">{m.files}</h2>
              <Button
                ref={picker}
                variant="outline"
                size="sm"
                className="min-h-11 sm:min-h-8"
                onClick={() => input.current?.click()}
              >
                <Plus aria-hidden="true" data-icon="inline-start" />
                {m.add}
              </Button>
            </div>
            <ul aria-label={m.files} className="divide-y rounded-lg border">
              {files.map(({ id, name, count }, index) => (
                <li
                  key={id}
                  className="flex min-w-0 items-center gap-3 py-2 ps-3 pe-2"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted-foreground"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium wrap-anywhere">
                      <bdi>{name}</bdi>
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 text-xs",
                        count === "unreadable"
                          ? "text-destructive"
                          : "text-muted-foreground"
                      )}
                    >
                      {count === "unreadable" ? (
                        m.unreadable
                      ) : count === undefined ? (
                        m.reading
                      ) : (
                        <>
                          {m.fileItems} <span aria-hidden="true">·</span>{" "}
                          <bdi>{format.format(count)}</bdi>
                        </>
                      )}
                    </p>
                  </div>
                  {fileActions?.(id, index)}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-11 shrink-0 sm:size-8"
                    aria-label={m.remove.replace("{name}", () => name)}
                    onClick={(event) => {
                      onRemove(id)
                      if (event.detail === 0) focusPicker()
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <Button
              ref={picker}
              variant="ghost"
              aria-label={m.choose}
              className="h-auto min-h-44 w-full flex-col gap-2 rounded-lg border border-dashed border-border bg-muted/25 px-4 py-7 whitespace-normal"
              onClick={() => input.current?.click()}
            >
              <Upload
                className="mb-1 size-7 text-muted-foreground"
                aria-hidden="true"
              />
              <span>{m.choose}</span>
              <span className="font-normal text-muted-foreground">
                {m.drop}
              </span>
              <bdi className="mt-1 text-xs font-normal text-muted-foreground">
                {formats}
              </bdi>
            </Button>
            {sample && m.example && (
              <Button
                variant="outline"
                className="h-auto min-h-11 self-center whitespace-normal sm:min-h-8"
                onClick={() => add(sample())}
              >
                {m.example}
              </Button>
            )}
          </>
        )}
        {children}
        <p className="text-xs text-muted-foreground">{m.privacy}</p>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}

export function FileMergeStats({
  stats,
  format,
}: {
  stats: readonly [string, number][]
  format: Intl.NumberFormat
}) {
  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
      {stats.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd className="text-base font-semibold text-foreground">
            {format.format(value)}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function FileMoveButtons({
  name,
  index,
  count,
  messages: m,
  onMove,
}: {
  name: string
  index: number
  count: number
  messages: { up: string; down: string }
  onMove: (index: number, offset: number) => void
}) {
  return (
    <div className="flex shrink-0 flex-col sm:flex-row">
      {[
        { offset: -1, Icon: ArrowUp, label: m.up },
        { offset: 1, Icon: ArrowDown, label: m.down },
      ].map(({ offset, Icon, label }) => (
        <Button
          key={offset}
          variant="ghost"
          size="icon"
          className="size-9 sm:size-8"
          aria-label={label.replace("{name}", () => name)}
          disabled={index + offset < 0 || index + offset >= count}
          onClick={(event) => {
            if (event.detail === 0) {
              const button = event.currentTarget
              requestAnimationFrame(() => {
                const target = !button.disabled
                  ? button
                  : offset < 0
                    ? button.nextElementSibling
                    : button.previousElementSibling
                if (target instanceof HTMLButtonElement) target.focus()
              })
            }
            onMove(index, offset)
          }}
        >
          <Icon aria-hidden="true" />
        </Button>
      ))}
    </div>
  )
}
