import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { ArrowDown, ArrowUp, X } from "@workspace/ui/icons"

import type englishMessages from "./messages/en.json"

export type Clip = { file: File; id: number }

export function Playlist({
  clips,
  disabled,
  formatter,
  messages: m,
  onMove,
  onRemove,
}: {
  clips: Clip[]
  disabled: boolean
  formatter: Intl.NumberFormat
  messages: typeof englishMessages
  onMove: (from: number, to: number) => void
  onRemove: (id: number) => void
}) {
  const labelId = useId()
  function label(template: string, file: File) {
    return template.replace("{file}", () => file.name)
  }

  return (
    <div className="grid gap-2">
      <h2 id={labelId} className="text-sm font-semibold">
        {m.order}
      </h2>
      <p className="text-sm text-muted-foreground">{m.orderHint}</p>
      <ol aria-labelledby={labelId} className="grid gap-2">
        {clips.map(({ file, id }, index) => (
          <li
            key={id}
            className="flex min-w-0 flex-wrap items-center gap-x-3 rounded-lg border px-3 py-1.5"
          >
            <span
              className="w-6 text-sm text-muted-foreground tabular-nums"
              aria-hidden="true"
            >
              {formatter.format(index + 1)}.
            </span>
            <bdi
              className="line-clamp-2 min-w-0 grow basis-24 text-sm font-medium wrap-anywhere"
              title={file.name}
            >
              {file.name}
            </bdi>
            <div className="ms-auto flex items-center gap-0.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-10"
                aria-label={label(m.moveUp, file)}
                title={label(m.moveUp, file)}
                disabled={disabled || index === 0}
                onClick={() => onMove(index, index - 1)}
              >
                <ArrowUp aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-10"
                aria-label={label(m.moveDown, file)}
                title={label(m.moveDown, file)}
                disabled={disabled || index === clips.length - 1}
                onClick={() => onMove(index, index + 1)}
              >
                <ArrowDown aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-10"
                aria-label={label(m.remove, file)}
                title={label(m.remove, file)}
                disabled={disabled}
                onClick={() => onRemove(id)}
              >
                <X aria-hidden="true" />
              </Button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
