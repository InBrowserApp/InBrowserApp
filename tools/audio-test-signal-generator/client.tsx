import { useRef, useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Download, Play, Square } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { generateWav } from "./core/signal"
import type { Settings, Signal } from "./core/signal"
import type EnglishMessages from "./messages/en.json"
import { useSignalPreview } from "./use-signal-preview"

type Messages = typeof EnglishMessages
type Controls = {
  kind: Signal["kind"]
  frequency: string
  startFrequency: string
  endFrequency: string
  duration: string
  channel: Settings["channel"]
  level: number
}
type NumericField = "frequency" | "startFrequency" | "endFrequency" | "duration"
type Direction = "ltr" | "rtl"
type CachedWav = { key: string; blob: Blob }

const signalKinds = ["tone", "sweep", "whiteNoise"] as const
const channelOptions = ["both", "left", "right"] as const
const fileNames = {
  tone: "sine-tone",
  sweep: "frequency-sweep",
  whiteNoise: "white-noise",
}
const initialControls: Controls = {
  kind: "tone",
  frequency: "440",
  startFrequency: "20",
  endFrequency: "20000",
  duration: "5",
  channel: "both",
  level: 10,
}

function signalFromControls(controls: Controls): Signal {
  switch (controls.kind) {
    case "tone":
      return { kind: "tone", frequency: Number(controls.frequency) }
    case "sweep":
      return {
        kind: "sweep",
        startFrequency: Number(controls.startFrequency),
        endFrequency: Number(controls.endFrequency),
      }
    case "whiteNoise":
      return { kind: "whiteNoise" }
  }
}

function NumericInput({
  field,
  controls,
  messages,
  change,
}: {
  field: NumericField
  controls: Controls
  messages: Messages
  change: (patch: Partial<Controls>) => void
}) {
  const id = `audio-signal-${field}`
  const isDuration = field === "duration"
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id} className="leading-snug wrap-anywhere">
        {messages[field]}
      </Label>
      <Input
        id={id}
        type="number"
        min={isDuration ? 1 : 20}
        max={isDuration ? 30 : 20000}
        step={1}
        required
        dir="ltr"
        value={controls[field]}
        onChange={(event) => change({ [field]: event.target.value })}
        className="h-11 tabular-nums"
      />
    </div>
  )
}

function Choice<T extends keyof Messages>({
  id,
  label,
  options,
  value,
  change,
  messages,
  direction,
}: {
  id: string
  label: string
  options: readonly T[]
  value: T
  change: (value: T) => void
  messages: Messages
  direction: Direction
}) {
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id} className="leading-snug">
        {label}
      </Label>
      <Select
        value={value}
        onValueChange={(selected) => change(selected as T)}
        dir={direction}
      >
        <SelectTrigger id={id} className="min-h-11 w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="start">
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {messages[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default function AudioTestSignalGenerator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const [controls, setControls] = useState(initialControls)
  const { status, stop, toggle } = useSignalPreview()
  const playing = status === "playing"
  const form = useRef<HTMLFormElement>(null)
  const cache = useRef<CachedWav | null>(null)
  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const levelText = new Intl.NumberFormat(lang, { style: "percent" }).format(
    controls.level / 100
  )
  const frequencies: readonly NumericField[] =
    controls.kind === "tone"
      ? ["frequency"]
      : controls.kind === "sweep"
        ? ["startFrequency", "endFrequency"]
        : []

  function change(patch: Partial<Controls>) {
    stop()
    setControls((previous) => ({ ...previous, ...patch }))
  }

  function prepare() {
    const settings = {
      signal: signalFromControls(controls),
      duration: Number(controls.duration),
      channel: controls.channel,
      level: controls.level,
    }
    const key = JSON.stringify(settings)
    if (cache.current?.key === key) return cache.current

    const blob = new Blob([generateWav(settings)], { type: "audio/wav" })
    cache.current = { key, blob }
    return cache.current
  }

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    toggle(prepare().blob)
  }

  function download() {
    if (!form.current?.reportValidity()) return
    const { blob } = prepare()
    downloadBlob(blob, `${fileNames[controls.kind]}-${controls.channel}.wav`)
  }

  return (
    <form
      ref={form}
      onSubmit={preview}
      className="space-y-4 rounded-xl border bg-card p-4 sm:space-y-5 sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Choice
          id="audio-signal-kind"
          label={messages.signal}
          options={signalKinds}
          value={controls.kind}
          change={(kind) => change({ kind })}
          messages={messages}
          direction={direction}
        />
        <Choice
          id="audio-signal-channel"
          label={messages.channel}
          options={channelOptions}
          value={controls.channel}
          change={(channel) => change({ channel })}
          messages={messages}
          direction={direction}
        />
      </div>
      <div
        data-sweep={controls.kind === "sweep"}
        className="grid grid-cols-2 items-end gap-3 sm:gap-4 sm:data-[sweep=true]:grid-cols-3"
      >
        {([...frequencies, "duration"] as const).map((field) => (
          <NumericInput
            key={field}
            field={field}
            controls={controls}
            messages={messages}
            change={change}
          />
        ))}
      </div>
      <div className="grid max-w-lg gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <span id="audio-signal-level" className="text-sm font-medium">
            {messages.level}
          </span>
          <span className="text-sm tabular-nums">{levelText}</span>
        </div>
        <Slider
          aria-labelledby="audio-signal-level"
          aria-valuetext={levelText}
          dir={direction}
          value={[controls.level]}
          onValueChange={([level]) => change({ level: level! })}
          className="min-h-8"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div className="grid w-full gap-2 min-[425px]:flex min-[425px]:w-auto min-[425px]:flex-wrap">
          <Button
            type="submit"
            size="lg"
            className="min-h-11 whitespace-normal"
          >
            {playing ? (
              <Square aria-hidden="true" data-icon="inline-start" />
            ) : (
              <Play aria-hidden="true" data-icon="inline-start" />
            )}
            {playing ? messages.stop : messages.play}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={download}
            className="min-h-11 whitespace-normal"
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {messages.download}
          </Button>
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          {status === "error"
            ? messages.playError
            : playing
              ? messages.playing
              : messages.fileFormat}
        </p>
      </div>
    </form>
  )
}
