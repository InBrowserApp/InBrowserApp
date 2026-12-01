import { useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { ImageIcon, Trash2 } from "@workspace/ui/icons"
import { NumberField, ZipDownload } from "./controls"
import { packSprites } from "./core/layout"
import { exportAtlas, readSprite, type SpriteFile } from "./images"
import type { Messages } from "./messages"
import { SheetPreview } from "./preview"

type Row = SpriteFile & { id: number }

export function PackPanel({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [sprites, setSprites] = useState<Row[]>([])
  const [gap, setGap] = useState("2")
  const [pending, setPending] = useState(0)
  const [loadError, setLoadError] = useState(false)
  const queue = useRef(Promise.resolve())
  const nextId = useRef(1)
  const pixels = Number(gap)
  const validGap = Number.isSafeInteger(pixels) && pixels >= 0
  const layout = useMemo(
    () =>
      sprites.length > 0 ? packSprites(sprites, validGap ? pixels : 0) : null,
    [sprites, pixels, validGap]
  )
  const preview = useMemo(
    () => layout && ({ kind: "pack", layout } as const),
    [layout]
  )
  const number = new Intl.NumberFormat(lang)

  function add(files: File[]) {
    setPending((current) => current + 1)
    queue.current = queue.current.then(async () => {
      const added: Row[] = []
      for (const file of files) {
        try {
          added.push({ ...(await readSprite(file)), id: nextId.current++ })
        } catch {
          // Keep any valid sprites from a mixed selection.
        }
      }
      setSprites((current) => [...current, ...added])
      setLoadError(added.length !== files.length)
      setPending((current) => current - 1)
    })
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={
          sprites.length
            ? m.spritesAdded.replace("{count}", number.format(sprites.length))
            : ""
        }
        accept="image/png,.png"
        formats="PNG"
        icon={ImageIcon}
        labels={{
          chooseFile: m.chooseSprites,
          changeFile: m.addSprites,
          dropHint: m.dropSprites,
        }}
        onFiles={add}
      />
      {pending > 0 && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {loadError && (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      )}
      {layout && preview && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="w-36 max-w-full">
                <NumberField
                  label={m.spriteGap}
                  value={gap}
                  onChange={setGap}
                />
              </div>
              <ZipDownload
                label={m.downloadAtlas}
                filename="sprite-atlas.zip"
                onExport={validGap ? () => exportAtlas(layout) : undefined}
                messages={m}
              />
            </div>
            <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
              <div className="min-w-0">
                <h2 className="mb-2 text-sm font-medium">{m.spriteList}</h2>
                <ul className="grid max-h-76 gap-1 overflow-y-auto rounded-md border p-1">
                  {layout.frames.map(({ id, width, height, name }) => (
                    <li
                      key={id}
                      className="flex min-w-0 items-center gap-2 rounded-sm bg-muted/35 px-2 py-1"
                      aria-label={name}
                    >
                      <ImageIcon
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm wrap-anywhere">
                          <bdi>{name}</bdi>
                        </p>
                        <bdo
                          dir="ltr"
                          className="text-xs text-muted-foreground tabular-nums"
                        >
                          {number.format(width)} × {number.format(height)} px
                        </bdo>
                      </div>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="size-10 shrink-0 sm:size-8"
                        aria-label={m.remove}
                        onClick={() =>
                          setSprites((current) =>
                            current.filter((sprite) => sprite.id !== id)
                          )
                        }
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
              <SheetPreview preview={preview} messages={m} lang={lang} />
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
