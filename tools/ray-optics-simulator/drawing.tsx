import { at, direction, traceScene } from "./core/trace"
import {
  isLens,
  type Kind,
  type Part,
  type Point,
  type Scene,
} from "./core/scene"

const light = "#087965"
const source = "#aa4e13"
const glass = "#285fbc"
const surface = "#424f68"
const guide = "#64748b"

export function PaletteIcon({ kind }: { kind: Kind }) {
  return (
    <svg aria-hidden="true" viewBox="-13 -13 26 26" className="size-6">
      {kind === "beam" ? (
        <path
          d="M-10 -6H9m-3 -3 3 3-3 3M-10 0H9M-10 6H9m-3 -3 3 3-3 3"
          fill="none"
          stroke={source}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <PartMark kind={kind} size={18} />
      )}
    </svg>
  )
}

export function PartMark({ kind, size }: { kind: Kind; size: number }) {
  const half = size / 2
  switch (kind) {
    case "ray":
      return (
        <g
          stroke={source}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="-7" r="3.5" fill="#fff3df" />
          <path d="M-3.5 0H10M6-4l4 4-4 4" fill="none" />
        </g>
      )
    case "point":
      return (
        <g stroke={source} strokeWidth="1.8" strokeLinecap="round">
          <circle r="4.3" fill="#fff3df" />
          <path d="M4 4l4 4M6 0h5M4-4l4-4" />
        </g>
      )
    case "beam":
      return (
        <rect
          x="-8"
          y={-half}
          width="8"
          height={size}
          rx="3"
          fill="#fff3df"
          stroke={source}
          strokeWidth="2.5"
        />
      )
    case "mirror":
      return (
        <g stroke={surface} strokeWidth="2">
          <rect
            x="-4"
            y={-half}
            width="8"
            height={size}
            rx="2"
            fill="#dce3ed"
          />
          <path
            d={`M0 ${-half + 2}V${half - 2}`}
            stroke="#71819c"
            strokeDasharray="4 4"
          />
        </g>
      )
    case "converging":
    case "diverging": {
      const tip = kind === "converging" ? 1 : -1
      return (
        <path
          d={`M0 ${-half}V${half}M-6 ${-half + 7 * tip}L0 ${-half}l6 ${7 * tip}M-6 ${half - 7 * tip}L0 ${half}l6 ${-7 * tip}`}
          fill="none"
          stroke={glass}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )
    }
    case "screen":
      return (
        <g stroke={surface} strokeWidth="2" strokeLinecap="round">
          <path d={`M0 ${-half}V${half}`} strokeWidth="4" />
          <path d={`M0 ${-half}h6M0 ${half}h6`} />
        </g>
      )
  }
}

function Line({
  from,
  to,
  stroke,
}: {
  from: Point
  to: Point
  stroke?: string
}) {
  return <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={stroke} />
}

function RayLine({ from, to }: { from: Point; to: Point }) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const length = Math.hypot(dx, dy)
  const x = from.x + dx * 0.36
  const y = from.y + dy * 0.36
  return (
    <>
      <Line from={from} to={to} />
      {length > 32 && (
        <path
          d="M-5 -3.4 1 0-5 3.4"
          transform={`translate(${x} ${y}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`}
        />
      )}
    </>
  )
}

function LensAxis({ item }: { item: Part }) {
  const axis = direction(item.angle)
  const distance = item.focalLength + 44
  return <Line from={at(item, axis, -distance)} to={at(item, axis, distance)} />
}

function FocalPoints({ item }: { item: Part }) {
  const axis = direction(item.angle)
  return (
    <g fontFamily="system-ui, sans-serif" direction="ltr">
      {[-1, 1].map((side) => {
        const focus = at(item, axis, side * item.focalLength)
        return (
          <g key={side}>
            <circle
              cx={focus.x}
              cy={focus.y}
              r="3.4"
              fill="white"
              stroke={glass}
              strokeWidth="1.5"
            />
            <text
              x={focus.x + 7}
              y={focus.y - 10}
              fill={glass}
              stroke="white"
              strokeWidth="3"
              paintOrder="stroke"
              fontSize="16"
              fontWeight="600"
            >
              F
            </text>
          </g>
        )
      })}
    </g>
  )
}

function ReflectionAngles({
  point,
  normal,
  incident,
  reflected,
  angle,
}: ReturnType<typeof traceScene>["reflections"][number]) {
  if (angle < 6) return null
  const radius = 29
  const start = at(point, normal, radius)
  return (
    <g fontFamily="system-ui, sans-serif" direction="ltr">
      {[incident, reflected].map((ray, index) => {
        const end = at(point, ray, radius)
        const sweep = normal.x * ray.y - normal.y * ray.x > 0 ? 1 : 0
        const offset = 49 / Math.hypot(normal.x + ray.x, normal.y + ray.y)
        const label = at(
          point,
          { x: normal.x + ray.x, y: normal.y + ray.y },
          offset
        )
        return (
          <g key={index}>
            <path
              d={`M${start.x} ${start.y}A${radius} ${radius} 0 0 ${sweep} ${end.x} ${end.y}`}
              stroke={guide}
              strokeWidth="1.4"
            />
            <text
              x={label.x}
              y={label.y}
              fill={guide}
              stroke="white"
              strokeWidth="3"
              paintOrder="stroke"
              dominantBaseline="middle"
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
            >
              {Math.round(angle)}°
            </text>
          </g>
        )
      })}
    </g>
  )
}

export function RayDrawing({
  scene,
  showGuides,
}: {
  scene: Scene
  showGuides: boolean
}) {
  const { paths, guides, reflections } = traceScene(scene)
  const lenses = showGuides ? scene.filter((item) => isLens(item.kind)) : []
  return (
    <g
      pointerEvents="none"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {showGuides && (
        <g stroke={guide} strokeWidth="1.4" strokeDasharray="5 6">
          {guides.map(({ from, to, kind }, index) => (
            <Line
              key={index}
              from={from}
              to={to}
              stroke={kind === "extension" ? source : guide}
            />
          ))}
          {lenses.map((item) => (
            <LensAxis key={item.id} item={item} />
          ))}
        </g>
      )}
      <g stroke={light} strokeWidth="2.15">
        {paths.map((path, index) => (
          <RayLine key={index} {...path} />
        ))}
      </g>
      {lenses.map((item) => (
        <FocalPoints key={item.id} item={item} />
      ))}
      {showGuides &&
        reflections.map((reflection, index) => (
          <ReflectionAngles key={index} {...reflection} />
        ))}
    </g>
  )
}
