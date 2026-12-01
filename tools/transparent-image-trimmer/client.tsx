import { useEffect, useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, ImageIcon, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportTrimmed, isAnimated, openImage, type OpenImage } from "./image"
import type { Messages } from "./messages"
import { Previews } from "./previews"

type Status =
  | "idle"
  | "opening"
  | "loadError"
  | "animated"
  | "exporting"
  | "exportError"

export default function TransparentImageTrimmer({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [file, setFile] = useState<File>()
  const [image, setImage] = useState<OpenImage | null>(null)
  const [paddingInput, setPaddingInput] = useState("0")
  const [status, setStatus] = useState<Status>("idle")
  const request = useRef<File | undefined>(undefined)
  const paddingId = useId()
  const padding = Number(paddingInput)
  const validPadding = Number.isSafeInteger(padding) && padding >= 0
  const error =
    status === "loadError" || status === "animated" || status === "exportError"
      ? m[status]
      : undefined
  const unchanged =
    image?.crop &&
    image.crop.width === image.source.width &&
    image.crop.height === image.source.height

  useEffect(() => () => image?.source.cleanup?.(), [image])
  useEffect(
    () => () => {
      request.current = undefined
    },
    []
  )

  async function choose(next: File) {
    request.current = next
    setFile(next)
    setImage(null)
    setStatus("opening")
    try {
      const animated = await isAnimated(next)
      if (request.current !== next) return
      if (animated) {
        setStatus("animated")
        return
      }
      const prepared = await openImage(next, () => request.current === next)
      if (request.current !== next) {
        prepared?.source.cleanup?.()
        return
      }
      setImage(prepared)
      setStatus("idle")
    } catch {
      if (request.current === next) setStatus("loadError")
    }
  }

  async function download() {
    if (!file || !image?.crop || !validPadding) return
    setStatus("exporting")
    try {
      const blob = await exportTrimmed(image.source, image.crop, padding)
      if (request.current !== file) return
      const name = file.name.replace(/\.[^.]+$/, "") || "image"
      downloadBlob(blob, `${name}-trimmed.png`)
      setStatus("idle")
    } catch {
      if (request.current === file) setStatus("exportError")
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={file?.name ?? ""}
        accept="image/png,image/webp,.png,.webp"
        formats="PNG · WebP"
        labels={m}
        icon={ImageIcon}
        onFile={(next) => void choose(next)}
      />
      {status === "opening" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.opening}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {image && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            {image.crop ? (
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="grid gap-2">
                  <Label htmlFor={paddingId}>{m.padding}</Label>
                  <Input
                    id={paddingId}
                    type="number"
                    inputMode="numeric"
                    dir="ltr"
                    min={0}
                    step={1}
                    value={paddingInput}
                    onChange={(event) => {
                      setPaddingInput(event.currentTarget.value)
                      if (status === "exportError") setStatus("idle")
                    }}
                    aria-invalid={!validPadding}
                    aria-describedby={`${paddingId}-hint`}
                    className="min-h-11 w-28 sm:min-h-9"
                  />
                  <p
                    id={`${paddingId}-hint`}
                    className="text-sm text-muted-foreground"
                  >
                    {m.paddingHint}
                  </p>
                </div>
                <Button
                  type="button"
                  disabled={!validPadding || status === "exporting"}
                  onClick={() => void download()}
                  className="h-auto min-h-11 whitespace-normal sm:min-h-9"
                >
                  {status === "exporting" ? (
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Download aria-hidden="true" />
                  )}
                  {status === "exporting" ? m.exporting : m.download}
                </Button>
              </div>
            ) : (
              <p role="status" className="text-sm text-muted-foreground">
                {m.empty}
              </p>
            )}
            {unchanged && padding === 0 && (
              <p role="status" className="text-sm text-muted-foreground">
                {m.tight}
              </p>
            )}
            <Previews
              image={image}
              padding={validPadding ? padding : 0}
              lang={lang}
              compare={!unchanged || (validPadding && padding > 0)}
              messages={m}
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
