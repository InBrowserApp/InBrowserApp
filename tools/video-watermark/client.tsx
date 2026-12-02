import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Film, Layers, LoaderCircle } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { WatermarkControls, defaultSettings } from "./controls"
import { watermarkPlacement } from "./geometry"
import { readLogo } from "./logo"
import { LogoPicker } from "./logo-picker"
import { WatermarkPreview } from "./preview"
import type { Settings } from "./controls"
import type { Logo } from "./logo"
import type { readFrame } from "./media"
import type messages from "./messages/en.json"

type Messages = typeof messages
type Frame = Awaited<ReturnType<typeof readFrame>>
type Result = { status: "working" | "error" } | { status: "ready"; blob: Blob }

export default function VideoWatermark({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".mp4,.m4v,.mov,.webm,.mkv,video/*"
        formats="MP4, MOV, WebM, MKV"
        icon={Film}
        labels={m}
        onFile={(file) =>
          setSource((current) => ({ file, id: (current?.id ?? 0) + 1 }))
        }
      />
      {source && (
        <Editor
          key={source.id}
          file={source.file}
          language={language}
          messages={m}
        />
      )}
    </div>
  )
}

function Editor({
  file,
  language,
  messages: m,
}: {
  file: File
  language: string
  messages: Messages
}) {
  const logoRequest = useRef(0)
  const active = useRef<AbortController>(null)
  const [frame, setFrame] = useState<Frame | "error">()
  const [logo, setLogo] = useState<{ name: string; asset: Logo }>()
  const [logoStatus, setLogoStatus] = useState<"loading" | "error">()
  const [settings, setSettings] = useState(defaultSettings)
  const [result, setResult] = useState<Result>()

  const asset = logo?.asset
  const frameURL = useObjectUrl(frame && frame !== "error" ? frame.blob : null)
  const logoURL = useObjectUrl(asset?.file ?? null)
  const resultURL = useObjectUrl(
    result?.status === "ready" ? result.blob : null
  )
  const size = frame && frame !== "error" ? frame.size : undefined
  const mark =
    size &&
    asset &&
    watermarkPlacement(size, asset, settings.position, settings.size)
  const working = result?.status === "working"

  useEffect(() => {
    const controller = new AbortController()
    async function prepare() {
      try {
        const { readFrame } = await import("./media")
        const next = await readFrame(file, controller.signal)
        if (!controller.signal.aborted) setFrame(next)
      } catch {
        if (!controller.signal.aborted) setFrame("error")
      }
    }
    void prepare()
    return () => {
      controller.abort()
      active.current?.abort()
      logoRequest.current += 1
    }
  }, [file])

  async function chooseLogo(file: File) {
    const request = ++logoRequest.current
    setLogoStatus("loading")
    try {
      const asset = await readLogo(file)
      if (request !== logoRequest.current) return
      setLogo({ name: file.name, asset })
      setLogoStatus(undefined)
      setResult(undefined)
    } catch {
      if (request === logoRequest.current) setLogoStatus("error")
    }
  }

  function changeSettings(next: Settings) {
    setSettings(next)
    setResult(undefined)
  }

  async function exportVideo() {
    if (!size || !asset || !mark || active.current) return
    const controller = new AbortController()
    active.current = controller
    setResult({ status: "working" })
    try {
      const { watermarkVideo } = await import("./media")
      const blob = await watermarkVideo(
        file,
        asset.file,
        size,
        mark,
        settings.opacity,
        controller.signal
      )
      if (!controller.signal.aborted) setResult({ status: "ready", blob })
    } catch {
      if (!controller.signal.aborted) setResult({ status: "error" })
    } finally {
      if (active.current === controller) active.current = null
    }
  }

  function cancel() {
    active.current?.abort()
    active.current = null
    setResult(undefined)
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        {frame === "error" ? (
          <Alert variant="destructive" className="text-start">
            <AlertDescription>{m.sourceError}</AlertDescription>
          </Alert>
        ) : (
          <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_16rem] lg:grid-rows-[auto_1fr]">
            <LogoPicker
              name={logo?.name}
              status={logoStatus}
              disabled={working}
              onFile={(file) => void chooseLogo(file)}
              messages={m}
            />
            {size && frameURL ? (
              <WatermarkPreview
                size={size}
                frameURL={frameURL}
                logo={
                  logoURL && mark
                    ? { ...mark, url: logoURL, opacity: settings.opacity / 100 }
                    : undefined
                }
                resultURL={resultURL}
                messages={m}
              />
            ) : (
              <p
                role="status"
                className="text-sm text-muted-foreground lg:col-start-1 lg:row-start-1"
              >
                {m.loading}
              </p>
            )}
            {asset && size && frameURL && (
              <div className="grid min-w-0 gap-4 lg:col-start-2 lg:row-start-2">
                <WatermarkControls
                  value={settings}
                  disabled={working}
                  language={language}
                  onChange={changeSettings}
                  messages={m}
                />
                {resultURL ? (
                  <>
                    <p role="status" className="sr-only">
                      {m.ready}
                    </p>
                    <Button
                      asChild
                      className="min-h-11 w-full whitespace-normal"
                    >
                      <a
                        href={resultURL}
                        download={`${file.name.replace(/\.[^.]+$/, "") || "video"}-watermarked.mp4`}
                      >
                        <Download data-icon="inline-start" aria-hidden="true" />
                        {m.download}
                      </a>
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    className="min-h-11 w-full whitespace-normal"
                    onClick={() => void exportVideo()}
                    disabled={
                      working ||
                      logoStatus === "loading" ||
                      result?.status === "ready"
                    }
                  >
                    {working ? (
                      <LoaderCircle
                        data-icon="inline-start"
                        className="motion-safe:animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Layers data-icon="inline-start" aria-hidden="true" />
                    )}
                    {working ? m.working : m.export}
                  </Button>
                )}
                {working && (
                  <>
                    <p role="status" className="sr-only">
                      {m.working}
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      className="min-h-11 w-full"
                      onClick={cancel}
                    >
                      {m.cancel}
                    </Button>
                  </>
                )}
                {result?.status === "error" && (
                  <Alert variant="destructive" className="text-start">
                    <AlertDescription>{m.failed}</AlertDescription>
                  </Alert>
                )}
              </div>
            )}
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
