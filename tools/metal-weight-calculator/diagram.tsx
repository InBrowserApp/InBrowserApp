import type { Shape } from "./core/metal"

export function Diagram({ shape }: { shape: Shape }) {
  const round = shape === "tube" || shape === "bar"
  const bottom = shape === "plate" ? 75 : 103
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 136"
      direction="ltr"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-32 max-w-full justify-self-center text-indigo-600 dark:text-indigo-400"
    >
      {round ? (
        <>
          <g fill="currentColor" fillOpacity=".15" fillRule="evenodd">
            <path
              d={
                "M120 26a50 50 0 1 1 0 100a50 50 0 1 1 0-100Z" +
                (shape === "tube"
                  ? "M120 40a36 36 0 1 1 0 72a36 36 0 1 1 0-72Z"
                  : "")
              }
            />
          </g>
          <path strokeWidth="1" d="M70 76V9m100 67V9M70 14h40m20 0h40" />
          <text
            x="120"
            y="19"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
          >
            D
          </text>
          {shape === "tube" && (
            <path strokeWidth="1" d="M156 76h43M156 71v10m14-10v10" />
          )}
        </>
      ) : (
        <>
          <path
            fill="currentColor"
            fillOpacity=".15"
            fillRule="evenodd"
            d={
              shape === "box"
                ? "M40 29H200V103H40Z M51 40H189V92H51Z"
                : "M40 55H200V75H40Z"
            }
          />
          <path
            strokeWidth="1"
            d={`M40 ${bottom}V124m160 0V${bottom}M40 119h67m26 0h67`}
          />
          <text
            x="120"
            y="124"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
          >
            W
          </text>
          {shape === "box" ? (
            <>
              <path
                strokeWidth="1"
                d="M40 29H13m27 74H13M18 29v26m0 22v26M189 66h25m-25-5v10m11-10v10"
              />
              <text
                x="18"
                y="71"
                textAnchor="middle"
                fill="currentColor"
                stroke="none"
              >
                H
              </text>
            </>
          ) : (
            <path strokeWidth="1" d="M200 55h18m-18 20h18m-5-20v20" />
          )}
        </>
      )}
      {shape !== "bar" && (
        <text
          x={round ? 203 : 220}
          y={round ? 81 : 71}
          stroke="none"
          fill="currentColor"
        >
          t
        </text>
      )}
    </svg>
  )
}
