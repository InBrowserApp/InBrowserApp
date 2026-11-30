import { useState } from "react"

import type { PlySummary } from "@workspace/model-mesh/ply"
import type { ModelViewerMessages } from "./messages"

export function PlyPointSize({
  label,
  initial,
  numberFormat,
  onChange,
}: {
  label: string
  initial: number
  numberFormat: Intl.NumberFormat
  onChange?: (size: number) => void
}) {
  const [size, setSize] = useState(initial)
  const value = `${numberFormat.format(size)} px`
  return (
    <label className="flex min-h-10 flex-wrap items-center gap-2 px-2 text-sm sm:min-h-8">
      {label}
      <input
        className="h-8 w-24 accent-primary"
        type="range"
        min={1}
        max={12}
        value={size}
        disabled={!onChange}
        aria-valuetext={value}
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber
          onChange?.(next)
          setSize(next)
        }}
      />
      <bdi
        aria-hidden="true"
        className="text-xs text-muted-foreground tabular-nums"
      >
        {value}
      </bdi>
    </label>
  )
}

export function PlyCounts({
  ply,
  messages: m,
  numberFormat,
}: {
  ply: PlySummary
  messages: NonNullable<ModelViewerMessages["ply"]>
  numberFormat: Intl.NumberFormat
}) {
  return (
    <>
      <p>
        {ply.pointSize === undefined ? m.vertices : m.points}{" "}
        <bdi className="text-foreground tabular-nums">
          {numberFormat.format(ply.vertices)}
        </bdi>
      </p>
      {ply.triangles > 0 && (
        <p>
          {m.triangles}{" "}
          <bdi className="text-foreground tabular-nums">
            {numberFormat.format(ply.triangles)}
          </bdi>
        </p>
      )}
    </>
  )
}
