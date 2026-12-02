import { useEffect, useId, useRef } from "react"
import type { ChangeEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ArrowDown, ArrowUp, MoreHorizontal, Trash2 } from "@workspace/ui/icons"

import type English from "./messages/en.json"
import { textFields } from "./shot-list"
import type { Shot } from "./shot-list"

export const columns =
  "min-[900px]:grid-cols-[minmax(6.75rem,0.75fr)_minmax(8.25rem,0.9fr)_minmax(8.25rem,1fr)_minmax(12rem,2.3fr)_minmax(4.5rem,0.65fr)_2rem]"

const fieldPlacement = {
  scene: "col-start-1 row-start-2 min-[900px]:col-start-1",
  shot: "col-start-2 row-start-2 min-[900px]:col-start-2",
  size: "col-start-1 row-start-3 min-[900px]:col-start-3",
  description:
    "col-span-2 row-start-4 min-[900px]:col-span-1 min-[900px]:col-start-4",
}

export function ShotRow({
  shot,
  number,
  messages: m,
  dir,
  ready,
  onFocusRequested,
  canMoveEarlier,
  canMoveLater,
  onChange,
  onCapture,
  onMove,
  onRemove,
}: {
  shot: Shot
  number: string
  messages: Omit<typeof English, "article">
  dir: "ltr" | "rtl"
  ready: boolean
  onFocusRequested?: () => void
  canMoveEarlier: boolean
  canMoveLater: boolean
  onChange: (patch: Partial<Omit<Shot, "id">>) => void
  onCapture: (captured: boolean) => void
  onMove: (direction: -1 | 1) => void
  onRemove: () => void
}) {
  const id = useId()
  const firstField = useRef<HTMLInputElement>(null)
  const rowTitle = m.row.replace("{number}", number)

  useEffect(() => {
    if (!onFocusRequested) return
    firstField.current?.focus()
    onFocusRequested()
  }, [onFocusRequested])

  return (
    <li
      aria-label={rowTitle}
      className={`grid min-w-0 grid-cols-2 items-start gap-2.5 rounded-xl border bg-card p-3 min-[900px]:items-center min-[900px]:gap-3 ${columns}`}
    >
      <div className="col-start-1 row-start-1 self-center text-sm font-medium min-[900px]:sr-only">
        {rowTitle}
      </div>
      {textFields.map((field) => {
        const value = shot[field]
        const props = {
          id: id + "-" + field,
          value,
          dir: value ? "auto" : dir,
          disabled: !ready,
          onChange: (
            event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
          ) => onChange({ [field]: event.currentTarget.value }),
        }
        return (
          <div
            key={field}
            className={`grid min-w-0 gap-1.5 min-[900px]:row-start-1 ${fieldPlacement[field]}`}
          >
            <Label
              htmlFor={props.id}
              className="min-w-0 wrap-anywhere min-[900px]:sr-only"
            >
              {m[field]}
            </Label>
            {field === "description" ? (
              <Textarea
                {...props}
                rows={1}
                className="min-h-16 min-[900px]:min-h-9"
              />
            ) : (
              <Input
                {...props}
                ref={field === "scene" ? firstField : undefined}
                className="h-9"
              />
            )}
          </div>
        )
      })}
      <div className="col-start-2 row-start-3 flex min-w-0 items-center gap-2 self-end pb-1.5 min-[900px]:col-start-5 min-[900px]:row-start-1 min-[900px]:justify-center min-[900px]:self-center min-[900px]:pb-0">
        <Checkbox
          id={id + "-captured"}
          data-capture={shot.id}
          checked={shot.captured}
          disabled={!ready}
          className="size-6 shrink-0"
          onCheckedChange={(value) => onCapture(value === true)}
        />
        <Label
          htmlFor={id + "-captured"}
          className="min-w-0 cursor-pointer py-2 min-[900px]:sr-only"
        >
          {m.captured}
        </Label>
      </div>
      <DropdownMenu dir={dir}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            disabled={!ready}
            title={m.actions}
            aria-label={m.actions}
            className="col-start-2 row-start-1 justify-self-end min-[900px]:col-start-6"
          >
            <MoreHorizontal aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-max max-w-[calc(100vw-2rem)]"
        >
          <DropdownMenuItem
            disabled={!canMoveEarlier}
            onSelect={() => onMove(-1)}
          >
            <ArrowUp aria-hidden="true" />
            {m.moveEarlier}
          </DropdownMenuItem>
          <DropdownMenuItem disabled={!canMoveLater} onSelect={() => onMove(1)}>
            <ArrowDown aria-hidden="true" />
            {m.moveLater}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={onRemove}>
            <Trash2 aria-hidden="true" />
            {m.remove}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  )
}
