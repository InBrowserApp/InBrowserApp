import { useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

import type { Messages } from "./types"

export function SvgPngDownload({
  url,
  fileName,
  disabled,
  messages: m,
}: {
  url: string
  fileName: string
  disabled: boolean
  messages: Messages
}) {
  const [saving, setSaving] = useState(false)
  const [pngFailed, setPngFailed] = useState(false)
  async function savePng() {
    setSaving(true)
    setPngFailed(false)
    try {
      const blob = await exportPng(url, 1)
      const name = fileName.replace(/\.svgz?$/i, "") || "illustration"
      downloadBlob(blob, name + ".png")
    } catch {
      setPngFailed(true)
    } finally {
      setSaving(false)
    }
  }
  return (
    <>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={disabled || saving}
        aria-busy={saving}
        onClick={() => void savePng()}
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        {m.downloadPng}
      </Button>
      {pngFailed ? (
        <p role="alert" className="shrink-0 px-3 py-2 text-sm text-destructive">
          {m.pngError}
        </p>
      ) : null}
    </>
  )
}
