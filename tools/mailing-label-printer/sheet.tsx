import type { CSSProperties } from "react"

import { capacity, labelPosition, layouts } from "./core/labels"
import type { Layout, SheetLabel } from "./core/labels"

const labelPadding = 2.5

export function LabelSheet({
  layout,
  labels,
  size,
  number,
  overflow = [],
  printing = false,
}: {
  layout: Layout
  labels: readonly SheetLabel[]
  size: number
  number: Intl.NumberFormat
  overflow?: readonly number[]
  printing?: boolean
}) {
  const { paperWidth, paperHeight, width, height } = layouts[layout]
  const slots = capacity(layout)
  const bySlot = new Map(labels.map((label) => [label.slot, label]))
  const cells = printing
    ? labels.map((label) => label.slot)
    : Array.from({ length: slots }, (_, index) => index)

  const xUnit = (length: number) =>
    printing ? length + "mm" : (100 * length) / paperWidth + "%"
  const yUnit = (length: number) =>
    printing ? length + "mm" : (100 * length) / paperHeight + "%"
  const previewUnit = (length: number) => (100 * length) / paperWidth + "cqw"
  const style = {
    width: printing ? paperWidth + "mm" : "100%",
    height: printing ? paperHeight + "mm" : undefined,
    aspectRatio: paperWidth + " / " + paperHeight,
    "--mail-label-font": printing
      ? size + "pt"
      : previewUnit((size * 25.4) / 72),
    "--mail-label-padding": printing
      ? labelPadding + "mm"
      : previewUnit(labelPadding),
  } as CSSProperties

  return (
    <div
      className={
        printing
          ? "mailing-sheet mailing-sheet-print"
          : "mailing-sheet mailing-sheet-preview"
      }
      style={style}
    >
      {cells.map((slot) => {
        const label = bySlot.get(slot)
        const { x, y } = labelPosition(layout, slot)
        return (
          <div
            className="mailing-label"
            data-overflow={label ? overflow.includes(label.index) : undefined}
            key={slot}
            style={{
              left: xUnit(x),
              top: yUnit(y),
              width: xUnit(width),
              height: yUnit(height),
            }}
          >
            {label ? (
              <div
                className="mailing-label-text"
                dir="auto"
                data-address-index={printing ? label.index : undefined}
              >
                {label.address}
              </div>
            ) : (
              <span className="mailing-slot-number" aria-hidden="true">
                {number.format(slot + 1)}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
