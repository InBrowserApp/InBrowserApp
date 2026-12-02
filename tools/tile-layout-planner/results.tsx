import { useMemo } from "react"
import { LayoutGrid, Ruler } from "@workspace/ui/icons"
import { tilePaths, type Layout } from "./layout"
import { UNITS, type Unit } from "./measurements"
import type { Messages } from "./messages"
import type { Ref } from "react"

const FULL_COLOR = "#b9d4cf"
const CUT_COLOR = "#eac28a"

export function useLayoutFormat(lang: string, unit: Unit, messages: Messages) {
  return useMemo(() => {
    const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
    const length = (value: number) => number.format(value / UNITS[unit])
    return {
      number: (value: number) => number.format(value),
      size: (width: number, height: number) =>
        `${length(width)} × ${length(height)} ${messages[unit]}`,
      distance: (value: number) => `${length(value)} ${messages[unit]}`,
    }
  }, [lang, unit, messages])
}

type Format = ReturnType<typeof useLayoutFormat>

export function LayoutPreview({
  layout: result,
  messages: m,
  format,
  elementRef,
}: {
  layout: Layout | "invalid" | "tooMany"
  messages: Messages
  format: Format
  elementRef: Ref<HTMLElement>
}) {
  const layout = useMemo(
    () =>
      typeof result === "string"
        ? result
        : { ...result, paths: tilePaths(result) },
    [result]
  )
  const size =
    typeof layout === "string" ? "" : format.size(layout.width, layout.height)

  return (
    <figure
      ref={elementRef}
      className="min-w-0 overflow-hidden rounded-xl border"
      aria-label={m.preview}
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <LayoutGrid
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />{" "}
          {m.preview}
        </span>
        {typeof layout !== "string" && (
          <strong className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Ruler className="size-4 shrink-0" aria-hidden="true" />
            <bdi>{size}</bdi>
          </strong>
        )}
      </figcaption>
      <div className="flex h-[clamp(13rem,45vw,28rem)] items-center justify-center overflow-hidden bg-muted/45 p-4 sm:p-6">
        {typeof layout === "string" ? (
          <p
            role="status"
            className="max-w-64 text-center text-sm text-muted-foreground"
          >
            {m[layout]}
          </p>
        ) : (
          <svg
            className="size-full min-w-0 overflow-visible"
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            width={layout.width}
            height={layout.height}
            role="img"
            aria-label={`${m.preview} · ${size}`}
          >
            <rect width={layout.width} height={layout.height} fill="#fbfafa" />
            <path
              d={layout.paths.full}
              fill={FULL_COLOR}
              stroke="#55716b"
              strokeWidth={0.36}
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={layout.paths.cut}
              fill={CUT_COLOR}
              stroke="#8e653d"
              strokeWidth={0.36}
              vectorEffect="non-scaling-stroke"
            />
            <rect
              width={layout.width}
              height={layout.height}
              fill="none"
              stroke="#435c56"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
      </div>
      {typeof layout !== "string" && (
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t px-4 py-3 text-sm">
          <span className="inline-flex items-center gap-2">
            <i
              className="size-3 rounded-xs border border-[#55716b]"
              style={{ background: FULL_COLOR }}
              aria-hidden="true"
            />
            {m.full}{" "}
            <b className="ms-0.5 tabular-nums">{format.number(layout.full)}</b>
          </span>
          <span className="inline-flex items-center gap-2">
            <i
              className="size-3 rounded-xs border border-[#8e653d]"
              style={{ background: CUT_COLOR }}
              aria-hidden="true"
            />
            {m.cut}{" "}
            <b className="ms-0.5 tabular-nums">{format.number(layout.cut)}</b>
          </span>
        </div>
      )}
    </figure>
  )
}

export function CutList({
  layout,
  messages: m,
  format,
  elementRef,
}: {
  layout: Layout
  messages: Messages
  format: Format
  elementRef: Ref<HTMLElement>
}) {
  return (
    <section
      ref={elementRef}
      className="min-w-0 overflow-hidden rounded-xl border lg:col-start-1"
      aria-label={m.cutList}
    >
      <h2 className="border-b px-4 py-3 text-sm font-semibold">{m.cutList}</h2>
      {layout.cuts.length > 0 ? (
        <table className="w-full table-fixed border-collapse text-start text-sm">
          <thead className="bg-muted/35 text-muted-foreground">
            <tr>
              <th
                scope="col"
                className="w-3/4 px-4 py-2 text-start font-medium"
              >
                {m.pieceSize}
              </th>
              <th
                scope="col"
                className="w-1/4 px-3 py-2 text-end font-medium break-words"
              >
                {m.quantity}
              </th>
            </tr>
          </thead>
          <tbody>
            {layout.cuts.map(({ width, height, quantity }) => (
              <tr key={`${width}x${height}`} className="border-t">
                <td className="px-4 py-2 break-words tabular-nums">
                  <bdi>{format.size(width, height)}</bdi>
                </td>
                <td className="px-3 py-2 text-end tabular-nums">
                  {format.number(quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="px-4 py-3 text-sm text-muted-foreground">{m.noCuts}</p>
      )}
    </section>
  )
}
