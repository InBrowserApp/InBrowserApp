import { useEffect, useRef, useState } from "react"
import { encodeWav } from "@workspace/pcm-audio"
import { AudioFilePicker } from "@workspace/ui/components/tool/audio-file-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, LoaderCircle, TriangleAlert } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { reverseAudio } from "./core/reverse"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type Selection = {
  file: File
  result: Awaited<ReturnType<typeof reverseAudio>> | "processing"
}

function chime() {
  const rate = 24000
  const samples = new Float32Array(rate * 2)
  for (const [i, hz] of [440, 554, 659].entries()) {
    for (let j = 0; j < rate; j++) {
      const t = j / rate
      const index = (i * rate) / 2 + j
      samples[index] =
        samples[index]! +
        0.4 *
          Math.min(1, 300 * t) *
          Math.exp(-7 * t) *
          Math.sin(2 * Math.PI * hz * t)
    }
  }
  return new File([encodeWav([samples], rate, 0)], "chime.wav", {
    type: "audio/wav",
  })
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
        example={{ label: m.example, onClick: () => void open(chime()) }}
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
        <Comparison
          file={selection.file}
          output={selection.result}
          messages={m}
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

function Comparison({
  file,
  output,
  messages: m,
}: {
  file: File
  output: Blob
  messages: Messages
}) {
  const original = useObjectUrl(file)
  const reversed = useObjectUrl(output)
  const [failed, setFailed] = useState(false)
  const source = useRef<HTMLAudioElement>(null)
  const target = useRef<HTMLAudioElement>(null)
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          {(
            [
              ["original", original, source, target],
              ["reversed", reversed, target, source],
            ] as const
          ).map(([key, url, player, other]) => {
            return (
              <div className="grid min-w-0 content-start gap-2" key={key}>
                <h2 className="text-sm font-semibold">{m[key]}</h2>
                {key === "original" && failed ? (
                  <p className="text-sm text-muted-foreground">{m.noPreview}</p>
                ) : (
                  /* oxlint-disable-next-line jsx-a11y/media-has-caption -- Plays a local recording supplied by the user. */
                  <audio
                    className="h-11 w-full min-w-0"
                    controls
                    preload="metadata"
                    aria-label={m[key]}
                    ref={player}
                    src={url ?? undefined}
                    onPlay={() => other.current?.pause()}
                    onError={() => key === "original" && setFailed(true)}
                  />
                )}
              </div>
            )
          })}
        </div>
        <Button
          asChild
          className="h-auto min-h-11 w-full whitespace-normal sm:w-fit"
        >
          <a
            href={reversed ?? undefined}
            download={`${file.name.replace(/\.[^.]+$/, "")}-reversed.wav`}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download}
          </a>
        </Button>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
