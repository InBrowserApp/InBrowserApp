import { useState } from "react"
import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"
import type Messages from "./messages/en.json"

export function RasterActions({
  url,
  messages,
}: {
  url: string | undefined
  messages: typeof Messages
}) {
  const [working, setWorking] = useState(false)
  const [failed, setFailed] = useState<string>()
  const png = url ? () => exportPng(url) : null

  async function download() {
    if (!png) return
    setWorking(true)
    setFailed(undefined)
    try {
      downloadBlob(await png(), "graphviz-graph.png")
    } catch {
      setFailed(url)
    } finally {
      setWorking(false)
    }
  }

  return (
    <>
      <Button
        disabled={!png || working}
        aria-busy={working}
        size="sm"
        type="button"
        variant="outline"
        onClick={() => void download()}
      >
        <Download data-icon="inline-start" aria-hidden="true" />
        {messages.downloadPng}
      </Button>
      <CopyImageButton image={png} messages={messages} />
      {url && failed === url ? (
        <p role="alert" className="basis-full text-sm text-destructive">
          {messages.pngError}
        </p>
      ) : null}
    </>
  )
}
