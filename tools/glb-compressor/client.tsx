import { useId, useRef, useState } from "react"
import { FileArchive, Minimize2 } from "@workspace/ui/icons"
import { useMeshWorker } from "@workspace/ui/lib/use-mesh-worker"
import { MeshFileInput } from "@workspace/ui/components/tool/mesh-file-input/input"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Results } from "./results"
import type Messages from "./messages/en.json"
import type { CompressionResult, Settings } from "./types"

type Copy = typeof Messages
const defaults: Settings = {
  geometry: true,
  textures: true,
  quality: 82,
  maxSize: 0,
}

async function sample() {
  return (await import("./example")).example()
}

function worker() {
  return new Worker(new URL("./glb.worker.ts", import.meta.url), {
    type: "module",
  })
}

function Editor({
  file,
  lang,
  messages: m,
}: {
  file: File
  lang: string
  messages: Copy
}) {
  const id = useId()
  const [settings, setSettings] = useState(defaults)
  const [requested, setRequested] = useState<Settings>()
  const { result, status, run } = useMeshWorker<CompressionResult, Settings>(
    sample,
    worker,
    (file, settings) => ({ file, settings })
  )
  const working = status === "working"
  const enabled = settings.geometry || settings.textures
  const current = requested === settings
  const output = current && !status ? result?.data : undefined
  const noChange = output?.kind === "unchanged"
  const problem =
    current && status === "failed"
      ? m.failed
      : output && output.kind !== "ready"
        ? m[output.kind]
        : undefined
  const quality = new Intl.NumberFormat(lang, { style: "percent" }).format(
    settings.quality / 100
  )
  const units = new Intl.NumberFormat(lang)

  return (
    <div className="grid min-w-0 gap-3">
      <p className="truncate text-sm font-medium" dir="auto" title={file.name}>
        {file.name}
      </p>
      <div className="grid min-w-0 items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(18rem,39%)]">
        <form
          className="grid min-w-0 gap-3 rounded-lg border p-4"
          onSubmit={(event) => {
            event.preventDefault()
            if (!enabled || working) return
            setRequested(settings)
            void run(file, settings)
          }}
        >
          <fieldset className="grid gap-0.5" disabled={working}>
            <label className="flex min-h-10 cursor-pointer items-center gap-2.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={settings.geometry}
                onChange={(event) =>
                  setSettings({
                    ...settings,
                    geometry: event.currentTarget.checked,
                  })
                }
                className="size-4 accent-primary"
              />
              {m.geometry}
            </label>
            <label className="flex min-h-10 cursor-pointer items-center gap-2.5 text-sm font-medium">
              <input
                type="checkbox"
                checked={settings.textures}
                onChange={(event) =>
                  setSettings({
                    ...settings,
                    textures: event.currentTarget.checked,
                  })
                }
                className="size-4 accent-primary"
              />
              {m.textures}
            </label>
            {settings.textures && (
              <div className="grid min-w-0 gap-3 border-s ps-4 sm:grid-cols-2 sm:items-start">
                <div className="grid gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <Label htmlFor={`${id}-quality`}>{m.quality}</Label>
                    <output
                      htmlFor={`${id}-quality`}
                      aria-hidden="true"
                      className="text-sm tabular-nums"
                    >
                      {quality}
                    </output>
                  </div>
                  <input
                    id={`${id}-quality`}
                    type="range"
                    className="h-8 w-full accent-primary"
                    min={1}
                    max={100}
                    value={settings.quality}
                    aria-valuetext={quality}
                    onChange={(event) =>
                      setSettings({
                        ...settings,
                        quality: event.currentTarget.valueAsNumber,
                      })
                    }
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor={`${id}-size`}>{m.maxSize}</Label>
                  <select
                    id={`${id}-size`}
                    value={settings.maxSize}
                    onChange={(event) =>
                      setSettings({
                        ...settings,
                        maxSize: Number(event.currentTarget.value),
                      })
                    }
                    className="h-9 w-full min-w-0 rounded-md border border-input bg-background px-2 text-sm"
                  >
                    <option value={0}>{m.keepSize}</option>
                    {[4096, 2048, 1024, 512, 256].map((size) => (
                      <option value={size} key={size}>
                        {m.pixels.replace("{size}", () => units.format(size))}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </fieldset>
          <Button
            type="submit"
            aria-disabled={!enabled || working || undefined}
            variant={output?.kind === "ready" ? "outline" : "default"}
            className="min-h-10 justify-self-start aria-disabled:opacity-50"
          >
            {working ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Minimize2 data-icon="inline-start" aria-hidden="true" />
            )}
            {working ? m.working : m.compress}
          </Button>
          <p className="sr-only" role="status">
            {working ? m.working : output?.kind === "ready" ? m.ready : ""}
          </p>
          {problem && (
            <Alert
              variant={noChange ? "default" : "destructive"}
              className="text-start"
            >
              <AlertDescription>{problem}</AlertDescription>
            </Alert>
          )}
        </form>
        <Results
          file={file}
          result={output?.kind === "ready" ? output : undefined}
          lang={lang}
          messages={m}
        />
      </div>
    </div>
  )
}

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: Copy
}) {
  const latest = useRef(0)
  const [picked, setPicked] = useState<{ file: File; id: number }>()
  const [sampleState, setSampleState] = useState<"loading" | "failed">()

  function open(file: File) {
    setPicked({ file, id: ++latest.current })
    setSampleState(undefined)
  }

  async function openExample() {
    const request = ++latest.current
    setSampleState("loading")
    try {
      const file = await sample()
      if (request === latest.current) open(file)
    } catch {
      if (request === latest.current) setSampleState("failed")
    }
  }

  return (
    <MeshFileInput
      accept=".glb"
      open={m.open}
      example={m.example}
      drop={m.drop}
      privacy={m.privacy}
      icon={<FileArchive aria-hidden="true" />}
      filled={Boolean(picked)}
      onFile={open}
      onExample={() => void openExample()}
      working={sampleState === "loading" ? m.loading : undefined}
      error={sampleState === "failed" ? m.failed : undefined}
    >
      {picked && (
        <Editor key={picked.id} file={picked.file} lang={lang} messages={m} />
      )}
    </MeshFileInput>
  )
}
