import { useEffect, useRef, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  FileImage,
  ImageUp,
  LoaderCircle,
  Trash2,
  TriangleAlert,
} from "@workspace/ui/icons"

import { readCoverImage } from "./cover"
import type englishMessages from "./messages/en.json"
import type { Cover } from "./mp3"

export function CoverEditor({
  cover,
  messages: m,
  onChange,
  pending,
  onPendingChange,
}: {
  cover: Cover
  messages: typeof englishMessages
  onChange: (cover: Blob | null) => void
  pending: boolean
  onPendingChange: (pending: boolean) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const choice = useRef(0)
  const [url, setUrl] = useState("")
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!(cover instanceof Blob)) {
      setUrl("")
      return
    }
    const preview = URL.createObjectURL(cover)
    setUrl(preview)
    return () => URL.revokeObjectURL(preview)
  }, [cover])

  async function choose(file: File) {
    const current = ++choice.current
    setError(false)
    onPendingChange(true)
    const image = await readCoverImage(file).catch(() => null)
    if (current !== choice.current) return
    if (image) onChange(image)
    else setError(true)
    onPendingChange(false)
  }

  return (
    <section className="grid content-start gap-3" aria-busy={pending}>
      <h2 className="text-sm font-semibold">{m.cover}</h2>
      <div className="grid aspect-square w-full max-w-36 place-items-center justify-self-center overflow-hidden rounded-lg border bg-muted/45 sm:max-w-48">
        {url ? (
          <img
            src={url}
            alt={m.cover}
            width={192}
            height={192}
            className="size-full object-contain"
            onError={() => setUrl("")}
          />
        ) : (
          <div className="grid justify-items-center gap-2 p-3 text-center text-sm text-muted-foreground">
            <FileImage className="size-7" aria-hidden="true" />
            {cover ? null : m.noCover}
          </div>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        className="hidden"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          event.currentTarget.value = ""
          if (file) void choose(file)
        }}
      />
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          onClick={() => input.current?.click()}
        >
          {pending ? (
            <LoaderCircle
              aria-hidden="true"
              data-icon="inline-start"
              className="motion-safe:animate-spin"
            />
          ) : (
            <ImageUp aria-hidden="true" data-icon="inline-start" />
          )}
          {cover ? m.replaceCover : m.chooseCover}
        </Button>
        {cover && (
          <Button
            type="button"
            variant="ghost"
            className="min-h-11"
            onClick={() => {
              choice.current++
              onPendingChange(false)
              setError(false)
              onChange(null)
            }}
          >
            <Trash2 aria-hidden="true" data-icon="inline-start" />
            {m.removeCover}
          </Button>
        )}
      </div>
      <p className="text-center text-xs text-muted-foreground">
        {m.coverFormats}
      </p>
      {error && (
        <Alert variant="destructive">
          <TriangleAlert aria-hidden="true" />
          <AlertDescription>{m.coverError}</AlertDescription>
        </Alert>
      )}
    </section>
  )
}
