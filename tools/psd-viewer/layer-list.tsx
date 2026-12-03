import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronDown,
  Download,
  FileImage,
  Folder,
  Layers,
} from "@workspace/ui/icons"
import type { LayerInfo, PixelLayer } from "./model"
import type English from "./messages/en.json"

type Props = {
  layers: LayerInfo[]
  selected: number | null
  exporting: boolean
  onSelect: (layer: PixelLayer, reveal: boolean) => void
  onDownload: (layer: PixelLayer) => void
  messages: typeof English
}

export function LayerList(props: Props) {
  const {
    layers,
    selected,
    exporting,
    onSelect,
    onDownload,
    messages: m,
  } = props
  return (
    <ul className="space-y-1">
      {layers.map((layer) => {
        const name = layer.name || m.untitled
        const label = (
          <span className="min-w-0 text-start wrap-anywhere">
            <bdi>{name}</bdi>
            {layer.hidden && (
              <span className="ms-2 text-xs font-normal text-muted-foreground">
                {m.hidden}
              </span>
            )}
          </span>
        )
        return (
          <li key={layer.id}>
            {"children" in layer ? (
              <details
                open
                className="[&[open]>summary>svg:first-child]:rotate-0"
              >
                <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  <ChevronDown
                    className="size-3.5 shrink-0 -rotate-90 rtl:rotate-90"
                    aria-hidden="true"
                  />
                  <Folder
                    className="size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {label}
                </summary>
                <div className="ms-2 border-s ps-1.5">
                  <LayerList {...props} layers={layer.children} />
                </div>
              </details>
            ) : "size" in layer ? (
              <div className="flex items-stretch gap-0.5">
                <Button
                  type="button"
                  variant={selected === layer.id ? "secondary" : "ghost"}
                  aria-pressed={selected === layer.id}
                  className="h-auto min-h-11 min-w-0 flex-1 justify-start gap-2 px-2 whitespace-normal"
                  onClick={(event) => onSelect(layer, event.detail > 0)}
                >
                  <FileImage
                    className="text-muted-foreground"
                    aria-hidden="true"
                  />
                  {label}
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-11 text-muted-foreground"
                  aria-label={m.downloadLayer.replace(
                    "{name}",
                    () => `\u2068${name}\u2069`
                  )}
                  title={m.downloadPng}
                  aria-disabled={exporting || undefined}
                  onClick={() => onDownload(layer)}
                >
                  <Download aria-hidden="true" />
                </Button>
              </div>
            ) : (
              <div className="flex min-h-10 items-start gap-2 px-2 py-1.5 text-sm text-muted-foreground">
                <Layers className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  {label}
                  <p className="text-xs">{m.noPixels}</p>
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
