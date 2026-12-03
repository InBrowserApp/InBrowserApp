import { useId } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, LayoutGrid, LoaderCircle } from "@workspace/ui/icons"
import { blockSizes } from "./geometry"
import type englishMessages from "./messages/en.json"

export function MosaicControls({
  blockSize,
  language,
  state,
  moving,
  download,
  onSize,
  onRun,
  onCancel,
  messages: m,
}: {
  blockSize: number
  language: string
  state?: "working" | "error" | "ready"
  moving: boolean
  download?: { url: string; name: string }
  onSize: (blockSize: number) => void
  onRun: () => void
  onCancel: () => void
  messages: typeof englishMessages
}) {
  const id = useId()
  const numbers = new Intl.NumberFormat(language)
  const working = state === "working"
  return (
    <div className="grid min-w-0 content-start gap-4">
      <div className="grid gap-2">
        <Label htmlFor={id}>{m.blockSize}</Label>
        <select
          id={id}
          value={blockSize}
          disabled={working}
          onChange={(event) => onSize(Number(event.currentTarget.value))}
          className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40"
        >
          {blockSizes.map((value) => (
            <option key={value} value={value}>
              {numbers.format(value)} px
            </option>
          ))}
        </select>
      </div>
      {!moving && <p className="text-sm text-muted-foreground">{m.fixed}</p>}
      {download ? (
        <Button asChild className="min-h-11 w-full whitespace-normal">
          <a href={download.url} download={download.name}>
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download}
          </a>
        </Button>
      ) : (
        <Button
          type="button"
          className="min-h-11 w-full whitespace-normal"
          disabled={working || state === "ready"}
          onClick={onRun}
        >
          {working ? (
            <LoaderCircle
              data-icon="inline-start"
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <LayoutGrid data-icon="inline-start" aria-hidden="true" />
          )}
          {working ? m.working : m.export}
        </Button>
      )}
      {working && (
        <>
          <span role="status" className="sr-only">
            {m.working}
          </span>
          <Button
            type="button"
            variant="outline"
            className="min-h-11 w-full"
            onClick={onCancel}
          >
            {m.cancel}
          </Button>
        </>
      )}
      {state === "error" && (
        <Alert variant="destructive" className="text-start">
          <AlertDescription>{m.failed}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
