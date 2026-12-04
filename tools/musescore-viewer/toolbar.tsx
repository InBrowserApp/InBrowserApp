import { useState } from "react"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/ui/popover"
import {
  ChevronLeft,
  ChevronRight,
  ListMusic,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import type { Messages, ScoreInfo } from "./types"

export function Toolbar({
  info,
  lang,
  messages: m,
  part,
  page,
  count,
  zoom,
  onPart,
  onPage,
  onZoom,
}: {
  info: ScoreInfo
  lang: string
  messages: Messages
  part: number
  page: number
  count: number
  zoom: number
  onPart: (part: number) => void
  onPage: (page: number) => void
  onZoom: (zoom: number) => void
}) {
  const number = new Intl.NumberFormat(lang)
  const [editing, setEditing] = useState<string>()
  function commit() {
    if (editing !== undefined) {
      const value = Number(editing)
      if (Number.isInteger(value) && value >= 1 && value <= count)
        onPage(value - 1)
      setEditing(undefined)
    }
  }
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b px-2 py-1">
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {info.parts.length > 0 && (
          <label className="flex min-w-0 flex-wrap items-center gap-2 text-sm">
            {m.part}
            <select
              value={part}
              className="h-8 w-40 max-w-full rounded-md border bg-background px-1.5 text-sm"
              onChange={(event) => onPart(Number(event.target.value))}
            >
              <option value={-1}>{m.fullScore}</option>
              {info.parts.map(({ id, title }, index) => (
                <option key={id} value={id}>
                  {title || `${m.part} ${number.format(index + 1)}`}
                </option>
              ))}
            </select>
          </label>
        )}
        {!!info.instruments.length && (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="gap-1.5"
              >
                <ListMusic aria-hidden="true" />
                {m.instruments}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              portal={false}
              className="w-64 max-w-[calc(100vw-2rem)] p-2"
            >
              <ul className="max-h-64 overflow-y-auto overscroll-contain text-sm">
                {info.instruments.map((name, index) => (
                  <li
                    key={index}
                    className="border-b px-2 py-1.5 last:border-none"
                  >
                    <bdi>{name}</bdi>
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>
        )}
      </div>
      {count > 1 && (
        <div className="flex items-center gap-1">
          <DocumentIconButton
            label={m.previous}
            disabled={page === 0}
            onClick={() => onPage(page - 1)}
          >
            <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
          </DocumentIconButton>
          <input
            aria-label={m.page}
            type="number"
            inputMode="numeric"
            min={1}
            max={count}
            value={editing ?? page + 1}
            dir="ltr"
            className="h-8 w-14 rounded-md border bg-background px-1 text-center text-sm tabular-nums"
            onChange={(event) => setEditing(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => {
              if (event.key === "Enter") commit()
              if (event.key === "Escape") setEditing(undefined)
            }}
          />
          <span className="text-xs text-muted-foreground">
            {m.pageCount.replace("{count}", number.format(count))}
          </span>
          <DocumentIconButton
            label={m.next}
            disabled={page + 1 >= count}
            onClick={() => onPage(page + 1)}
          >
            <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
          </DocumentIconButton>
        </div>
      )}
      <div className="ms-auto flex items-center">
        <DocumentIconButton
          label={m.zoomOut}
          disabled={zoom <= 75}
          onClick={() => onZoom(zoom - 25)}
        >
          <ZoomOut aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.zoomIn}
          disabled={zoom >= 200}
          onClick={() => onZoom(zoom + 25)}
        >
          <ZoomIn aria-hidden="true" />
        </DocumentIconButton>
        <DocumentIconButton
          label={m.fit}
          aria-pressed={zoom === 100}
          className="aria-pressed:bg-accent"
          onClick={() => onZoom(100)}
        >
          <Maximize2 aria-hidden="true" />
        </DocumentIconButton>
      </div>
    </div>
  )
}
