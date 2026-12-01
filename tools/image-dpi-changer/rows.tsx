import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileImage, Trash2 } from "@workspace/ui/icons"
import type { ImageFile } from "./downloads"
import type { Messages } from "./messages"

export type Row = { id: number; file: File; details?: ImageFile["details"] }

const columns =
  "sm:grid-cols-[minmax(8rem,1.5fr)_minmax(0,0.72fr)_minmax(0,0.65fr)_minmax(0,1.15fr)_auto]"

export function DpiRows({
  rows,
  dpi,
  lang,
  messages: m,
  busy,
  onRemove,
  onDownload,
}: {
  rows: Row[]
  dpi?: number
  lang: string
  messages: Messages
  busy: boolean
  onRemove: (id: number) => void
  onDownload: (image: ImageFile) => void
}) {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const pair = (width: number, height: number) =>
    `${number.format(width)} × ${number.format(height)}`
  return (
    <div className="grid gap-2">
      <div
        className={`hidden gap-3 px-3 text-xs font-medium text-muted-foreground sm:grid ${columns}`}
        aria-hidden="true"
      >
        <span>{m.image}</span>
        <span>{m.pixels}</span>
        <span>{m.current}</span>
        <span>{m.printSize}</span>
        <span className="w-17" />
      </div>
      <ul className="grid gap-2">
        {rows.map(({ id, file, details }) => (
          <li
            key={id}
            className={`grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-md border p-3 sm:items-center ${columns}`}
            aria-label={file.name}
          >
            <div className="flex min-w-0 items-center gap-2">
              <FileImage
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <bdi className="min-w-0 text-sm font-medium wrap-anywhere">
                {file.name}
              </bdi>
            </div>
            {details ? (
              <dl className="col-span-2 grid min-w-0 grid-cols-2 gap-2 text-sm sm:contents">
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground sm:sr-only">
                    {m.pixels}
                  </dt>
                  <dd className="tabular-nums">
                    <bdi>{pair(details.width, details.height)} px</bdi>
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs text-muted-foreground sm:sr-only">
                    {m.current}
                  </dt>
                  <dd className="tabular-nums">
                    {details.density ? (
                      <bdi>
                        {details.density.x === details.density.y
                          ? number.format(details.density.x)
                          : pair(details.density.x, details.density.y)}
                      </bdi>
                    ) : (
                      m.notSet
                    )}
                  </dd>
                </div>
                <div className="col-span-2 min-w-0 sm:col-span-1">
                  <dt className="text-xs text-muted-foreground sm:sr-only">
                    {m.printSize}
                  </dt>
                  <dd className="flex flex-wrap items-baseline gap-x-2 tabular-nums sm:block">
                    {dpi ? (
                      <>
                        <bdi className="block">
                          {pair(
                            (details.width / dpi) * 2.54,
                            (details.height / dpi) * 2.54
                          )}{" "}
                          cm
                        </bdi>
                        <bdi className="block text-xs text-muted-foreground">
                          {pair(details.width / dpi, details.height / dpi)} in
                        </bdi>
                      </>
                    ) : (
                      "–"
                    )}
                  </dd>
                </div>
              </dl>
            ) : (
              <p
                className="col-span-2 text-sm text-destructive sm:col-span-3"
                role="alert"
              >
                {m.loadError}
              </p>
            )}
            <div className="col-start-2 row-start-1 flex items-center gap-1 sm:col-start-auto sm:row-start-auto">
              {details && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-10 sm:size-8"
                  aria-label={m.download}
                  title={m.download}
                  disabled={!dpi || busy}
                  onClick={() => onDownload({ file, details })}
                >
                  <Download aria-hidden="true" />
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-10 sm:size-8"
                aria-label={m.remove}
                title={m.remove}
                onClick={() => onRemove(id)}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
