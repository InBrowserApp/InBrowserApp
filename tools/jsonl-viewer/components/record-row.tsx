import { useMemo, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { ChevronDown, ChevronRight, TriangleAlert } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { formatJsonLine, type JsonLine } from "../core/json-lines"
import type Messages from "../messages/en.json"

export function RecordRow({
  line,
  label,
  messages: m,
}: {
  line: JsonLine
  label: string
  messages: typeof Messages
}) {
  const [open, setOpen] = useState(false)
  const { raw, error } = line
  const detail = useMemo(
    () => (open && !error ? formatJsonLine(raw) : raw),
    [open, error, raw]
  )
  const errorMessage =
    error?.kind === "syntax"
      ? error.message
      : error?.kind === "bom"
        ? m.bom
        : m.emptyLine
  const preview = raw.length > 320 ? `${raw.slice(0, 320)}…` : raw

  return (
    <details
      className="group/record border-b last:border-b-0"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        className={cn(
          "flex min-h-11 cursor-pointer list-none items-center gap-2 px-2.5 py-2 hover:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:gap-3 [&::-webkit-details-marker]:hidden",
          error && "bg-destructive/5 hover:bg-destructive/10"
        )}
      >
        <ChevronRight
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground group-open/record:hidden rtl:rotate-180"
        />
        <ChevronDown
          aria-hidden="true"
          className="hidden size-4 shrink-0 text-muted-foreground group-open/record:block"
        />
        <span className="min-w-12 shrink-0 text-xs font-medium text-muted-foreground tabular-nums">
          {label}
        </span>
        <code
          dir="ltr"
          className="min-w-0 flex-1 truncate text-start font-mono text-xs"
        >
          {preview}
        </code>
        {error && (
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-destructive">
            <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0" />
            {m.invalid}
          </span>
        )}
      </summary>
      {open && (
        <div className="grid gap-2 px-3 pt-2 pb-3">
          {error && (
            <p dir="auto" className="text-sm wrap-anywhere text-destructive">
              {errorMessage}
            </p>
          )}
          {error?.kind !== "blank" && (
            <pre
              dir="ltr"
              className="max-h-64 overflow-auto rounded-md bg-muted/65 p-3 font-mono text-xs leading-5"
            >
              <code>{detail}</code>
            </pre>
          )}
          {raw && (
            <div className="flex justify-end">
              <ToolCopyButton
                value={raw}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                variant="ghost"
              />
            </div>
          )}
        </div>
      )}
    </details>
  )
}
