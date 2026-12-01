import { useId, useMemo, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { FileJson2, ImageIcon } from "@workspace/ui/icons"
import { NumberField, ZipDownload } from "./controls"
import { readCoordinates } from "./core/coordinates"
import { gridFrames } from "./core/layout"
import { exportSprites, readSprite, type SpriteFile } from "./images"
import type { Messages } from "./messages"
import { SheetPreview } from "./preview"

const DEFAULT_GRID = { columns: "1", rows: "1", gap: "0", margin: "0" }
const GRID_FIELDS = [
  ["columns", "columns", 1],
  ["rows", "rows", 1],
  ["gap", "cellGap", 0],
  ["margin", "outerMargin", 0],
] as const

type JsonFile = { file: File; reading?: boolean; data?: unknown }
type Selection =
  | { status: "opening" | "failed"; file: File }
  | { status: "ready"; file: File; sheet: SpriteFile }

export function SplitPanel({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [selected, setSelected] = useState<Selection>()
  const sheet = selected?.status === "ready" ? selected.sheet : undefined
  const [grid, setGrid] = useState(DEFAULT_GRID)
  const [method, setMethod] = useState<"grid" | "coordinates">("grid")
  const [json, setJson] = useState<JsonFile>()
  const methodId = useId()
  const frames = useMemo(() => {
    if (!sheet) return null
    return method === "grid"
      ? gridFrames(sheet, {
          columns: Number(grid.columns),
          rows: Number(grid.rows),
          gap: Number(grid.gap),
          margin: Number(grid.margin),
        })
      : readCoordinates(json?.data, sheet)
  }, [sheet, method, grid, json])
  const preview = useMemo(
    () => sheet && ({ kind: "split", sheet, frames: frames ?? [] } as const),
    [sheet, frames]
  )
  const error =
    !frames &&
    (method === "grid"
      ? m.gridError
      : json && !json.reading
        ? m.jsonError
        : undefined)

  async function open(file: File) {
    setSelected({ status: "opening", file })
    let result: Selection
    try {
      result = { status: "ready", file, sheet: await readSprite(file) }
    } catch {
      result = { status: "failed", file }
    }
    setSelected((previous) => (previous?.file === file ? result : previous))
  }

  async function openJson(file: File) {
    setJson({ file, reading: true })
    let data: unknown
    try {
      data = JSON.parse(await file.text()) as unknown
    } catch {
      // The same metadata error covers unreadable and mismatched files.
    }
    setJson((previous) => (previous?.file === file ? { file, data } : previous))
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={selected?.file.name ?? ""}
        accept="image/png,.png"
        formats="PNG"
        icon={ImageIcon}
        labels={{
          chooseFile: m.chooseSheet,
          changeFile: m.replaceSheet,
          dropHint: m.dropSheet,
        }}
        onFile={(file) => void open(file)}
      />
      {selected?.status === "opening" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {selected?.status === "failed" && (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      )}
      {sheet && preview && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="grid min-w-36 gap-2">
                <Label htmlFor={methodId}>{m.splitMethod}</Label>
                <Select
                  value={method}
                  onValueChange={(value) =>
                    setMethod(value === "coordinates" ? "coordinates" : "grid")
                  }
                >
                  <SelectTrigger
                    id={methodId}
                    className="min-h-11 w-full sm:min-h-9"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="grid">{m.grid}</SelectItem>
                    <SelectItem value="coordinates">{m.coordinates}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <ZipDownload
                label={m.downloadSprites}
                filename="sprites.zip"
                onExport={
                  frames ? () => exportSprites(sheet, frames) : undefined
                }
                messages={m}
              />
            </div>
            {method === "grid" ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {GRID_FIELDS.map(([key, label, min]) => (
                  <NumberField
                    key={key}
                    label={m[label]}
                    min={min}
                    value={grid[key]}
                    onChange={(value) =>
                      setGrid((previous) => ({ ...previous, [key]: value }))
                    }
                  />
                ))}
              </div>
            ) : (
              <FileDropPicker
                name={json?.file.name ?? ""}
                accept=".json,application/json"
                formats="JSON"
                icon={FileJson2}
                labels={{
                  chooseFile: m.chooseJson,
                  changeFile: m.replaceJson,
                  dropHint: m.dropJson,
                }}
                onFile={(file) => void openJson(file)}
              />
            )}
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <SheetPreview preview={preview} messages={m} lang={lang} />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
