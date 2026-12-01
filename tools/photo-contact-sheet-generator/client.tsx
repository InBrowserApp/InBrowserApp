import { useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ImageIcon,
  Trash2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { defaults, makeLayout, pageItems, type Settings } from "./core/layout"
import type { Messages } from "./messages"
import { SheetPreview, useSheetPreview } from "./preview"
import { SheetSettings } from "./settings"
import { readPhoto, sheetPng, sheetsPdf, type Photo } from "./sheet"

export default function PhotoContactSheetGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [settings, setSettings] = useState<Settings>(defaults)
  const [items, setItems] = useState<Photo[]>([])
  const [page, setPage] = useState(0)
  const [pending, setPending] = useState(0)
  const [readErrors, setReadErrors] = useState(0)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const queue = useRef(Promise.resolve())
  const nextId = useRef(1)
  const revision = useRef(0)

  const number = new Intl.NumberFormat(lang)
  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const { paper, orientation, grid, showNames } = settings
  const layout = useMemo(
    () =>
      makeLayout({ paper, orientation, grid, showNames }, direction === "rtl"),
    [paper, orientation, grid, showNames, direction]
  )
  const photos = useMemo(() => {
    if (settings.order === "addedOrder") return items
    const compare = new Intl.Collator(lang, {
      numeric: true,
      sensitivity: "base",
    }).compare
    return [...items].sort((a, b) => compare(a.file.name, b.file.name))
  }, [items, lang, settings.order])
  const capacity = layout.cells.length
  const total = Math.ceil(photos.length / capacity)
  const active = Math.max(0, Math.min(page, total - 1))
  const shown = useMemo(
    () => pageItems(photos, capacity, active),
    [photos, capacity, active]
  )

  const preview = useSheetPreview(layout, shown)

  function clearExportError() {
    revision.current += 1
    setExportError(false)
  }

  function add(files: File[]) {
    setPending((current) => current + 1)
    clearExportError()
    queue.current = queue.current.then(async () => {
      const added: Photo[] = []
      for (const file of files) {
        try {
          added.push(await readPhoto(file, nextId.current++))
        } catch {
          // Other valid photos in the selection remain available.
        }
      }
      setItems((current) => [...current, ...added])
      setReadErrors(files.length - added.length)
      setPending((current) => current - 1)
    })
  }

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((current) => ({ ...current, [key]: value }))
    if (key === "grid" || key === "order") setPage(0)
    clearExportError()
  }

  function remove(id: number) {
    clearExportError()
    setItems((current) => current.filter((item) => item.id !== id))
    const lastPage = Math.max(0, Math.ceil((items.length - 1) / capacity) - 1)
    setPage((current) => Math.min(current, lastPage))
  }

  function navigate(page: number) {
    clearExportError()
    setPage(page)
  }

  async function save(format: "pdf" | "png") {
    const version = revision.current
    setExporting(true)
    setExportError(false)
    try {
      const blob =
        format === "pdf"
          ? await sheetsPdf(layout, photos)
          : await sheetPng(layout, shown)
      const name =
        format === "pdf"
          ? "photo-contact-sheet.pdf"
          : `photo-contact-sheet-${active + 1}.png`
      downloadBlob(blob, name)
    } catch {
      if (version === revision.current) setExportError(true)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={
          items.length
            ? m.photosAdded.replace("{count}", number.format(items.length))
            : ""
        }
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        formats="JPG, PNG, WebP"
        icon={ImageIcon}
        labels={{
          chooseFile: m.choosePhotos,
          changeFile: m.addPhotos,
          dropHint: m.dropPhotos,
        }}
        onFiles={add}
      />
      {pending > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {readErrors > 0 && (
        <p role="alert" className="text-sm text-destructive">
          {m.readError.replace("{count}", number.format(readErrors))}
        </p>
      )}
      {photos.length > 0 && (
        <div className="grid items-start gap-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <ToolPanelCard className="h-auto">
            <ToolPanelCardContent className="gap-4">
              <SheetSettings
                settings={settings}
                messages={m}
                direction={direction}
                number={number}
                update={update}
              />
              <details className="rounded-md border px-2 py-2">
                <summary className="cursor-pointer text-sm font-medium">
                  {m.managePhotos}
                </summary>
                <ol className="mt-2 grid max-h-56 gap-1 overflow-auto">
                  {photos.map((photo) => (
                    <li
                      key={photo.id}
                      className="flex min-w-0 items-center justify-between gap-1 rounded-md bg-muted/35 px-2 py-1"
                    >
                      <bdi className="min-w-0 text-xs wrap-anywhere">
                        {photo.file.name}
                      </bdi>
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="ghost"
                        className="size-9 shrink-0"
                        aria-label={m.removePhoto.replace(
                          "{name}",
                          photo.file.name
                        )}
                        onClick={() => remove(photo.id)}
                      >
                        <Trash2 />
                      </Button>
                    </li>
                  ))}
                </ol>
              </details>
            </ToolPanelCardContent>
          </ToolPanelCard>
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-medium">{m.preview}</h2>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    className="size-10 sm:size-8"
                    aria-label={m.previousPage}
                    disabled={active === 0}
                    onClick={() => navigate(active - 1)}
                  >
                    <ChevronLeft className="rtl:rotate-180" />
                  </Button>
                  <p className="px-1 text-sm tabular-nums">
                    {m.pageCount
                      .replace("{page}", number.format(active + 1))
                      .replace("{total}", number.format(total))}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    className="size-10 sm:size-8"
                    aria-label={m.nextPage}
                    disabled={active + 1 >= total}
                    onClick={() => navigate(active + 1)}
                  >
                    <ChevronRight className="rtl:rotate-180" />
                  </Button>
                </div>
              </div>
              <SheetPreview preview={preview} messages={m} />
              <div className="flex flex-wrap items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="min-h-11 sm:min-h-9"
                  disabled={
                    exporting || pending > 0 || preview.state === "loading"
                  }
                  onClick={() => void save("png")}
                >
                  {m.downloadPng}
                </Button>
                <Button
                  type="button"
                  className="min-h-11 sm:min-h-9"
                  disabled={exporting || pending > 0}
                  onClick={() => void save("pdf")}
                >
                  <Download data-icon="inline-start" />
                  {m.downloadPdf}
                </Button>
              </div>
              {exporting && (
                <p role="status" className="text-sm text-muted-foreground">
                  {m.exporting}
                </p>
              )}
              {exportError && (
                <p role="alert" className="text-sm text-destructive">
                  {m.exportError}
                </p>
              )}
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
