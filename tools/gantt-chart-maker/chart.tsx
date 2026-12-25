import { useLayoutEffect, useRef, type Ref } from "react"
import { shiftCalendarDays } from "@workspace/calendar-date"
import type { Chart } from "./core/gantt"
import type { Messages } from "./client"

function Fit({
  text,
  x,
  y,
  width,
  size = 18,
  center = false,
}: {
  text: string
  x: number
  y: number
  width: number
  size?: number
  center?: boolean
}) {
  const ref = useRef<SVGTextElement>(null)
  useLayoutEffect(() => {
    const node = ref.current!
    node.removeAttribute("textLength")
    if (node.getComputedTextLength() > width)
      node.setAttribute("textLength", String(width))
  }, [text, width, size])
  return (
    <text
      ref={ref}
      x={x}
      y={y}
      textAnchor={center ? "middle" : "start"}
      fontSize={size}
      lengthAdjust="spacingAndGlyphs"
    >
      {"\u2068" + text + "\u2069"}
    </text>
  )
}

export function Timeline({
  chart,
  title,
  lang,
  messages: m,
  svg,
}: {
  chart: Chart
  title: string
  lang: string
  messages: Messages
  svg: Ref<SVGSVGElement>
}) {
  const { days, start, tasks } = chart
  const top = title ? 104 : 62
  const height = top + tasks.length * 58 + 12
  const step = 600 / days
  const dateOptions = { calendar: "gregory", timeZone: "UTC" }
  const date = new Intl.DateTimeFormat(lang, {
    ...dateOptions,
    dateStyle: "medium",
  })
  const tick = new Intl.DateTimeFormat(lang, {
    ...dateOptions,
    month: "short",
    day: "numeric",
  })
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  // Rounding six ticks to whole days can put adjacent labels too close together.
  const count = days <= 6 ? days : days <= 10 ? 4 : 6
  const ticks = Array.from({ length: count }, (_, i) =>
    Math.round((i * (days - 1)) / Math.max(count - 1, 1))
  )
  const rows = tasks.map((t) => ({
    ...t,
    range: date.formatRange(t.start, t.end).replace(/\s+/g, " "),
    value: t.progress === null ? "—" : percent.format(t.progress / 100),
  }))
  return (
    <svg
      ref={svg}
      width="1000"
      height={height}
      viewBox={"0 0 1000 " + height}
      className="block h-auto w-full min-w-[680px]"
      role="img"
      aria-label={title || m.chart}
      direction="ltr"
      fontFamily="sans-serif"
      fill="#16243c"
    >
      <desc>
        {rows.map((r) => [r.name, r.range, r.value].join(" · ")).join("\n")}
      </desc>
      <rect width="1000" height={height} fill="#ffffff" />
      {title && (
        <g fontWeight="700">
          <Fit x={24} y={39} text={title} width={948} size={27} />
        </g>
      )}
      <rect x="12" y={top - 42} width="976" height="42" rx="5" fill="#eef2f8" />
      <g fontWeight="600" fill="#354766">
        <Fit text={m.task} x={24} y={top - 15} width={220} />
        <Fit
          text={m.progress}
          x={940}
          y={top - 15}
          width={88}
          size={16}
          center
        />
      </g>
      {ticks.map((day) => {
        const x = 280 + (day + 0.5) * step
        return (
          <g key={day} fill="#354766">
            <Fit
              text={tick.format(shiftCalendarDays(start, day)!)}
              x={Math.min(855, Math.max(300, x))}
              y={top - 15}
              width={78}
              size={16}
              center
            />
            <path
              d={"M" + x + " " + top + "V" + (height - 12)}
              stroke="#e4eaf2"
            />
          </g>
        )
      })}
      {rows.map((r, i) => {
        const x = 280 + r.offset * step
        const width = r.duration * step
        const completed = (width * (r.progress ?? 0)) / 100
        return (
          <g key={i} transform={"translate(0 " + (top + i * 58) + ")"}>
            <path d="M12 58H988" stroke="#e4eaf2" />
            <g fontWeight="600">
              <Fit text={r.name} x={24} y={24} width={236} size={19} />
            </g>
            <g fill="#475569">
              <Fit text={r.range} x={24} y={45} width={236} size={15} />
            </g>
            <rect
              x={x}
              y={17}
              width={width}
              height={24}
              rx={Math.min(5, width / 2)}
              fill={r.progress === null ? "#5487ce" : "#abc9f8"}
            />
            {completed > 0 && (
              <rect
                x={x}
                y={17}
                width={completed}
                height={24}
                rx={Math.min(5, completed / 2)}
                fill="#2255af"
              />
            )}
            <Fit text={r.value} x={940} y={35} width={84} center />
          </g>
        )
      })}
    </svg>
  )
}
