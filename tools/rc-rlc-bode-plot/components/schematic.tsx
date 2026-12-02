import { isRlc, outputComponent } from "../core/response"
import type { Filter } from "../core/response"

const symbols = {
  R: "M 0 0 H 5 L 9 -7 L 15 7 L 21 -7 L 27 7 L 33 -7 L 39 7 L 43 0 H 48",
  L: "M 0 0 H 4 a 5 5 0 0 1 10 0 a 5 5 0 0 1 10 0 a 5 5 0 0 1 10 0 a 5 5 0 0 1 10 0 H 48",
  C: "M 0 0 H 21 M 21 -8 V 8 M 27 -8 V 8 M 27 0 H 48",
} as const

function Schematic({ filter }: { filter: Filter }) {
  const components = isRlc(filter)
    ? (["R", "L", "C"] as const)
    : (["R", "C"] as const)
  const selected = outputComponent[filter]
  const gap = 216 / components.length
  const margin = (gap - 48) / 2
  return (
    <svg
      aria-hidden="true"
      className="mx-auto block h-29 w-full max-w-90"
      viewBox="0 0 280 106"
      direction="ltr"
      textAnchor="middle"
      fontSize="13"
    >
      <text x="13" y="25" fill="currentColor">
        Vᵢₙ
      </text>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 32 40 H 16 M 248 40 H 264 V 62 M 256 62 H 272 M 259 67 H 269 M 262 72 H 266" />
        <circle cx="13" cy="40" r="3" />
        {components.map((component, index) => {
          const start = 32 + index * gap
          return (
            <g key={component} transform={`translate(${start} 40)`}>
              <path d={`M 0 0 H ${margin} M ${margin + 48} 0 H ${gap}`} />
              <path
                d={symbols[component]}
                transform={`translate(${margin} 0)`}
              />
              <text x={gap / 2} y="-13" fill="currentColor" stroke="none">
                {component}
              </text>
              {component === selected && (
                <g className="text-blue-600 dark:text-sky-400">
                  <circle cx="0" cy="0" r="2.6" fill="currentColor" />
                  <circle cx={gap} cy="0" r="2.6" fill="currentColor" />
                  <path d={`M 0 7 V 60 H ${gap} V 7`} strokeDasharray="2 4" />
                  <text x={gap / 2} y="46" fill="currentColor" stroke="none">
                    Vₒᵤₜ
                  </text>
                </g>
              )}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

export { Schematic }
