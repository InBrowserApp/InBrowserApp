import { useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { profileCsv } from "./profile"
import type { ProfileSample } from "./profile"
import type { Messages } from "./client"

const viewWidth = 460
const viewHeight = 268
const left = 88
const right = 430
const top = 24
const bottom = 208

export function ProfileChart({
  samples,
  lang,
  messages: m,
  filename,
}: {
  samples: ProfileSample[]
  lang: string
  messages: Messages
  filename: string
}) {
  const svg = useRef<SVGSVGElement>(null)
  const elevations = samples.flatMap(({ elevation }) =>
    elevation === null ? [] : [elevation]
  )
  const low = Math.min(...elevations)
  const high = Math.max(...elevations)
  const pad =
    low === high ? Math.max(1, Math.abs(low) * 0.02) : (high - low) * 0.06
  const minimum = low - pad
  const range = high + pad - minimum
  const length = samples.at(-1)!.distance
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
  const x = (distance: number) =>
    left + (length ? distance / length : 0) * (right - left)
  const y = (elevation: number) =>
    bottom - ((elevation - minimum) / range) * (bottom - top)
  const path = samples
    .map(({ distance, elevation }, index) =>
      elevation === null
        ? ""
        : `${index > 0 && samples[index - 1]!.elevation !== null ? "L" : "M"}${x(distance)} ${y(elevation)}`
    )
    .join(" ")
  const isolated = samples.filter(
    ({ elevation }, index) =>
      elevation !== null &&
      samples[index - 1]?.elevation == null &&
      samples[index + 1]?.elevation == null
  )

  function saveChart() {
    const document = svg.current!.cloneNode(true) as SVGSVGElement
    document.setAttribute("color", "#172334")
    document.setAttribute("width", String(viewWidth))
    document.setAttribute("height", String(viewHeight))
    document.querySelector("rect")!.setAttribute("fill", "white")
    downloadBlob(
      new Blob([new XMLSerializer().serializeToString(document)], {
        type: "image/svg+xml",
      }),
      `${filename}-profile.svg`
    )
  }

  return (
    <>
      <svg
        ref={svg}
        direction="ltr"
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        role="img"
        aria-label={m.profile}
        className="block w-full"
        fontFamily="system-ui, sans-serif"
        fontSize={13}
        fill="currentColor"
      >
        <title>{m.profile}</title>
        <rect width={viewWidth} height={viewHeight} fill="transparent" />
        {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
          const axisX = left + fraction * (right - left)
          const axisY = top + fraction * (bottom - top)
          return (
            <g key={fraction}>
              <path
                d={`M${left} ${axisY}H${right} M${axisX} ${top}V${bottom}`}
                stroke="currentColor"
                strokeOpacity={0.18}
              />
              <text
                x={left - 9}
                y={axisY}
                textAnchor="end"
                dominantBaseline="middle"
              >
                {format.format(minimum + (1 - fraction) * range)}
              </text>
              <text x={axisX} y={bottom + 20} textAnchor="middle">
                {format.format(fraction * length)}
              </text>
            </g>
          )
        })}
        <path
          d={path}
          fill="none"
          stroke="#168477"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        {isolated.map((sample, index) => (
          <circle
            key={index}
            cx={x(sample.distance)}
            cy={y(sample.elevation!)}
            r={3}
            fill="#168477"
          />
        ))}
        <text textAnchor="middle" x={(left + right) / 2} y={viewHeight - 9}>
          {m.distance}
        </text>
        <text
          textAnchor="middle"
          transform={`translate(17 ${(top + bottom) / 2}) rotate(-90)`}
        >
          {m.elevation}
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() =>
            downloadBlob(
              new Blob([profileCsv(samples)], {
                type: "text/csv;charset=utf-8",
              }),
              `${filename}-profile.csv`
            )
          }
        >
          <Download aria-hidden="true" /> {m.csv}
        </Button>
        <Button size="sm" variant="outline" onClick={saveChart}>
          <Download aria-hidden="true" /> {m.svg}
        </Button>
      </div>
    </>
  )
}
