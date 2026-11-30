import { useEffect, useRef, useState } from "react"
import {
  animationFormats,
  convertAnimation,
  detectAnimationFormat,
  type AnimationFormat,
  type ConversionReply,
  type OutputFormat,
} from "@workspace/raster-image/animation-conversion"
import { Film, ImageUp } from "@workspace/ui/icons"
import { Button } from "../ui/button"
import { Spinner } from "../ui/spinner"
import { AnimationRelatedLinks } from "./animation-related-links"
import { Preview } from "./animation-maker/preview"
import { cn } from "../../lib/utils"
import { animationFormatNames } from "../../lib/animation-conversion-links"
import type { animationConversionMessages } from "../../lib/animation-to-gif-messages"

type Messages = ReturnType<typeof animationConversionMessages>

const inputs = {
  apng: {
    accept: ".apng,.png,image/apng,image/png",
    extensions: ".apng, .png",
  },
  webp: { accept: ".webp,image/webp", extensions: ".webp" },
  auto: {
    accept: ".avif,.gif,.apng,.png,.webp",
    extensions: ".avif, .gif, .apng, .png, .webp",
  },
}

type ConverterProps = { language: string } & (
  | { format: "apng" | "webp"; target: OutputFormat; messages: Messages }
  | {
      format: "auto"
      targets: Record<OutputFormat, Messages>
      copy: { outputFormat: string; invalidAnimation: string }
    }
)

export function AnimationConverter(props: ConverterProps) {
  const { language } = props
  const [file, setFile] = useState<File>()
  const [detected, setDetected] = useState<AnimationFormat>()
  const [preferredTarget, setPreferredTarget] = useState<OutputFormat>()
  const [linkedTarget, setLinkedTarget] = useState<OutputFormat>()
  const [reply, setReply] = useState<ConversionReply>()
  const [busy, setBusy] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const picker = useRef<HTMLInputElement>(null)
  const targetPicker = useRef<HTMLSelectElement>(null)
  const createButton = useRef<HTMLButtonElement>(null)
  const cancelButton = useRef<HTMLButtonElement>(null)
  const active = useRef<AbortController | null>(null)
  const selection = useRef(0)
  const { accept, extensions } = inputs[props.format]
  const format = props.format === "auto" ? detected : props.format
  const requestedTarget = preferredTarget ?? linkedTarget
  const fallbackTarget = format === "avif" ? "webp" : "avif"
  const target =
    props.format !== "auto"
      ? props.target
      : requestedTarget && requestedTarget !== format
        ? requestedTarget
        : fallbackTarget
  const m = props.format === "auto" ? props.targets[target] : props.messages

  useEffect(() => () => active.current?.abort(), [])

  function finishConversion() {
    // Cancel disappears when work ends. Keep keyboard focus in the tool.
    if (cancelButton.current === document.activeElement) {
      createButton.current?.focus()
    }
    active.current = null
    setBusy(false)
  }

  function stopConversion() {
    active.current?.abort()
    finishConversion()
  }

  function select(next: File | undefined) {
    if (!next) return
    stopConversion()
    setFile(next)
    setReply(undefined)
    if (props.format === "auto") {
      setDetected(undefined)
      void readSelection(next, ++selection.current)
    }
  }

  async function readSelection(next: File, request: number) {
    const source = await detectAnimationFormat(next).catch(() => undefined)
    if (request !== selection.current) return
    if (!source) {
      setReply({ error: "invalid" })
      return
    }
    const preset = new URLSearchParams(window.location.search).get("to")
    setLinkedTarget(animationFormats.find((choice) => choice === preset))
    setDetected(source)
  }

  function chooseTarget(next: OutputFormat) {
    if (next === target) return
    stopConversion()
    setPreferredTarget(next)
    setReply(undefined)
  }

  async function convert() {
    if (!file || !format || active.current) return
    const operation = new AbortController()
    active.current = operation
    setReply(undefined)
    setBusy(true)
    const result = await convertAnimation(
      file,
      format,
      target,
      operation.signal,
      props.format === "auto"
    ).catch(() => ({ error: "failed" }) as const)
    if (operation.signal.aborted) return
    finishConversion()
    setReply(result)
  }

  const result = reply && "result" in reply ? reply.result : undefined
  const error = reply && "error" in reply ? reply.error : undefined
  const extension = target === "apng" ? "png" : target

  const converter = (
    <div className="grid min-w-0 gap-4">
      <div
        className={cn(
          "flex min-w-0 flex-col items-center gap-3 rounded-xl border border-dashed bg-muted/25 px-4 py-8 text-center",
          dragOver && "border-primary bg-primary/5"
        )}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes("Files")) return
          event.preventDefault()
          event.dataTransfer.dropEffect = "copy"
          setDragOver(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setDragOver(false)
          }
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDragOver(false)
          select(event.dataTransfer.files[0])
        }}
      >
        <input
          ref={picker}
          type="file"
          accept={accept}
          hidden
          onChange={(event) => {
            select(event.currentTarget.files?.[0])
            event.currentTarget.value = ""
          }}
        />
        <ImageUp aria-hidden="true" className="size-8 text-muted-foreground" />
        {file && (
          <p className="max-w-full font-medium break-all">
            <bdi>{file.name}</bdi>
            {props.format === "auto" && detected && (
              <span className="ms-2 text-xs text-muted-foreground">
                {animationFormatNames[detected]}
              </span>
            )}
          </p>
        )}
        <Button
          type="button"
          variant={file ? "outline" : "default"}
          className="h-auto min-h-11 whitespace-normal sm:min-h-9"
          onClick={() => picker.current?.click()}
        >
          {file ? m.replace : m.choose}
        </Button>
        <p className="text-sm text-muted-foreground">
          {m.drop} <bdi>({extensions})</bdi>
          <br />
          {m.privacy}
        </p>
      </div>

      {file && format && (
        <div className="flex flex-wrap items-end gap-2">
          {props.format === "auto" && (
            <label className="grid gap-1 text-sm font-medium">
              <span>{props.copy.outputFormat}</span>
              <select
                className="h-11 min-w-28 rounded-md border border-input bg-background px-2.5 focus-visible:outline-2 focus-visible:outline-ring sm:h-9"
                ref={targetPicker}
                value={target}
                onChange={(event) =>
                  chooseTarget(event.currentTarget.value as OutputFormat)
                }
              >
                {animationFormats
                  .filter((choice) => choice !== format)
                  .map((choice) => (
                    <option key={choice} value={choice}>
                      {animationFormatNames[choice]}
                    </option>
                  ))}
              </select>
            </label>
          )}
          <Button
            ref={createButton}
            type="button"
            className="h-auto min-h-11 whitespace-normal aria-disabled:cursor-wait sm:min-h-9"
            aria-disabled={busy}
            onClick={() => void convert()}
          >
            {busy ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Film data-icon="inline-start" aria-hidden="true" />
            )}
            {busy ? m.creatingAnimation : m.createAnimation}
          </Button>
          {busy && (
            <Button
              ref={cancelButton}
              type="button"
              variant="outline"
              className="h-auto min-h-11 whitespace-normal sm:min-h-9"
              onClick={stopConversion}
            >
              {m.cancel}
            </Button>
          )}
        </div>
      )}
      <p role="status" className="sr-only">
        {busy ? m.creatingAnimation : result ? m.ready : ""}
      </p>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error === "invalid"
            ? props.format === "auto"
              ? props.copy.invalidAnimation
              : props.format === "apng"
                ? m.invalidApng
                : m.invalidWebp
            : m[error]}
        </p>
      )}
      {result && (
        <Preview
          result={result}
          downloadName={`${file?.name.replace(/\.[^.]+$/, "") || format}.${extension}`}
          width={result.width}
          height={result.height}
          language={language}
          messages={m}
        />
      )}
    </div>
  )

  return (
    <>
      {converter}
      {props.format === "auto" && (
        <AnimationRelatedLinks
          language={language}
          title={m.relatedTitle}
          onPreset={(source, next) => {
            if (source !== format) return false
            chooseTarget(next)
            targetPicker.current?.focus()
            return true
          }}
        />
      )}
    </>
  )
}
