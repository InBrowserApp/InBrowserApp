import { useRef, useState, type DragEvent } from "react"

import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
  ToolPanelCardFooter,
} from "@workspace/ui/components/tool/tool-panel-card"
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/ui/empty"
import {
  ImageIcon,
  ImageUp,
  LoaderCircle,
  Sparkles,
  Trash2,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { PNG_MIME_TYPE } from "../core/png-optimizer"
import { useObjectUrl } from "./object-url"
import { formatBytes } from "./utils"

import type { PngOptimizerMessages } from "./types"

type UploadCardProps = Readonly<{
  files: File[]
  isOptimizing: boolean
  messages: PngOptimizerMessages
  onFilesSelected: (files: File[]) => void
  onOptimize: () => void
  onStop: () => void
}>

function UploadCard({
  files,
  isOptimizing,
  messages,
  onFilesSelected,
  onOptimize,
  onStop,
}: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const openButton = useRef<HTMLButtonElement>(null)
  const [isDraggingOver, setIsDraggingOver] = useState(false)
  const selectedFile = files.length === 1 ? files[0]! : null
  const selectedFileUrl = useObjectUrl(selectedFile)

  function openFilePicker() {
    inputRef.current?.click()
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    if (isOptimizing) return
    event.dataTransfer.dropEffect = "copy"
    setIsDraggingOver(true)
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDraggingOver(false)
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDraggingOver(false)
    if (!isOptimizing && event.dataTransfer.files?.length) {
      onFilesSelected(Array.from(event.dataTransfer.files))
    }
  }

  return (
    <ToolPanelCard>
      <CardHeader className="border-b">
        <CardTitle>{messages.uploadTitle}</CardTitle>
        <CardDescription>{messages.uploadDescription}</CardDescription>
      </CardHeader>
      <ToolPanelCardContent
        className="gap-4"
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <button
          ref={openButton}
          aria-label={messages.chooseFileLabel}
          className="flex w-full rounded-lg text-start outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-default"
          disabled={isOptimizing}
          onClick={openFilePicker}
          type="button"
        >
          {selectedFile ? (
            <div
              className={cn(
                "grid min-h-72 flex-1 gap-4 rounded-lg border border-dashed border-border/80 bg-muted/20 p-4 transition-colors sm:grid-cols-[12rem_minmax(0,1fr)]",
                isDraggingOver && "border-primary bg-primary/5"
              )}
            >
              <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-md border bg-background">
                {selectedFileUrl ? (
                  <img
                    alt={selectedFile.name}
                    className="max-h-44 w-full object-contain"
                    height={256}
                    src={selectedFileUrl}
                    width={384}
                  />
                ) : (
                  <ImageIcon
                    aria-hidden="true"
                    className="text-muted-foreground"
                  />
                )}
              </div>
              <div className="flex min-w-0 flex-col justify-center gap-3">
                <Badge className="w-fit" variant="secondary">
                  {messages.selectedFileLabel}
                </Badge>
                <div className="min-w-0">
                  <p className="font-medium wrap-anywhere">
                    <bdi>{selectedFile.name}</bdi>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {messages.fileSizeLabel}: {formatBytes(selectedFile.size)}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {messages.replaceFileLabel}
                </p>
              </div>
            </div>
          ) : (
            <Empty
              className={cn(
                "min-h-48 flex-1 border border-dashed border-border/80 bg-muted/30 transition-colors hover:border-foreground/20 hover:bg-muted/45",
                isDraggingOver && "border-primary bg-primary/5"
              )}
            >
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <ImageUp aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>
                  {files.length > 1
                    ? messages.batchSelected.replace(
                        "{total}",
                        String(files.length)
                      )
                    : messages.dropzoneTitle}
                </EmptyTitle>
                <EmptyDescription>
                  {files.length > 1
                    ? messages.replaceFileLabel
                    : messages.dropzoneDescription}
                </EmptyDescription>
                {files.length === 0 && (
                  <EmptyDescription>{messages.pngOnlyLabel}</EmptyDescription>
                )}
              </EmptyHeader>
            </Empty>
          )}
        </button>

        <input
          ref={inputRef}
          accept={`${PNG_MIME_TYPE},.png`}
          className="hidden"
          data-testid="png-optimizer-input"
          disabled={isOptimizing}
          multiple
          name="png-optimizer-file"
          onChange={(event) => {
            if (event.target.files?.length) {
              onFilesSelected(Array.from(event.target.files))
            }
            event.target.value = ""
          }}
          type="file"
        />
      </ToolPanelCardContent>
      <ToolPanelCardFooter className="flex-wrap justify-end gap-2 border-t">
        {isOptimizing ? (
          <Button onClick={onStop} type="button" variant="outline">
            {messages.cancelButtonLabel}
          </Button>
        ) : files.length > 0 ? (
          <Button
            onClick={() => {
              onFilesSelected([])
              openButton.current?.focus({ preventScroll: true })
            }}
            type="button"
            variant="outline"
          >
            <Trash2 aria-hidden="true" data-icon="inline-start" />
            {messages.clearFileLabel}
          </Button>
        ) : null}
        <Button
          disabled={!files.length || isOptimizing}
          onClick={onOptimize}
          type="button"
        >
          {isOptimizing ? (
            <LoaderCircle
              aria-hidden="true"
              className="animate-spin motion-reduce:animate-none"
              data-icon="inline-start"
            />
          ) : (
            <Sparkles aria-hidden="true" data-icon="inline-start" />
          )}
          {isOptimizing
            ? messages.optimizingButtonLabel
            : messages.optimizeButtonLabel}
        </Button>
      </ToolPanelCardFooter>
    </ToolPanelCard>
  )
}

export { UploadCard }
