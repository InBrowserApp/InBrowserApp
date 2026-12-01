import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Messages } from "./messages"

export function NumberField({
  label,
  value,
  min = 0,
  onChange,
}: {
  label: string
  value: number
  min?: number
  onChange: (value: number) => void
}) {
  const id = useId()
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type="number"
        dir="ltr"
        min={min}
        step={1}
        inputMode="numeric"
        className="min-h-11 sm:min-h-9"
        value={value}
        onChange={(event) => {
          const value = event.currentTarget.valueAsNumber
          onChange(Number.isSafeInteger(value) ? Math.max(min, value) : min)
        }}
      />
    </div>
  )
}

export function ZipDownload({
  label,
  filename,
  onExport,
  messages: m,
}: {
  label: string
  filename: string
  onExport?: () => Promise<Blob>
  messages: Messages
}) {
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle")
  const busy = status === "busy"
  async function save() {
    if (!onExport) return
    setStatus("busy")
    try {
      downloadBlob(await onExport(), filename)
      setStatus("idle")
    } catch {
      setStatus("failed")
    }
  }
  return (
    <div className="grid gap-2">
      <Button
        type="button"
        disabled={!onExport || busy}
        className="h-auto min-h-11 justify-self-start whitespace-normal sm:min-h-9"
        onClick={() => void save()}
      >
        {busy ? (
          <LoaderCircle
            className="motion-safe:animate-spin"
            aria-hidden="true"
          />
        ) : (
          <Download aria-hidden="true" />
        )}
        {busy ? m.exporting : label}
      </Button>
      {status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.exportError}
        </p>
      )}
    </div>
  )
}
