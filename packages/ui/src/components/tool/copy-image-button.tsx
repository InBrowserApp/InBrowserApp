import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Copy } from "@workspace/ui/icons"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

type ImageSource = Blob | (() => Promise<Blob>)

async function toPng(source: ImageSource): Promise<Blob> {
  const blob = typeof source === "function" ? await source() : source
  if (blob.type === "image/png") return blob
  const url = URL.createObjectURL(blob)
  try {
    return await exportPng(url, 1)
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function CopyImageButton({
  image,
  messages,
}: {
  image: ImageSource | null
  messages: {
    copyImage: string
    imageCopied: string
    imageCopyError: string
  }
}) {
  const [status, setStatus] = useState<
    "ready" | "copying" | "copied" | "failed"
  >("ready")

  useEffect(() => {
    if (status !== "copied") return
    const timeout = window.setTimeout(() => setStatus("ready"), 1400)
    return () => window.clearTimeout(timeout)
  }, [status])

  async function copyImage() {
    if (!image) return
    setStatus("copying")
    try {
      if (typeof ClipboardItem !== "function" || !navigator.clipboard?.write) {
        setStatus("failed")
        return
      }
      // Start the write within the user gesture even if PNG encoding is async.
      const png = toPng(image)
      void png.catch(() => {})
      await navigator.clipboard.write([new ClipboardItem({ "image/png": png })])
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        disabled={!image || status === "copying"}
        type="button"
        variant="outline"
        onClick={() => void copyImage()}
      >
        <Copy data-icon="inline-start" aria-hidden="true" />
        {messages.copyImage}
      </Button>
      <span aria-live="polite" className="text-sm">
        {status === "copied"
          ? messages.imageCopied
          : status === "failed"
            ? messages.imageCopyError
            : null}
      </span>
    </div>
  )
}
