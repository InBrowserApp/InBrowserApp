import { useRef } from "react"
import type { ReactNode } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import {
  LayoutGrid,
  Plus,
  RefreshCcw,
  Ruler,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { blankPart, changeUnit, partId } from "./core/draft"
import type { Draft, DraftPart } from "./core/draft"
import { interpolate } from "./messages"
import type { Messages } from "./messages"

const selectClass =
  "h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring"
const fieldClass = "grid min-w-0 gap-1 text-xs text-muted-foreground"

function NumberField({
  label,
  value,
  onChange,
  whole = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  whole?: boolean
}) {
  return (
    <label className={fieldClass}>
      {label}
      <Input
        className="text-foreground tabular-nums"
        type="text"
        inputMode={whole ? "numeric" : "decimal"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        dir="ltr"
      />
    </label>
  )
}

function SelectField<T extends string>({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: T
  onChange: (value: T) => void
  children: ReactNode
}) {
  return (
    <label className={fieldClass}>
      {label}
      <select
        className={selectClass}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
      >
        {children}
      </select>
    </label>
  )
}

function GrainOptions({ messages: m }: { messages: Messages }) {
  return (
    <>
      <option value="lengthwise">{m.lengthwise}</option>
      <option value="widthwise">{m.widthwise}</option>
    </>
  )
}

function PartRow({
  part,
  messages: m,
  onChange,
  onRemove,
  onNameRef,
}: {
  part: DraftPart
  messages: Messages
  onChange: (part: DraftPart) => void
  onRemove: () => void
  onNameRef: (input: HTMLInputElement | null) => void
}) {
  return (
    <div
      role="group"
      aria-label={part.id}
      className="grid gap-2 border-t border-border pt-3"
    >
      <div className="flex items-center gap-2">
        <bdi className="rounded-md bg-muted px-1.5 py-1 font-mono text-xs font-semibold">
          {part.id}
        </bdi>
        <Input
          ref={onNameRef}
          aria-label={m.name}
          placeholder={m.name}
          value={part.name}
          onChange={(event) => onChange({ ...part, name: event.target.value })}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={interpolate(m.removePart, "id", part.id)}
          onClick={onRemove}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,1.6fr)] items-end gap-2">
        {(["length", "width", "quantity"] as const).map((field) => (
          <NumberField
            key={field}
            label={m[field]}
            value={part[field]}
            whole={field === "quantity"}
            onChange={(value) => onChange({ ...part, [field]: value })}
          />
        ))}
        <SelectField
          label={m.partGrain}
          value={part.grain}
          onChange={(grain) => onChange({ ...part, grain })}
        >
          <option value="either">{m.either}</option>
          <GrainOptions messages={m} />
        </SelectField>
      </div>
    </div>
  )
}

export function Settings({
  draft,
  messages: m,
  error,
  canUndoClear,
  onToggleClear,
  onChange,
  onReset,
  onSubmit,
}: {
  draft: Draft
  messages: Messages
  error: string | undefined
  canUndoClear: boolean
  onToggleClear: () => void
  onChange: (draft: Draft) => void
  onReset: () => void
  onSubmit: () => void
}) {
  const nextPart = useRef(draft.parts.length + 1)
  const examplePartCount = useRef(draft.parts.length)
  const focusPart = useRef<string>(null)
  const ClearIcon = canUndoClear ? Undo2 : Trash2

  function addPart() {
    if (draft.parts.length === 0) nextPart.current = 1
    const id = partId(nextPart.current++)
    focusPart.current = id
    onChange({ ...draft, parts: [...draft.parts, blankPart(id)] })
  }

  function updateStock(change: Partial<Draft["stock"]>) {
    onChange({ ...draft, stock: { ...draft.stock, ...change } })
  }

  return (
    <form
      className="grid min-w-0 gap-4"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <Card>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="flex items-center gap-2 self-center font-heading text-base font-semibold">
              <Ruler
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              {m.stock}
            </h2>
            <SelectField
              label={m.units}
              value={draft.unit}
              onChange={(unit) => onChange(changeUnit(draft, unit))}
            >
              <option value="mm">mm</option>
              <option value="in">in</option>
            </SelectField>
          </div>
          <div className="grid grid-cols-2 items-end gap-3">
            {(["length", "width", "kerf"] as const).map((field) => (
              <NumberField
                key={field}
                label={`${m[field]} (${draft.unit})`}
                value={draft.stock[field]}
                onChange={(value) => updateStock({ [field]: value })}
              />
            ))}
            <SelectField
              label={m.stockGrain}
              value={draft.stock.grain}
              onChange={(grain) => updateStock({ grain })}
            >
              <GrainOptions messages={m} />
            </SelectField>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="grid gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-heading text-base font-semibold">
              <LayoutGrid
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              {m.parts}
            </h2>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                nextPart.current = examplePartCount.current + 1
                onReset()
              }}
            >
              <RefreshCcw aria-hidden="true" />
              {m.example}
            </Button>
          </div>
          {draft.parts.map((part) => (
            <PartRow
              key={part.id}
              part={part}
              messages={m}
              onChange={(value) => {
                const parts = draft.parts.map((row) =>
                  row === part ? value : row
                )
                onChange({ ...draft, parts })
              }}
              onRemove={() => {
                const parts = draft.parts.filter((row) => row !== part)
                onChange({ ...draft, parts })
              }}
              onNameRef={(input) => {
                if (input && focusPart.current === part.id) {
                  input.focus()
                  focusPart.current = null
                }
              }}
            />
          ))}
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" onClick={addPart}>
              <Plus aria-hidden="true" />
              {m.addPart}
            </Button>
            {(draft.parts.length > 0 || canUndoClear) && (
              <Button type="button" variant="ghost" onClick={onToggleClear}>
                <ClearIcon aria-hidden="true" />
                {canUndoClear ? m.undoClear : m.clearParts}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button size="lg" type="submit">
        {m.calculate}
      </Button>
    </form>
  )
}
