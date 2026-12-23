import { useCallback, useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, Eraser } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { processImage, sample } from "./core/invert"
import type english from "./messages/en.json"
export type Messages = typeof english

type Photo = { file?: File; png: Blob; width: number; height: number }
function Preview({ blob, title }: { blob?: Blob; title: string }) {
  const url = useObjectUrl(blob ?? null)
  const src = blob ? url : sample
  return (
    <figure className="grid min-w-0 content-start gap-2">
      <figcaption className="text-sm font-medium">{title}</figcaption>
      <div className="flex min-h-28 items-center justify-center overflow-hidden rounded-xl border bg-muted bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[20px_20px]">
        {src && (
          <img
            src={src}
            alt={title}
            className="block h-auto max-h-[32svh] max-w-full object-contain md:max-h-[55svh]"
          />
        )}
      </div>
    </figure>
  )
}
const button = "h-auto min-h-11 max-w-full whitespace-normal"
export default function InvertImageColors({
  messages: m,
}: {
  messages: Messages
}) {
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [status, setStatus] = useState<
    "processing" | "failed" | "saveError" | null
  >(null)
  const container = useRef<HTMLDivElement>(null)
  const sequence = useRef(0)
  const open = useCallback(async (file?: File) => {
    const id = ++sequence.current
    const active = () => sequence.current === id
    setPhoto(null)
    setStatus("processing")
    try {
      const result = await processImage(file, active)
      if (!active() || !result) return
      const { png, width, height } = result
      if (!png) {
        setStatus("saveError")
        return
      }
      setPhoto({ file, png, width, height })
      setStatus(null)
    } catch {
      if (active()) setStatus("failed")
    }
  }, [])
  useEffect(() => {
    function paste(event: ClipboardEvent) {
      if (
        event.defaultPrevented ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest("input, textarea")))
      )
        return
      const file = event.clipboardData?.files[0]
      if (file?.type.startsWith("image/")) {
        event.preventDefault()
        void open(file)
      }
    }
    document.addEventListener("paste", paste)
    return () => {
      sequence.current = sequence.current + 1
      document.removeEventListener("paste", paste)
    }
  }, [open])
  const name = photo?.file?.name || m.sampleName
  return (
    <div
      ref={container}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <FileDropPicker
        name={photo ? name : ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        formats="PNG · JPEG · WebP · ≤ 64 MiB · ≤ 16 MP · ≤ 8192 × 8192 px"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      <div
        role="status"
        className={status === "processing" ? "text-sm" : "sr-only"}
      >
        {status === "processing"
          ? m.processing
          : photo
            ? `${m.inverted} · ${photo.width} × ${photo.height} px`
            : ""}
      </div>
      {status && status !== "processing" && (
        <p role="alert" className="text-sm text-destructive">
          {m[status]}
        </p>
      )}
      {photo && (
        <>
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            <Preview blob={photo.file} title={m.original} />
            <Preview blob={photo.png} title={m.inverted} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <bdi className="text-sm text-muted-foreground">
              {photo.width} × {photo.height} px
            </bdi>
            <div className="flex max-w-full flex-wrap gap-2">
              <Button
                variant="outline"
                className={button}
                onClick={() => {
                  setPhoto(null)
                  container.current!.querySelector("button")!.focus()
                }}
              >
                <Eraser />
                {m.clear}
              </Button>
              <Button
                className={button}
                onClick={() =>
                  downloadBlob(
                    photo.png,
                    (name.replace(/\.[^.]+$/, "") || "image") + "-inverted.png"
                  )
                }
              >
                <Download />
                {m.download}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
