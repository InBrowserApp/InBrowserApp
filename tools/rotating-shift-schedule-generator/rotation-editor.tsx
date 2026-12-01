import { useId, useRef } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { presets, shiftTypes } from "./core/schedule"
import type { Preset, ShiftType } from "./core/schedule"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
export type DraftBlock = { id: number; shift: ShiftType; days: string }

const selectClass =
  "h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"

type EditorProps = {
  messages: Messages
  lang: string
  blocks: (DraftBlock & { dayCount: number | null })[]
  activePreset: Preset | "custom"
  formatNumber: (value: number) => string
  daysError: string
  onPreset: (value: Preset | "custom") => void
  onUpdate: (
    id: number,
    change: Partial<Pick<DraftBlock, "shift" | "days">>
  ) => void
  onAdd: () => number
  onRemove: (id: number) => void
}

export function RotationEditor({
  messages,
  lang,
  blocks,
  activePreset,
  formatNumber,
  daysError,
  onPreset,
  onUpdate,
  onAdd,
  onRemove,
}: EditorProps) {
  const id = useId()
  const shiftInputs = useRef(new Map<number, HTMLSelectElement>())

  return (
    <section className="grid gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-lg font-semibold">
          {messages.rotation}
        </h2>
        <div className="grid w-full min-w-0 gap-2 min-[450px]:grid-cols-[auto_minmax(0,1fr)] min-[450px]:items-center">
          <Label htmlFor={id + "-preset"}>{messages.preset}</Label>
          <Select
            value={activePreset}
            dir={lang === "ar" || lang === "he" ? "rtl" : "ltr"}
            onValueChange={(value) => onPreset(value as Preset | "custom")}
          >
            <SelectTrigger
              id={id + "-preset"}
              className="min-h-10 w-full min-w-0 text-start whitespace-normal data-[size=default]:h-auto [&>[data-slot=select-value]]:line-clamp-none [&>[data-slot=select-value]]:block"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              position="popper"
              className="w-(--radix-select-trigger-width) max-w-[calc(100vw-2rem)]"
            >
              {(Object.keys(presets) as Preset[]).map((preset) => (
                <SelectItem
                  key={preset}
                  value={preset}
                  className="whitespace-normal"
                >
                  {messages[preset]}
                </SelectItem>
              ))}
              <SelectItem value="custom">{messages.custom}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="divide-y">
        {blocks.map((block, index) => {
          const blockId = `${id}-${block.id}`
          const blockNumber = formatNumber(index + 1)
          const invalid = block.days.trim() !== "" && block.dayCount === null

          return (
            <fieldset
              key={block.id}
              aria-label={messages.block.replace("{number}", blockNumber)}
              className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-end gap-x-2 gap-y-2 py-3 first:pt-0 last:pb-0 min-[450px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_auto]"
            >
              <div className="col-span-full grid min-w-0 gap-2 min-[450px]:col-span-1">
                <Label htmlFor={blockId + "-shift"}>{messages.shift}</Label>
                <select
                  id={blockId + "-shift"}
                  ref={(input) => {
                    if (input) shiftInputs.current.set(block.id, input)
                    else shiftInputs.current.delete(block.id)
                  }}
                  value={block.shift}
                  className={selectClass}
                  onChange={(event) =>
                    onUpdate(block.id, {
                      shift: event.currentTarget.value as ShiftType,
                    })
                  }
                >
                  {shiftTypes.map((shift) => (
                    <option key={shift} value={shift}>
                      {messages[shift]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid min-w-0 gap-2">
                <Label htmlFor={blockId + "-days"}>{messages.days}</Label>
                <Input
                  id={blockId + "-days"}
                  className="h-10"
                  dir="ltr"
                  inputMode="numeric"
                  value={block.days}
                  aria-invalid={invalid || undefined}
                  aria-describedby={invalid ? blockId + "-error" : undefined}
                  onChange={(event) =>
                    onUpdate(block.id, { days: event.currentTarget.value })
                  }
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-10"
                disabled={blocks.length === 1}
                aria-label={messages.removeBlock.replace(
                  "{number}",
                  blockNumber
                )}
                onClick={() => {
                  const neighbor = blocks[index + 1] ?? blocks[index - 1]
                  onRemove(block.id)
                  if (neighbor) shiftInputs.current.get(neighbor.id)?.focus()
                }}
              >
                <Trash2 aria-hidden="true" />
              </Button>
              {invalid && (
                <p
                  id={blockId + "-error"}
                  className="col-span-full text-sm text-destructive"
                >
                  {daysError}
                </p>
              )}
            </fieldset>
          )
        })}
      </div>

      <Button
        type="button"
        variant="outline"
        className="justify-self-start"
        onClick={() => {
          const added = onAdd()
          requestAnimationFrame(() => shiftInputs.current.get(added)?.focus())
        }}
      >
        <Plus aria-hidden="true" />
        {messages.addBlock}
      </Button>
    </section>
  )
}
