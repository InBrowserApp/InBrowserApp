import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import type { Ref } from "react"
import { ToolPanelCard } from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { layerFilename } from "./filenames"
import type { PixelLayer, Size } from "./model"
import type English from "./messages/en.json"

export type Selection = { layer: PixelLayer; preview?: Blob | null }

function Artwork({ blob, name }: { blob: Blob; name: string }) {
  const url = useObjectUrl(blob)
  const square = "color-mix(in oklab, var(--foreground) 14%, transparent)"
  return url ? (
    <img
      src={url}
      alt={name}
      className="max-h-full max-w-full rounded-sm bg-background bg-size-[20px_20px] object-contain shadow-sm ring-1 ring-border"
      style={{
        backgroundImage: `conic-gradient(${square} 25%, transparent 0 50%, ${square} 0 75%, transparent 0)`,
      }}
    />
  ) : null
}

export function PreviewCard({
  ref,
  composite,
  size,
  selection,
  source,
  messages: m,
  lang,
}: {
  ref: Ref<HTMLDivElement>
  composite: Blob | null
  size: Size
  selection: Selection | null
  source: string
  messages: typeof English
  lang: string
}) {
  const preview = selection ? selection.preview : composite
  const previewing = Boolean(selection && preview === undefined)
  const label = selection ? selection.layer.name || m.untitled : m.design
  const pngName = selection
    ? layerFilename(selection.layer.name)
    : `${source}.png`
  const { width, height } = selection?.layer.size ?? size
  const format = new Intl.NumberFormat(lang).format
  const dimensions = `${format(width)} × ${format(height)}`

  return (
    <ToolPanelCard
      ref={ref}
      role="region"
      aria-label={label}
      className="min-w-0 scroll-mt-4 overflow-hidden"
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b p-3 sm:px-4">
        <div className="min-w-0 flex-1 basis-32">
          <h2 className="font-semibold wrap-anywhere">
            <bdi>{label}</bdi>
          </h2>
          <bdi dir="ltr" className="text-xs text-muted-foreground tabular-nums">
            {dimensions}
          </bdi>
        </div>
        {preview && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11 whitespace-normal sm:min-h-8"
            onClick={() => downloadBlob(preview, pngName)}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.downloadPng}
          </Button>
        )}
        {preview && <CopyImageButton image={preview} messages={m} />}
      </header>
      <div className="flex h-64 min-w-0 items-center justify-center overflow-hidden bg-muted/30 p-4 sm:h-96">
        {preview && (
          <Artwork
            key={selection?.layer.id ?? "design"}
            blob={preview}
            name={label}
          />
        )}
        <p
          role="status"
          className={
            preview
              ? "sr-only"
              : "flex items-center gap-2 text-center text-sm text-muted-foreground"
          }
        >
          {previewing && <Spinner aria-hidden="true" />}
          {preview
            ? selection && <bdi>{label}</bdi>
            : previewing
              ? m.previewing
              : selection
                ? m.previewFailed
                : m.noComposite}
        </p>
      </div>
    </ToolPanelCard>
  )
}
