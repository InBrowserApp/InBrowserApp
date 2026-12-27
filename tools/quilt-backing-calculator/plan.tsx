import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { Backing, Layout, Unit } from "./backing"
import type { Messages } from "./client"

const fractions = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"]
type Direction = "vertical" | "horizontal"

function Panels({
  backing,
  layout,
  vertical,
  label,
}: {
  backing: Backing
  layout: Layout
  vertical: boolean
  label: string
}) {
  const { width, length, joins } = layout
  const { seam, fabric } = backing
  // The vertical layout can add surplus width, the horizontal one surplus length.
  // Use one scale so the quilt top is the same size in both diagrams.
  const factor = Math.min(
    280 / (backing.vertical.width ?? width),
    160 / (backing.horizontal.length ?? length)
  )
  const x = (300 - width * factor) / 2
  const y = (180 - length * factor) / 2
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 300 180"
      className="mx-auto w-full max-w-80 rounded-lg bg-muted/50"
    >
      {Array.from({ length: joins + 1 }, (_, i) => {
        const start = i === 0 ? 0 : i * (fabric - 2 * seam) + seam
        const span = fabric - (i > 0 ? seam : 0) - (i < joins ? seam : 0)
        return (
          <rect
            key={i}
            x={x + (vertical ? start * factor : 0)}
            y={y + (vertical ? 0 : start * factor)}
            width={(vertical ? span : width) * factor}
            height={(vertical ? length : span) * factor}
            fill={i % 2 ? "#99d8d1" : "#d1e7fd"}
            stroke="#47768b"
            strokeWidth="0.8"
          />
        )
      })}
      <rect
        x={x + (factor * (width - backing.width)) / 2}
        y={y + (factor * (length - backing.length)) / 2}
        width={backing.width * factor}
        height={backing.length * factor}
        fill="none"
        stroke="#142d4a"
        strokeWidth="2.2"
      />
    </svg>
  )
}

export function Plan({
  backing,
  direction,
  m,
  lang,
  unit,
}: {
  backing: Backing
  direction: Direction
  m: Messages
  lang: string
  unit: Unit
}) {
  const plan = backing[direction]
  const vertical = direction === "vertical"
  const other = vertical ? backing.horizontal : backing.vertical
  const heading = m[direction]
  if (plan.error)
    return (
      <section className="grid content-start gap-3 rounded-xl border bg-card p-4">
        <h2 className="font-medium">{heading}</h2>
        <p role="alert" className="text-sm text-destructive">
          {m[plan.error]}
        </p>
      </section>
    )
  const { joins, cut, total, eighths, tenths } = plan
  const fmt = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 3,
  }).format
  const size = (n: number) => fmt(n / 1000) + " " + unit
  const dimensions = (w: number, h: number) => fmt(w / 1000) + " × " + size(h)
  const yards =
    (eighths >= 8 ? fmt(Math.floor(eighths / 8)) : "") +
    fractions[eighths % 8] +
    " yd"
  const buy = yards + " / " + fmt(tenths / 10) + " m"
  const rows = [
    [m.panels, fmt(joins + 1)],
    [m.cut, size(cut)],
    [m.seams, fmt(joins)],
    [m.size, dimensions(plan.width, plan.length)],
    [m.minimum, size(total)],
  ] as const
  const copy = [
    heading,
    ...(
      [
        [m.width, size(backing.width)],
        [m.length, size(backing.length)],
        [m.fabric, size(backing.fabric)],
        [m.extra, size(backing.extra)],
        [m.seam, size(backing.seam)],
        [m.target, dimensions(backing.targetWidth, backing.targetLength)],
        ...rows,
        [m.buy, buy],
      ] as const
    ).map(
      ([label, value]) =>
        label +
        "  " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    ),
    m.note,
  ].join("\n")
  const shorter = other.total !== undefined && total < other.total
  return (
    <section className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4">
      <h2 className="flex flex-wrap items-center justify-between gap-1 font-medium">
        {heading}
        {shorter && (
          <span className="rounded-md bg-emerald-100 px-2 py-1 text-xs text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
            {m.shorter}
          </span>
        )}
      </h2>
      <Panels
        backing={backing}
        layout={plan}
        vertical={vertical}
        label={heading + " · " + m.diagram}
      />
      <div className="grid gap-1">
        <span className="text-sm text-muted-foreground">{m.buy}</span>
        <strong className="text-xl font-semibold tabular-nums">
          <bdi dir="ltr">{buy}</bdi>
        </strong>
      </div>
      <dl className="grid gap-2 border-t pt-3 text-sm">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap justify-between gap-x-2 gap-y-1"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd dir="ltr" className="font-medium tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <ToolCopyButton
        key={copy}
        className="h-auto min-h-11 max-w-full whitespace-normal"
        value={copy}
        ariaLabel={m.copy + " · " + heading}
        copyLabel={m.copy}
        copiedLabel={m.copied}
        failedLabel={m.failed}
      />
    </section>
  )
}
