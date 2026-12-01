import {
  isVectorTile,
  type TileArchiveDetails,
} from "@workspace/geospatial/tile-archive"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { tileLayerColor } from "@workspace/ui/lib/tile-archive-style"

export type TileDetailMessages = Readonly<
  Record<
    | "layers"
    | "details"
    | "format"
    | "zooms"
    | "bounds"
    | "attributes"
    | "selectFeature"
    | "noAttributes",
    string
  >
>

export type TileSelection = {
  layer: string
  attributes: Record<string, unknown>
}

export function TileArchiveInspector({
  details,
  messages: m,
  lang,
  ready,
  hidden,
  selected,
  onToggle,
}: {
  details: TileArchiveDetails
  messages: TileDetailMessages
  lang: string
  ready: boolean
  hidden: ReadonlySet<string>
  selected?: TileSelection
  onToggle: (name: string, index: number) => void
}) {
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 5 })
  const vector = isVectorTile(details.format)
  return (
    <div
      className={
        vector && details.layers.length
          ? "grid min-w-0 gap-4 sm:grid-cols-2"
          : "grid min-w-0 gap-4"
      }
    >
      <Card className="order-last min-w-0 sm:order-none">
        <CardContent className="grid gap-3 text-sm">
          <h2 className="font-semibold">{m.details}</h2>
          {details.name && (
            <p dir="auto" className="font-medium wrap-anywhere">
              {details.name}
            </p>
          )}
          {details.description && (
            <p dir="auto" className="wrap-anywhere text-muted-foreground">
              {details.description}
            </p>
          )}
          <dl className="grid min-w-0 gap-2">
            <div className="flex flex-wrap justify-between gap-x-3 border-t pt-2">
              <dt className="text-muted-foreground">{m.format}</dt>
              <dd>
                <bdi>{details.format}</bdi>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-3 border-t pt-2">
              <dt className="text-muted-foreground">{m.zooms}</dt>
              <dd className="tabular-nums">
                <bdi>
                  {number.format(details.minZoom)}–
                  {number.format(details.maxZoom)}
                </bdi>
              </dd>
            </div>
            {details.bounds && (
              <div className="grid gap-0.5 border-t pt-2">
                <dt className="text-muted-foreground">{m.bounds}</dt>
                <dd dir="ltr" className="text-start tabular-nums">
                  {details.bounds
                    .map((value) => number.format(value))
                    .join(" · ")}
                </dd>
              </div>
            )}
          </dl>
          {details.attribution && (
            <p
              dir="auto"
              className="text-xs wrap-anywhere text-muted-foreground"
            >
              {details.attribution.replace(/<[^>]*>/g, "")}
            </p>
          )}
        </CardContent>
      </Card>
      {vector && details.layers.length > 0 && (
        <Card className="min-w-0">
          <CardContent className="grid content-start gap-3 text-sm">
            <h2 className="font-semibold">{m.layers}</h2>
            <ul className="grid gap-1">
              {details.layers.map((name, index) => (
                <li key={name}>
                  <label className="flex min-h-9 items-center gap-2 rounded-md px-1 hover:bg-muted">
                    <input
                      type="checkbox"
                      className="size-4 shrink-0 accent-primary"
                      checked={!hidden.has(name)}
                      disabled={!ready}
                      onChange={() => onToggle(name, index)}
                    />
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: tileLayerColor(index) }}
                    />
                    <bdi className="wrap-anywhere">{name}</bdi>
                  </label>
                </li>
              ))}
            </ul>
            {ready && (
              <div aria-live="polite" className="grid gap-2 border-t pt-3">
                <h3 className="font-medium">{m.attributes}</h3>
                {selected ? (
                  <>
                    <bdi className="text-xs wrap-anywhere text-muted-foreground">
                      {selected.layer}
                    </bdi>
                    {Object.keys(selected.attributes).length ? (
                      <dl className="grid gap-1">
                        {Object.entries(selected.attributes).map(
                          ([key, value]) => (
                            <div
                              key={key}
                              className="flex flex-wrap justify-between gap-x-2"
                            >
                              <dt
                                dir="auto"
                                className="wrap-anywhere text-muted-foreground"
                              >
                                {key}
                              </dt>
                              <dd dir="auto" className="wrap-anywhere">
                                {String(value)}
                              </dd>
                            </div>
                          )
                        )}
                      </dl>
                    ) : (
                      <p className="text-muted-foreground">{m.noAttributes}</p>
                    )}
                  </>
                ) : (
                  <p className="text-muted-foreground">{m.selectFeature}</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
