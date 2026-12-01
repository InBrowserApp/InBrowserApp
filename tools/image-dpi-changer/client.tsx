import { useId, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, ImageIcon, LoaderCircle, Printer } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { MAX_DPI, readDetails } from "./core/density"
import { dpiFileName, editImage, zipImages, type ImageFile } from "./downloads"
import type { Messages } from "./messages"
import { DpiRows, type Row } from "./rows"

const PRESETS = [72, 96, 150, 300, 600]

export default function ImageDpiChanger({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [rows, setRows] = useState<Row[]>([])
  const [pending, setPending] = useState(0)
  const [value, setValue] = useState("300")
  const [exportStatus, setExportStatus] = useState<
    "idle" | "preparing" | "failed"
  >("idle")
  const nextId = useRef(1)
  const queue = useRef(Promise.resolve())
  const fieldId = useId()
  const entered = Number(value)
  const dpi =
    Number.isInteger(entered) && entered >= 1 && entered <= MAX_DPI
      ? entered
      : undefined
  const valid = rows.filter(
    (row): row is Row & ImageFile => row.details !== undefined
  )
  const busy = exportStatus === "preparing"
  const number = new Intl.NumberFormat(lang)

  function add(files: File[]) {
    setPending((previous) => previous + 1)
    queue.current = queue.current.then(async () => {
      const incoming: Row[] = []
      for (const file of files) {
        let details
        try {
          details = readDetails(await file.arrayBuffer())
        } catch {
          // Keep unreadable files visible with an error and remove action.
        }
        incoming.push({ id: nextId.current++, file, details })
      }
      setRows((previous) => [...previous, ...incoming])
      setPending((previous) => previous - 1)
    })
  }

  async function save(images: ImageFile[], dpi: number) {
    setExportStatus("preparing")
    try {
      const first = images[0]!
      if (images.length === 1)
        downloadBlob(await editImage(first, dpi), dpiFileName(first, dpi))
      else downloadBlob(await zipImages(images, dpi), `images-${dpi}dpi.zip`)
      setExportStatus("idle")
    } catch {
      setExportStatus("failed")
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={
          rows.length
            ? m.sourceCount.replace("{count}", number.format(rows.length))
            : ""
        }
        accept="image/jpeg,image/png,.jpg,.jpeg,.png"
        formats="JPG · PNG"
        labels={m}
        icon={ImageIcon}
        onFiles={add}
      />
      {pending > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {rows.length > 0 && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-end">
              <div className="grid gap-2">
                <Label htmlFor={fieldId} className="flex items-center gap-2">
                  <Printer className="size-4" aria-hidden="true" />
                  {m.resolution}
                </Label>
                <Input
                  id={fieldId}
                  dir="ltr"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={MAX_DPI}
                  step={1}
                  value={value}
                  aria-invalid={!dpi}
                  aria-describedby={dpi ? undefined : `${fieldId}-help`}
                  className="min-h-11 w-32 sm:min-h-9"
                  onChange={(event) => setValue(event.currentTarget.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => (
                  <Button
                    key={preset}
                    type="button"
                    variant={preset === dpi ? "secondary" : "outline"}
                    aria-pressed={preset === dpi}
                    dir="ltr"
                    className="min-h-11 tabular-nums sm:min-h-9"
                    onClick={() => setValue(String(preset))}
                  >
                    {number.format(preset)} DPI
                  </Button>
                ))}
              </div>
            </div>
            {!dpi && (
              <p id={`${fieldId}-help`} className="text-sm text-destructive">
                {m.resolutionHelp}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{m.images}</h2>
              {valid.length > 0 && (
                <Button
                  type="button"
                  disabled={!dpi || busy}
                  className="h-auto min-h-11 whitespace-normal sm:min-h-9"
                  onClick={() => dpi && void save(valid, dpi)}
                >
                  {busy ? (
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Download aria-hidden="true" />
                  )}
                  {busy
                    ? m.preparing
                    : valid.length > 1
                      ? m.downloadZip
                      : m.download}
                </Button>
              )}
            </div>
            {exportStatus === "failed" && (
              <p role="alert" className="text-sm text-destructive">
                {m.exportError}
              </p>
            )}
            <DpiRows
              rows={rows}
              dpi={dpi}
              lang={lang}
              messages={m}
              busy={busy}
              onRemove={(id) =>
                setRows((previous) => previous.filter((row) => row.id !== id))
              }
              onDownload={(image) => dpi && void save([image], dpi)}
            />
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
