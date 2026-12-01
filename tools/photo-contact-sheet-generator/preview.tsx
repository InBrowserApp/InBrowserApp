import { useEffect, useState } from "react"
import type { Layout } from "./core/layout"
import type { Messages } from "./messages"
import { previewSheet, type Photo } from "./sheet"

type Preview =
  | { readonly state: "loading" | "error" }
  | { readonly state: "ready"; readonly url: string }

function useSheetPreview(layout: Layout, photos: readonly Photo[]): Preview {
  const [result, setResult] = useState<{
    layout: Layout
    photos: readonly Photo[]
    url: string | null
  } | null>(null)

  useEffect(() => {
    if (!photos.length) return
    const controller = new AbortController()
    let url: string | undefined
    void previewSheet(layout, photos, controller.signal).then(
      (blob) => {
        if (controller.signal.aborted) return
        url = URL.createObjectURL(blob)
        setResult({ layout, photos, url })
      },
      () => {
        if (!controller.signal.aborted) setResult({ layout, photos, url: null })
      }
    )
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [layout, photos])

  if (result?.layout !== layout || result.photos !== photos)
    return { state: "loading" }
  return result.url ? { state: "ready", url: result.url } : { state: "error" }
}

function SheetPreview({
  preview,
  messages: m,
}: {
  preview: Preview
  messages: Messages
}) {
  return (
    <div className="grid gap-2">
      <div className="flex min-h-56 items-center justify-center rounded-md border bg-muted/40 p-3">
        {preview.state === "ready" && (
          <img
            src={preview.url}
            alt={m.preview}
            className="max-h-[35rem] max-w-full rounded-sm border bg-white object-contain shadow-sm"
          />
        )}
        {preview.state === "loading" && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.rendering}
          </p>
        )}
        {preview.state === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {m.previewError}
          </p>
        )}
      </div>
    </div>
  )
}

export { SheetPreview, useSheetPreview }
