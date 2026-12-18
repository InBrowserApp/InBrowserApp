import { useEffect, useRef, useState } from "react"
import { exampleChime } from "@workspace/pcm-audio"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import { AudioComparison } from "@workspace/ui/components/tool/audio-comparison"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { LoaderCircle, TriangleAlert } from "@workspace/ui/icons"
import type { reverseAudio } from "./core/reverse"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Selection = {
  file: File
  result: Awaited<ReturnType<typeof reverseAudio>> | "processing"
}

export default function AudioReverser({ messages: m }: { messages: Messages }) {
  const active = useRef<AbortController>(null)
  const [selection, setSelection] = useState<Selection>()
  useEffect(() => () => active.current?.abort(), [])
  async function open(file: File) {
    active.current?.abort()
    const current = new AbortController()
    active.current = current
    setSelection({ file, result: "processing" })
    const result = await import("./core/reverse")
      .then(({ reverseAudio }) => reverseAudio(file, current.signal))
      .catch(() => "error" as const)
    if (!current.signal.aborted) setSelection({ file, result })
  }
  const result = selection?.result
  return (
    <div
      className="grid gap-4"
      data-suppress-language-suggestion={Boolean(selection) || undefined}
    >
      <AudioFilePicker
        name={selection?.file.name ?? ""}
        labels={m}
        onFile={open}
        example={{ label: m.example, onClick: () => void open(exampleChime()) }}
      />
      <p className="text-center text-sm text-balance text-muted-foreground">
        {m.limits}
      </p>
      <span className="sr-only" role="status">
        {result instanceof Blob
          ? m.ready
          : result === "processing"
            ? m.processing
            : null}
      </span>
      {selection?.result instanceof Blob ? (
        <AudioComparison
          suffix="reversed"
          file={selection.file}
          output={selection.result}
          messages={{ ...m, adjusted: m.reversed }}
        />
      ) : selection?.result === "processing" ? (
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          <LoaderCircle
            className="size-4 motion-safe:animate-spin"
            aria-hidden="true"
          />
          {m.processing}
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => {
              active.current?.abort()
              setSelection(undefined)
            }}
          >
            {m.cancel}
          </Button>
        </div>
      ) : (
        selection && (
          <Alert variant="destructive">
            <TriangleAlert aria-hidden="true" />
            <AlertDescription>{m[selection.result]}</AlertDescription>
          </Alert>
        )
      )}
    </div>
  )
}
