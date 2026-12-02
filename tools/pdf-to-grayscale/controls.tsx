import { useId, type RefObject } from "react"

import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Check,
  Download,
  LoaderCircle,
  TriangleAlert,
} from "@workspace/ui/icons"
import type { Messages } from "./types"

export function ConvertControls({
  range,
  setRange,
  rangeError,
  busy,
  hasResult,
  start,
  cancel,
  startButton,
  messages: m,
}: {
  range: string
  setRange: (value: string) => void
  rangeError?: string
  busy: boolean
  hasResult: boolean
  start: () => void
  cancel: () => void
  startButton: RefObject<HTMLButtonElement | null>
  messages: Messages
}) {
  const id = useId()
  return (
    <form
      className="grid min-w-0 items-start gap-3 rounded-xl border p-4 sm:grid-cols-[minmax(0,1fr)_auto]"
      onSubmit={(event) => {
        event.preventDefault()
        start()
      }}
    >
      <div className="grid min-w-0 gap-2 text-sm">
        <label className="font-medium" htmlFor={id}>
          {m.range}
        </label>
        <Input
          id={id}
          dir="ltr"
          className="min-h-11 max-w-sm placeholder:text-start rtl:placeholder:text-right"
          placeholder={m.allPages}
          value={range}
          disabled={busy}
          aria-invalid={Boolean(rangeError)}
          aria-describedby={rangeError ? `${id}-error` : `${id}-hint`}
          onChange={(event) => setRange(event.target.value)}
        />
        <p id={`${id}-hint`} className="text-muted-foreground">
          {m.rangeHint}
        </p>
        {rangeError && (
          <p id={`${id}-error`} role="alert" className="text-destructive">
            {rangeError}
          </p>
        )}
      </div>
      <div className="flex min-w-0 flex-wrap gap-2 sm:mt-7 sm:justify-end">
        <Button
          ref={startButton}
          type="submit"
          variant={hasResult ? "outline" : "default"}
          aria-disabled={busy}
          className="min-h-11 max-w-full whitespace-normal"
        >
          {busy && (
            <LoaderCircle
              className="animate-spin"
              data-icon="inline-start"
              aria-hidden="true"
            />
          )}
          {busy ? m.working : m.convert}
        </Button>
        {busy && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={cancel}
          >
            {m.cancel}
          </Button>
        )}
      </div>
    </form>
  )
}

export function DownloadResult({
  download,
  remainingColor,
  signed,
  messages: m,
}: {
  download: () => void
  remainingColor: boolean
  signed: boolean
  messages: Messages
}) {
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border p-4">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <p
          role="status"
          className="flex min-w-0 items-center gap-2 text-sm font-medium"
        >
          <Check className="size-4 shrink-0" aria-hidden="true" />
          {m.ready}
        </p>
        <Button
          type="button"
          className="min-h-11 max-w-full whitespace-normal"
          onClick={download}
        >
          <Download data-icon="inline-start" aria-hidden="true" />
          {m.download}
        </Button>
      </div>
      {(remainingColor || signed) && (
        <Alert className="text-start">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>
            {remainingColor && <p>{m.remainingColor}</p>}
            {signed && <p>{m.signed}</p>}
          </AlertDescription>
        </Alert>
      )}
    </section>
  )
}
