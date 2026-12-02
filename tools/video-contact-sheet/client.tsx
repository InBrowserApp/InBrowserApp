import { useEffect, useId, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Switch } from "@workspace/ui/components/ui/switch"
import { Download, Film, Maximize2 } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { grids } from "./layout"
import type { Settings } from "./layout"
import type { Sheet } from "./sheet"
import type englishMessages from "./messages/en.json"

type Messages = typeof englishMessages
type RenderState = { settings: Settings } & (
  | { status: "working"; done: number }
  | { status: "ready"; sheet: Sheet }
  | { status: "error" }
)

const initialSettings: Settings = { grid: "3x3", timestamps: true }
const gridChoices = Object.entries(grids) as [
  Settings["grid"],
  (typeof grids)[Settings["grid"]],
][]

export default function VideoContactSheet({
  language,
  messages: m,
}: {
  language: string
  messages: Messages
}) {
  const [source, setSource] = useState<{ file: File; id: number }>()
  const [settings, setSettings] = useState(initialSettings)
  const gridId = useId()
  const timestampsId = useId()
  const direction = language === "ar" || language === "he" ? "rtl" : "ltr"
  const number = new Intl.NumberFormat(language, { useGrouping: false })

  return (
    <div
      className="grid min-w-0 gap-4"
      data-suppress-language-suggestion={Boolean(source) || undefined}
    >
      <FileDropPicker
        name={source?.file.name ?? ""}
        compactName
        accept=".mp4,.m4v,.webm,.mov,.mkv,video/mp4,video/webm,video/quicktime,video/x-matroska"
        formats="MP4 · WebM · MOV · MKV"
        icon={Film}
        labels={m}
        onFile={(file) =>
          setSource((current) => ({ file, id: (current?.id ?? 0) + 1 }))
        }
      />
      {source && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <ToolPanelCard className="h-auto">
            <ToolPanelCardContent className="gap-3 sm:grid sm:grid-cols-2 sm:items-end sm:gap-5 lg:grid-cols-1">
              <Field className="gap-2">
                <FieldLabel htmlFor={gridId}>{m.grid}</FieldLabel>
                <Select
                  dir={direction}
                  value={settings.grid}
                  onValueChange={(grid: Settings["grid"]) =>
                    setSettings((current) => ({ ...current, grid }))
                  }
                >
                  <SelectTrigger id={gridId} className="min-h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {gridChoices.map(([value, { columns, rows }]) => (
                      <SelectItem key={value} value={value}>
                        <bdi dir="ltr">
                          {number.format(columns)} × {number.format(rows)}
                        </bdi>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field
                orientation="horizontal"
                className="min-h-11 justify-between gap-3"
              >
                <FieldLabel htmlFor={timestampsId} className="py-2">
                  {m.timestamps}
                </FieldLabel>
                <Switch
                  id={timestampsId}
                  dir="ltr"
                  checked={settings.timestamps}
                  onCheckedChange={(timestamps) =>
                    setSettings((current) => ({ ...current, timestamps }))
                  }
                />
              </Field>
            </ToolPanelCardContent>
          </ToolPanelCard>
          <Preview
            key={source.id}
            file={source.file}
            settings={settings}
            number={number}
            messages={m}
          />
        </div>
      )}
    </div>
  )
}

function Preview({
  file,
  settings,
  number,
  messages: m,
}: {
  file: File
  settings: Settings
  number: Intl.NumberFormat
  messages: Messages
}) {
  const [render, setRender] = useState<RenderState>()
  const current = render?.settings === settings ? render : undefined
  const working = !current || current.status === "working"
  const sheet = current?.status === "ready" ? current.sheet : undefined
  const url = useObjectUrl(sheet?.blob ?? null)
  const { columns, rows } = grids[settings.grid]
  const total = columns * rows

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function create() {
      try {
        const { renderContactSheet } = await import("./sheet")
        const sheet = await renderContactSheet(file, settings, signal, (done) =>
          setRender({ settings, status: "working", done })
        )
        if (!signal.aborted) setRender({ settings, status: "ready", sheet })
      } catch {
        if (!signal.aborted) setRender({ settings, status: "error" })
      }
    }
    void create()
    return () => controller.abort()
  }, [file, settings])

  const ready = sheet && url
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-heading font-medium">{m.preview}</h2>
            {sheet && (
              <p className="text-xs text-muted-foreground">
                <bdi dir="ltr">
                  {number.format(sheet.width)} × {number.format(sheet.height)}{" "}
                  px
                </bdi>
              </p>
            )}
          </div>
          {ready && (
            <Button asChild className="min-h-11">
              <a
                href={url}
                download={`${file.name.replace(/\.[^.]+$/, "") || "video"}-contact-sheet.png`}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                {m.download}
              </a>
            </Button>
          )}
        </div>
        <p
          role="status"
          className={working ? "text-sm text-muted-foreground" : "sr-only"}
        >
          {working ? m.working : ready ? m.ready : ""}
        </p>
        {working && (
          <progress
            aria-label={m.working}
            max={total}
            value={current?.status === "working" ? current.done : undefined}
            className="h-2 w-full accent-primary"
          />
        )}
        {current?.status === "error" && (
          <Alert variant="destructive">
            <AlertDescription>{m.failed}</AlertDescription>
          </Alert>
        )}
        {ready && (
          <a
            href={url}
            target="_blank"
            rel="noopener"
            aria-label={m.openPreview}
            title={m.openPreview}
            className="relative mx-auto w-fit max-w-full cursor-zoom-in rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <img
              src={url}
              width={sheet.width}
              height={sheet.height}
              alt={m.image}
              className="h-auto max-h-[38rem] w-auto max-w-full rounded-md object-contain"
            />
            <span className="absolute end-2 top-2 rounded-md bg-background/90 p-2 shadow-sm">
              <Maximize2 aria-hidden="true" className="size-4" />
            </span>
          </a>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
