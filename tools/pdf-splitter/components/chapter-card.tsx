import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@workspace/ui/components/ui/card"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@workspace/ui/components/ui/toggle-group"
import { Bookmark, FileText, Scissors } from "@workspace/ui/icons"
import type { PdfSplitterMessages } from "../client/types"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import type { SplitResult } from "./results-card"
import type { Chapter } from "../core/chapters"
import { formatTemplate } from "./page-grid"

export function SplitMethod({
  messages: m,
  level,
  firstLevel,
  onChange,
}: {
  messages: PdfSplitterMessages
  level: number | null
  firstLevel: number
  onChange: (value: number | null) => void
}) {
  const item =
    "min-h-11 h-auto min-w-0 wrap-anywhere gap-2 px-2 py-2 text-center leading-tight whitespace-normal sm:min-h-9"
  return (
    <ToggleGroup
      type="single"
      aria-label={m.splitMethod}
      className="grid w-full grid-cols-2 items-stretch"
      variant="outline"
      value={level === null ? "manual" : "bookmarks"}
      onValueChange={(value) => {
        if (value) onChange(value === "manual" ? null : firstLevel)
      }}
    >
      <ToggleGroupItem className={item} value="manual">
        <FileText aria-hidden="true" />
        {m.rangeLabel}
      </ToggleGroupItem>
      <ToggleGroupItem className={item} value="bookmarks">
        <Bookmark aria-hidden="true" />
        {m.byBookmarks}
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export function ChapterCard({
  messages: m,
  chapters,
  result,
  levels,
  level,
  onLevel,
  onGenerate,
  isGenerating,
}: {
  messages: PdfSplitterMessages
  chapters: Chapter[]
  result: SplitResult | null
  levels: number[]
  level: number
  onLevel: (value: number) => void
  onGenerate: () => void
  isGenerating: boolean
}) {
  return (
    <Card className="gap-4 py-5">
      <CardHeader className="px-5">
        <CardTitle>{m.chapterTitle}</CardTitle>
        <CardDescription>
          {chapters.length ? m.chapterHint : m.noBookmarks}
        </CardDescription>
      </CardHeader>
      {chapters.length > 0 && (
        <CardContent className="grid min-w-0 gap-4 px-5">
          {levels.length > 1 && (
            <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
              {m.depth}
              <select
                className="min-h-11 max-w-full rounded-md border border-input bg-background px-3 sm:min-h-9"
                value={level}
                onChange={(e) => onLevel(Number(e.currentTarget.value))}
              >
                {levels.map((n) => (
                  <option key={n} value={n}>
                    {formatTemplate(m.level, { level: n })}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="min-w-0 overflow-hidden rounded-lg border text-sm">
            <div className="flex justify-between gap-2 bg-muted/50 px-3 py-2 font-medium">
              <span aria-live="polite">
                {formatTemplate(m.resultFileCount, { count: chapters.length })}
              </span>
              <span>{m.rangeLabel}</span>
            </div>
            <ol
              className="max-h-72 overflow-y-auto"
              aria-label={m.chapterTitle}
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Scroll longer chapter lists with the keyboard.
              tabIndex={0}
            >
              {chapters.map(({ start, end, name }) => (
                <li
                  key={start}
                  className="flex items-start justify-between gap-3 border-t px-3 py-2"
                >
                  <bdi className="min-w-0 wrap-anywhere" dir="ltr">
                    {name}
                  </bdi>
                  <bdi dir="ltr" className="shrink-0 tabular-nums">
                    {start === end ? start : `${start}–${end}`}
                  </bdi>
                </li>
              ))}
            </ol>
          </div>
          {result ? (
            <div className="grid [&_a]:h-auto [&_a]:min-h-11 [&_a]:whitespace-normal sm:[&_a]:min-h-9">
              <DocumentDownload
                file={result.blob}
                filename={result.filename}
                label={m.downloadZip}
                focusOnReady
              />
            </div>
          ) : chapters.length > 1 ? (
            <Button
              onClick={onGenerate}
              className="h-auto min-h-11 whitespace-normal sm:min-h-9"
              disabled={isGenerating}
            >
              <Scissors aria-hidden="true" />
              {isGenerating ? m.generating : m.createZip}
            </Button>
          ) : (
            <p role="status" className="text-sm text-muted-foreground">
              {m.singleChapter}
            </p>
          )}
        </CardContent>
      )}
    </Card>
  )
}
