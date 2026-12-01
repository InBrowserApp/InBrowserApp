import { useEffect, useState } from "react"
import type { FormEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"
import {
  AudioLines,
  Check,
  Circle,
  Film,
  Minus,
  Search,
  X,
} from "@workspace/ui/icons"

import { checkSupport } from "./core/support"
import type { BrowserProbe, SupportStatus } from "./core/support"
import { audioFormats, videoFormats } from "./formats"
import type EnglishMessages from "./messages/en.json"

type Messages = typeof EnglishMessages
type Format = { name: string; mime: string }
type Support = ReturnType<typeof checkSupport>

const supportFields = ["playback", "recording"] as const
const panelClass = "rounded-xl focus-visible:ring-2 focus-visible:ring-ring"
const presetRowClass =
  "grid min-w-0 gap-3 px-3 py-3 sm:grid-cols-[minmax(0,54fr)_minmax(0,46fr)] sm:items-center sm:px-4 sm:py-2.5"

const statusIcons = {
  probably: Check,
  maybe: Circle,
  supported: Check,
  unsupported: X,
  unavailable: Minus,
}

function createBrowserProbe(): BrowserProbe {
  const video = document.createElement("video")
  const audio = document.createElement("audio")
  const recorder = globalThis.MediaRecorder
  return {
    playback: (mime) =>
      (mime.toLowerCase().startsWith("audio/") ? audio : video).canPlayType(
        mime
      ),
    recording:
      typeof recorder?.isTypeSupported === "function"
        ? (mime) => recorder.isTypeSupported(mime)
        : undefined,
  }
}

function Status({
  value,
  messages,
}: {
  value: SupportStatus | undefined
  messages: Messages
}) {
  if (!value) return <span aria-hidden="true">–</span>
  const Icon = statusIcons[value]
  return (
    <span className="inline-flex items-start gap-1.5 wrap-anywhere hyphens-auto">
      <Icon
        aria-hidden="true"
        data-positive={value === "supported" || value === "probably"}
        className="mt-0.5 size-3.5 shrink-0 text-muted-foreground data-[positive=true]:text-emerald-700 dark:data-[positive=true]:text-emerald-400"
      />
      {messages[value]}
    </span>
  )
}

function SupportDetails({
  result,
  messages,
  preset = false,
}: {
  result: Support | undefined
  messages: Messages
  preset?: boolean
}) {
  return (
    <dl
      className={`grid gap-3 text-sm ${preset ? "grid-cols-2" : "min-[360px]:grid-cols-2"}`}
    >
      {supportFields.map((field) => (
        <div key={field} className="min-w-0 space-y-0.5">
          <dt
            className={`text-xs text-muted-foreground ${preset ? "sm:sr-only" : ""}`}
          >
            {messages[field]}
          </dt>
          <dd>
            <Status value={result?.[field]} messages={messages} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

function PresetResults({
  formats,
  probe,
  messages,
}: {
  formats: readonly Format[]
  probe: BrowserProbe | null
  messages: Messages
}) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div
        aria-hidden="true"
        className={`${presetRowClass} border-b bg-muted/40 text-sm font-medium max-sm:hidden`}
      >
        <span>{messages.format}</span>
        <div className="grid grid-cols-2 gap-3">
          {supportFields.map((field) => (
            <span key={field}>{messages[field]}</span>
          ))}
        </div>
      </div>
      <ul role="list" className="divide-y">
        {formats.map(({ name, mime }) => (
          <li key={mime} className={presetRowClass}>
            <div className="min-w-0">
              <bdi dir="ltr" className="block font-medium wrap-anywhere">
                {name}
              </bdi>
              <code
                dir="ltr"
                className="block text-xs font-normal wrap-anywhere text-muted-foreground [unicode-bidi:isolate]"
              >
                {mime}
              </code>
            </div>
            <SupportDetails
              result={probe ? checkSupport(probe, mime) : undefined}
              messages={messages}
              preset
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

function CustomCheck({
  probe,
  messages,
}: {
  probe: BrowserProbe | null
  messages: Messages
}) {
  const [value, setValue] = useState("")
  const [result, setResult] = useState<(Support & { mime: string }) | null>(
    null
  )

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const mime = value.trim()
    if (mime && probe) setResult({ mime, ...checkSupport(probe, mime) })
  }

  return (
    <section className="space-y-3 rounded-xl border bg-card p-4">
      <h2 className="font-semibold">{messages.customTitle}</h2>
      <form
        onSubmit={submit}
        className="grid items-end gap-2 min-[440px]:grid-cols-[minmax(0,1fr)_auto]"
      >
        <div className="grid gap-1.5">
          <Label htmlFor="codec-test-mime" className="leading-snug">
            {messages.mimeType}
          </Label>
          <Input
            id="codec-test-mime"
            dir="ltr"
            type="text"
            className="h-11 font-mono"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            placeholder={'video/webm; codecs="vp9,opus"'}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </div>
        <Button
          type="submit"
          size="lg"
          disabled={!probe || !value.trim()}
          className="min-h-11 whitespace-normal"
        >
          <Search aria-hidden="true" data-icon="inline-start" />
          {messages.check}
        </Button>
      </form>
      <div role="status">
        {result && (
          <div className="space-y-2 rounded-lg bg-muted/40 p-3 text-sm">
            <code
              dir="ltr"
              className="block text-xs wrap-anywhere [unicode-bidi:isolate]"
            >
              {result.mime}
            </code>
            <SupportDetails result={result} messages={messages} />
          </div>
        )}
      </div>
    </section>
  )
}

export default function BrowserMediaCodecTest({
  messages,
  dir,
}: {
  messages: Messages
  dir: "ltr" | "rtl"
}) {
  const [probe, setProbe] = useState<BrowserProbe | null>(null)
  useEffect(() => setProbe(createBrowserProbe()), [])

  return (
    <div className="space-y-4">
      <Tabs defaultValue="video" dir={dir} className="gap-3">
        <TabsList aria-label={messages.formatGroups} className="min-h-11">
          <TabsTrigger value="video" className="px-3">
            <Film aria-hidden="true" />
            {messages.video}
          </TabsTrigger>
          <TabsTrigger value="audio" className="px-3">
            <AudioLines aria-hidden="true" />
            {messages.audio}
          </TabsTrigger>
        </TabsList>
        <p role="status" className="text-sm text-muted-foreground">
          {probe ? messages.resultNote : messages.checking}
        </p>
        <TabsContent value="video" className={panelClass}>
          <PresetResults
            formats={videoFormats}
            probe={probe}
            messages={messages}
          />
        </TabsContent>
        <TabsContent value="audio" className={panelClass}>
          <PresetResults
            formats={audioFormats}
            probe={probe}
            messages={messages}
          />
        </TabsContent>
      </Tabs>
      <CustomCheck probe={probe} messages={messages} />
    </div>
  )
}
