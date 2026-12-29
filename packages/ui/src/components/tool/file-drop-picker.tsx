import { useRef, useState, type Ref } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { File, Upload } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

export type FileDropPickerLabels = {
  chooseFile: string
  changeFile: string
  dropHint: string
  privacy?: string
}

type FileSelection =
  | { onFile: (file: File) => void; onFiles?: never; multiple?: never }
  | { onFile?: never; onFiles: (files: File[]) => void; multiple?: boolean }

export function FileDropPicker({
  name,
  compactName,
  buttonRef,
  accept,
  formats,
  icon: Icon = File,
  labels,
  example,
  onFile,
  onFiles,
  multiple = Boolean(onFiles),
}: {
  name: string
  compactName?: boolean
  buttonRef?: Ref<HTMLButtonElement>
  accept: string
  formats: string
  icon?: typeof File
  labels: FileDropPickerLabels
  example?: { label: string; onClick: () => void }
} & FileSelection) {
  const input = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  function pick(files: FileList | null) {
    if (!files?.length) return
    if (onFiles) onFiles(Array.from(files))
    else onFile(files[0]!)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div
          className={cn(
            "rounded-lg border border-dashed bg-muted/25 transition-colors",
            dragging && "border-primary bg-primary/5"
          )}
          onDragOver={(event) => {
            if (!event.dataTransfer.types.includes("Files")) return
            event.preventDefault()
            event.dataTransfer.dropEffect = "copy"
            setDragging(true)
          }}
          onDragLeave={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            )
              setDragging(false)
          }}
          onDrop={(event) => {
            event.preventDefault()
            setDragging(false)
            pick(event.dataTransfer.files)
          }}
        >
          <input
            ref={input}
            type="file"
            accept={accept}
            multiple={multiple}
            className="hidden"
            onChange={(event) => {
              pick(event.currentTarget.files)
              event.currentTarget.value = ""
            }}
          />
          <div className={cn(name && "flex flex-wrap items-center gap-3 p-3")}>
            {name && (
              <>
                <Icon
                  className="size-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <p
                  className={cn(
                    "min-w-0 flex-1 basis-24 font-medium wrap-anywhere",
                    compactName && "line-clamp-2"
                  )}
                  title={compactName ? name : undefined}
                >
                  <bdi>{name}</bdi>
                </p>
              </>
            )}
            <Button
              ref={buttonRef}
              type="button"
              variant={name ? "outline" : "ghost"}
              aria-label={name ? undefined : labels.chooseFile}
              className={
                name
                  ? "min-h-11 sm:min-h-0"
                  : "h-auto min-h-40 w-full flex-col gap-2 px-4 py-6 whitespace-normal"
              }
              onClick={() => input.current?.click()}
            >
              {name ? (
                labels.changeFile
              ) : (
                <>
                  <Upload
                    className="mb-1 size-7 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span>{labels.chooseFile}</span>
                  <span className="font-normal text-muted-foreground">
                    {labels.dropHint}
                  </span>
                  <bdi className="mt-1 text-xs font-normal text-muted-foreground">
                    {formats}
                  </bdi>
                </>
              )}
            </Button>
          </div>
        </div>
        {!name && example && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11 self-center sm:min-h-8"
            onClick={example.onClick}
          >
            {example.label}
          </Button>
        )}
        {labels.privacy && (
          <p className="text-center text-xs text-muted-foreground">
            {labels.privacy}
          </p>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
