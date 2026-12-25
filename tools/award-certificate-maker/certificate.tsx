import { serif, sans, type Details } from "./core/awards"

export const colors = { navy: "#17365b", green: "#174d42", red: "#78253d" }
const gold = "#af8037"
function Corner() {
  return (
    <g fill={gold}>
      <path
        d="M52 148V52H148M66 120V66H120"
        fill="none"
        stroke={gold}
        strokeWidth="3"
      />
      <path d="M79 79Q105 82 111 111Q82 105 79 79M95 77Q128 68 147 85Q117 94 95 77M77 95Q68 128 85 147Q94 117 77 95" />
      <circle cx="122" cy="122" r="5" />
    </g>
  )
}
function Medal() {
  return (
    <g transform="translate(600 148)" fill={gold}>
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path fill="currentColor" d="M5 44L27 97L39 76L61 81L39 29Z" />
          <path
            d="M57 53Q118 20 112 -39"
            fill="none"
            stroke={gold}
            strokeWidth="3"
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(23 -34) rotate(${i * 14} 0 0)`}>
              <path d="M89 0Q86 -19 73 -24Q69 -9 89 0M89 0Q94 -19 108 -23Q108 -7 89 0" />
            </g>
          ))}
        </g>
      ))}
      <circle r="61" stroke="white" strokeWidth="5" />
      <circle r="49" fill="currentColor" stroke="white" strokeWidth="3" />
      <path
        fill="white"
        d="M0 -34L10 -12L35 -10L16 7L21 32L0 19L-21 32L-16 7L-35 -10L-10 -12Z"
      />
    </g>
  )
}

export function Certificate({
  details,
  sizes,
  recipient,
  color,
}: {
  details: Details
  sizes: Record<keyof Details, number>
  recipient: { name: string; size: number }
  color: string
}) {
  const labels = [
    [details.title, sizes.title, 320, serif],
    [recipient.name, recipient.size, details.reason ? 465 : 495, serif],
    [details.reason, sizes.reason, 565, sans],
    [details.issuer, sizes.issuer, 685, sans],
  ] as const
  return (
    <svg
      viewBox="0 0 1200 820"
      xmlns="http://www.w3.org/2000/svg"
      className="award-face"
      direction="ltr"
      style={{ color }}
      role="img"
      aria-label={labels
        .map(([text]) => text)
        .filter(Boolean)
        .join(" · ")}
    >
      <rect width="1200" height="820" fill="white" />
      <rect
        x="16"
        y="16"
        width="1168"
        height="788"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
      />
      <rect
        x="33"
        y="33"
        width="1134"
        height="754"
        fill="none"
        stroke={gold}
        strokeWidth="2"
      />
      <Corner />
      <g transform="translate(1200 0) scale(-1 1)">
        <Corner />
      </g>
      <g transform="translate(0 820) scale(1 -1)">
        <Corner />
      </g>
      <g transform="translate(1200 820) scale(-1 -1)">
        <Corner />
      </g>
      <Medal />
      <path d="M405 365H577M623 365H795" stroke={gold} strokeWidth="2" />
      <path fill={gold} d="M600 354L614 365L600 376L586 365Z" />
      <path d="M300 625H900" stroke={gold} strokeWidth="2" />
      {labels.map(
        ([text, size, y, font], i) =>
          text && (
            <text
              key={i}
              x="600"
              y={y}
              textAnchor="middle"
              fontSize={size}
              fontFamily={font}
              fill={i < 2 ? "currentColor" : "#30343b"}
            >
              {"\u2068" + text + "\u2069"}
            </text>
          )
      )}
    </svg>
  )
}
