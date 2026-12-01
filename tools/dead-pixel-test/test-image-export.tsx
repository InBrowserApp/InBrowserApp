import { useId, useState, type FormEvent } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ChevronDown, Download, ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import type English from "./messages/en.json"

const maxSide = 8192
// A 16 megapixel area fits within mobile WebKit's canvas limit.
const maxPixels = 16_777_216

function validSide(size: number) {
  return Number.isInteger(size) && size > 0 && size <= maxSide
}

export default function TestImageExport({
  color,
  messages: m,
}: {
  color: { name: string; hex: string }
  messages: typeof English
}) {
  const id = useId()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<"invalidDimensions" | "exportFailed">()

  async function download(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const width = Number(values.get("width"))
    const height = Number(values.get("height"))
    if (!validSide(width) || !validSide(height) || width * height > maxPixels) {
      setError("invalidDimensions")
      return
    }

    setError(undefined)
    setBusy(true)
    try {
      const canvas = document.createElement("canvas")
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext("2d", { alpha: false })
      if (!context) throw new Error("Canvas is unavailable")
      context.fillStyle = color.hex
      context.fillRect(0, 0, width, height)
      const image = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      )
      if (!image) throw new Error("Canvas could not encode the image")
      downloadBlob(image, `dead-pixel-${color.name}-${width}x${height}.png`)
    } catch {
      setError("exportFailed")
    } finally {
      setBusy(false)
    }
  }

  return (
    <details className="group rounded-xl border">
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
        <ImageIcon aria-hidden="true" className="size-4 shrink-0" />
        {m.exportImage}
        <ChevronDown
          aria-hidden="true"
          className="ms-auto size-4 shrink-0 group-open:rotate-180"
        />
      </summary>
      <form noValidate onSubmit={download} className="space-y-2 border-t p-3">
        <div className="grid grid-cols-2 items-end gap-2 sm:flex sm:flex-wrap">
          <div className="min-w-0 space-y-1.5 sm:w-32">
            <Label htmlFor={`${id}-width`}>{m.imageWidth}</Label>
            <Input
              id={`${id}-width`}
              name="width"
              type="number"
              inputMode="numeric"
              dir="ltr"
              defaultValue={1920}
              className="min-h-11"
            />
          </div>
          <div className="min-w-0 space-y-1.5 sm:w-32">
            <Label htmlFor={`${id}-height`}>{m.imageHeight}</Label>
            <Input
              id={`${id}-height`}
              name="height"
              type="number"
              inputMode="numeric"
              dir="ltr"
              defaultValue={1080}
              className="min-h-11"
            />
          </div>
          <Button
            type="submit"
            variant="outline"
            className="col-span-2 h-auto min-h-11 justify-self-start whitespace-normal"
            aria-busy={busy}
            disabled={busy}
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.downloadPng}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </form>
    </details>
  )
}
