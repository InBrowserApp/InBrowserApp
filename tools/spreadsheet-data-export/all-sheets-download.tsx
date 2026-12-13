import { useEffect, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { failure } from "@workspace/spreadsheet-export/errors"
import type { Session } from "@workspace/spreadsheet-export/types"
import type { Messages } from "./types"

type DownloadState =
  | { type: "preparing" }
  | { type: "error"; message: string }
  | { type: "complete"; missingCached: number }

export function AllSheetsDownload({
  session,
  messages: m,
}: {
  session: Session
  messages: Messages
}) {
  const active = useRef<AbortController | null>(null)
  const [state, setState] = useState<DownloadState>()
  const pending = state?.type === "preparing"

  useEffect(() => () => active.current?.abort(), [session])

  async function download() {
    const controller = new AbortController()
    active.current = controller
    const { signal } = controller
    setState({ type: "preparing" })
    try {
      const output = await session.exportAllCsv(signal)
      if (signal.aborted) return
      downloadBlob(output.blob, output.filename)
      setState({ type: "complete", missingCached: output.missingCached })
    } catch (reason) {
      if (signal.aborted) return
      const code = failure(reason)
      setState({
        type: "error",
        message: code === "resource" ? m.zipResource : m[code],
      })
    }
  }

  return (
    <div className="grid gap-2 border-b p-3">
      <Button
        type="button"
        variant="outline"
        className="h-auto min-h-11 whitespace-normal sm:min-h-8 sm:justify-self-start"
        disabled={pending}
        aria-busy={pending}
        onClick={() => void download()}
      >
        {pending ? (
          <Spinner aria-hidden="true" />
        ) : (
          <Download aria-hidden="true" />
        )}
        {pending ? m.preparingZip : m.downloadAllCsv}
      </Button>
      {state?.type === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}
      {state?.type === "complete" && state.missingCached > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.missingCached.replace("{count}", String(state.missingCached))}
        </p>
      )}
    </div>
  )
}
