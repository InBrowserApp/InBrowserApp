import type { Shape, Round } from "@workspace/solid-dimensions"

export function Diagram({
  shape,
  round,
  showSlant,
}: {
  shape: Shape
  round: Round
  showSlant: boolean
}) {
  const box = shape === "box" || shape === "cube"
  const sphere = shape === "sphere"
  const cylinder = shape === "cylinder"
  const y = sphere ? 78 : 118
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 162"
      className="h-36 max-w-full justify-self-center text-indigo-600 dark:text-indigo-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      direction="ltr"
    >
      {box ? (
        <>
          <g
            transform={
              shape === "cube" ? "translate(30 0) scale(.74 1)" : undefined
            }
          >
            <path
              d="M38 57 98 23H198L138 57Z M138 57 198 23V97L138 131Z"
              fill="currentColor"
              fillOpacity=".13"
            />
            <path d="M38 57H138V131H38Z" />
            <path
              d="M38 131 98 97V23M98 97H198"
              strokeDasharray="4 4"
              opacity=".55"
            />
          </g>
          <g stroke="none" fill="currentColor">
            <text x={shape === "cube" ? 91 : 85} y="151">
              {shape === "cube" ? "a" : "l"}
            </text>
            {shape === "box" && (
              <>
                <text x="169" y="134">
                  w
                </text>
                <text x="19" y="100">
                  h
                </text>
              </>
            )}
          </g>
        </>
      ) : shape === "pyramid" ? (
        <>
          <path
            d="M25 125 120 14 215 85 170 125Z"
            fill="currentColor"
            fillOpacity=".1"
          />
          <path
            d="M120 14V105H140M25 125 70 85H215M70 85 120 14"
            strokeDasharray="4 4"
          />
          <path d="M120 14 170 125M120 95h10v10" />
          {showSlant && <path d="M120 14 97.5 125" strokeWidth="3" />}
          <g stroke="none" fill="currentColor">
            {showSlant && (
              <text x="91" y="73">
                s
              </text>
            )}
            <text x={showSlant ? "126" : "103"} y="74">
              h
            </text>
            <text x="93" y="145">
              a
            </text>
          </g>
        </>
      ) : (
        <>
          {sphere ? (
            <circle
              cx="120"
              cy="78"
              r="64"
              fill="currentColor"
              fillOpacity=".1"
            />
          ) : (
            <>
              <path
                d={
                  cylinder ? "M56 37V118M184 37V118" : "M56 118 120 14 184 118"
                }
              />
              {showSlant && (
                <text x="164" y="74" stroke="none" fill="currentColor">
                  s
                </text>
              )}
              {cylinder && (
                <ellipse
                  cx="120"
                  cy="37"
                  rx="64"
                  ry="20"
                  fill="currentColor"
                  fillOpacity=".13"
                />
              )}
              <path
                d={cylinder ? "M120 37V118" : "M120 14V118"}
                strokeDasharray="5 4"
              />
              <text x="128" y="86" stroke="none" fill="currentColor">
                h
              </text>
            </>
          )}
          <g transform={`translate(120 ${y})`}>
            <path d="M-64 0a64 20 0 0 0 128 0" />
            <path
              d="M-64 0a64 20 0 0 1 128 0"
              strokeDasharray="4 4"
              opacity=".6"
            />
            <path
              d={round === "radius" ? "M0 0H64" : "M-64 0H64"}
              strokeWidth="3"
            />
            <circle r="3" fill="currentColor" />
            <text
              x={round === "radius" ? 30 : -38}
              y="-4"
              stroke="none"
              fill="currentColor"
            >
              {round === "radius" ? "r" : "d"}
            </text>
          </g>
        </>
      )}
    </svg>
  )
}
