import { useId } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Crop,
  Download,
  LoaderCircle,
  RotateCcw,
  RotateCw,
} from "@workspace/ui/icons"
import { ratios } from "./geometry"
import type { Size } from "./geometry"
import type englishMessages from "./messages/en.json"

export function CropSettings({
  language,
  ratio,
  pixels,
  status,
  download,
  onRatio,
  onRotate,
  onReset,
  onExport,
  onCancel,
  messages: m,
}: {
  language: string
  ratio: string
  pixels: Size
  status?: "working" | "error" | "ready"
  download?: { url: string; name: string }
  onRatio: (ratio: string) => void
  onRotate: (degrees: 90 | 270) => void
  onReset: () => void
  onExport: () => void
  onCancel: () => void
  messages: typeof englishMessages
}) {
  const id = useId()
  const busy = status === "working"
  const numbers = new Intl.NumberFormat(language)
  const rotations = [
    { degrees: 270, label: m.rotateLeft, Icon: RotateCcw },
    { degrees: 90, label: m.rotateRight, Icon: RotateCw },
  ] as const

  return (
    <div className="grid min-w-0 gap-4">
      <fieldset disabled={busy} className="grid min-w-0 content-start gap-3">
        <div className="grid gap-2">
          <Label htmlFor={id}>{m.aspect}</Label>
          <select
            id={id}
            value={ratio}
            onChange={(event) => onRatio(event.currentTarget.value)}
            className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40"
          >
            <option value="free">{m.free}</option>
            <option value="original">{m.original}</option>
            {ratios.map(([value]) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {rotations.map(({ degrees, label, Icon }) => (
            <Button
              key={degrees}
              type="button"
              variant="outline"
              size="icon"
              className="size-11"
              aria-label={label}
              title={label}
              onClick={() => onRotate(degrees)}
            >
              <Icon aria-hidden="true" />
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            className="min-h-11 min-w-0 whitespace-normal"
            onClick={onReset}
          >
            {m.reset}
          </Button>
        </div>
        <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-muted-foreground">
          <span>{m.size}</span>
          <bdi className="font-medium text-foreground tabular-nums">
            {numbers.format(pixels.width)} × {numbers.format(pixels.height)} px
          </bdi>
        </p>
      </fieldset>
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
          disabled={busy || status === "ready"}
          onClick={onExport}
        >
          {busy ? (
            <LoaderCircle
              data-icon="inline-start"
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Crop data-icon="inline-start" aria-hidden="true" />
          )}
          {busy ? m.working : m.export}
        </Button>
      )}
      {busy && (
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
      {status === "error" && (
        <Alert variant="destructive" className="text-start">
          <AlertDescription>{m.exportError}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
