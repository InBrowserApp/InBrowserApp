import { useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { fileSizeFormatter } from "@workspace/ui/lib/format-file-size"
import { cn } from "@workspace/ui/lib/utils"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"

import type { Photo } from "./compare"
import type messagesEn from "./messages/en.json"

export type Messages = typeof messagesEn
export type Result = { groups: Photo[][]; skipped: number }

export function format(message: string, fields: Record<string, string>) {
  return message.replace(/\{(\w+)\}/g, (_, name: string) => fields[name]!)
}

function PhotoPreview({
  file,
  photo,
  number,
  size,
}: {
  file: File
  photo: Photo
  number: (value: number) => string
  size: (bytes: number) => string
}) {
  const url = useObjectUrl(file)
  return (
    <li className="grid min-w-0 gap-2 rounded-lg border p-2 sm:p-3">
      <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded bg-muted/40">
        {url && (
          <img
            src={url}
            alt={file.name}
            loading="lazy"
            className="size-full object-contain"
          />
        )}
      </div>
      <div className="min-w-0 text-sm">
        <p className="font-medium wrap-anywhere">
          <bdi>{file.name}</bdi>
        </p>
        <p className="flex flex-wrap gap-x-2 text-muted-foreground">
          <bdi className="whitespace-nowrap">
            {number(photo.width)} × {number(photo.height)}
          </bdi>
          <bdi className="whitespace-nowrap">{size(photo.size)}</bdi>
        </p>
        {file.webkitRelativePath && (
          <p className="text-xs wrap-anywhere text-muted-foreground">
            <bdi>
              {file.webkitRelativePath.slice(
                0,
                file.webkitRelativePath.lastIndexOf("/")
              )}
            </bdi>
          </p>
        )}
      </div>
    </li>
  )
}

function GroupPhotos({
  photos,
  files,
  lang,
  more,
}: {
  photos: readonly Photo[]
  files: readonly File[]
  lang: string
  more: string
}) {
  const [count, setCount] = useState(12)
  const number = new Intl.NumberFormat(lang).format
  const size = fileSizeFormatter(lang)
  return (
    <>
      <ul
        className={cn(
          "grid min-w-0 grid-cols-2 gap-2 sm:gap-3",
          photos.length > 2 && "sm:grid-cols-3",
          photos.length > 3 && "lg:grid-cols-4"
        )}
      >
        {photos.slice(0, count).map((photo) => (
          <PhotoPreview
            key={photo.index}
            file={files[photo.index]!}
            photo={photo}
            number={number}
            size={size}
          />
        ))}
      </ul>
      {count < photos.length && (
        <Button
          type="button"
          variant="outline"
          className="self-start"
          onClick={() => setCount(count + 12)}
        >
          {more}
        </Button>
      )}
    </>
  )
}

export function Results({
  result,
  files,
  lang,
  messages: m,
}: {
  result: Result
  files: readonly File[]
  lang: string
  messages: Messages
}) {
  const { groups, skipped } = result
  const [selected, setSelected] = useState(0)
  const [reviewed, setReviewed] = useState<ReadonlySet<number>>(() => new Set())
  const number = new Intl.NumberFormat(lang).format
  const group = groups[selected]
  const isReviewed = reviewed.has(selected)
  const heading = useRef<HTMLHeadingElement>(null)

  function selectGroup(index: number) {
    setSelected(index)
    requestAnimationFrame(() => heading.current?.focus())
  }

  function toggleReview() {
    const next = new Set(reviewed)
    if (isReviewed) {
      next.delete(selected)
    } else {
      next.add(selected)
      const nextIndex = groups.findIndex(
        (_, index) => index > selected && !next.has(index)
      )
      const remaining =
        nextIndex >= 0
          ? nextIndex
          : groups.findIndex((_, index) => !next.has(index))
      if (remaining >= 0) selectGroup(remaining)
    }
    setReviewed(next)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="min-w-0 gap-3">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
          <h2 className="font-semibold">{m.results}</h2>
          {group && (
            <p role="status" className="text-sm text-muted-foreground">
              {format(m.reviewed, {
                reviewed: number(reviewed.size),
                total: number(groups.length),
              })}
            </p>
          )}
        </div>
        {skipped > 0 && (
          <p role="status" className="text-sm text-muted-foreground">
            {format(m.skipped, { count: number(skipped) })}
          </p>
        )}
        {!group ? (
          <p role="status" className="text-sm text-muted-foreground">
            {files.length - skipped < 2 ? m.minimum : m.none}
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
              <h3
                ref={heading}
                tabIndex={-1}
                className="rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring"
              >
                {format(m.group, {
                  current: number(selected + 1),
                  total: number(groups.length),
                })}
              </h3>
              {groups.length > 1 && (
                <div className="flex gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={m.previous}
                    title={m.previous}
                    disabled={selected === 0}
                    onClick={() => selectGroup(selected - 1)}
                  >
                    <ChevronLeft
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={m.next}
                    title={m.next}
                    disabled={selected === groups.length - 1}
                    onClick={() => selectGroup(selected + 1)}
                  >
                    <ChevronRight
                      className="rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              )}
            </div>
            <GroupPhotos
              key={selected}
              photos={group}
              files={files}
              lang={lang}
              more={m.showMore}
            />
            <Button
              type="button"
              variant={isReviewed ? "outline" : "default"}
              className="min-h-10 self-start sm:min-h-8"
              onClick={toggleReview}
            >
              {!isReviewed && (
                <Check data-icon="inline-start" aria-hidden="true" />
              )}
              {isReviewed ? m.reopen : m.confirm}
            </Button>
          </>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
