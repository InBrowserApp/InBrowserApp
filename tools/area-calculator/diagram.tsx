import type { Shape } from "./core/area"
const paths = {
  rectangle: "M38 28H202V112H38Z",
  square: "M74 24H166V116H74Z",
  triangle: "M28 112L100 28L212 112Z",
  parallelogram: "M22 112L72 28H218L168 112Z",
  trapezoid: "M28 112L68 28H172L212 112Z",
}
function label(x: number, y: number, text: string) {
  return (
    <text x={x} y={y} fill="currentColor" stroke="none" textAnchor="middle">
      {text}
    </text>
  )
}
export function Diagram({ shape }: { shape: Shape }) {
  const ellipse = shape === "ellipse"
  return (
    <svg
      viewBox="0 0 240 146"
      className="h-36 max-w-full justify-self-center text-indigo-600 dark:text-indigo-400"
      fill="currentColor"
      fillOpacity=".1"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      direction="ltr"
    >
      {ellipse || shape === "circle" ? (
        <ellipse
          cx="120"
          cy="73"
          rx={ellipse ? 90 : 54}
          ry={ellipse ? 46 : 54}
        />
      ) : (
        <path d={paths[shape]} />
      )}
      <g fillOpacity="1" fontSize="17">
        {shape === "rectangle" && (
          <>
            {label(120, 134, "L")}
            {label(219, 75, "w")}
          </>
        )}
        {shape === "square" && label(120, 137, "s")}
        {(shape === "triangle" ||
          shape === "parallelogram" ||
          shape === "trapezoid") && (
          <>
            <path d="M100 28V112" strokeDasharray="5 4" />
            <path d="M100 102H110V112" fill="none" />
            {label(116, 78, "h")}
            {label(shape === "parallelogram" ? 95 : 120, 134, "b")}
            {shape === "trapezoid" && label(120, 20, "a")}
          </>
        )}
        {shape === "circle" && (
          <>
            <path d="M66 73H174" />
            {label(120, 64, "d")}
          </>
        )}
        {ellipse && (
          <>
            <path d="M30 73H210M120 27V119" />
            {label(173, 65, "x")}
            {label(133, 53, "y")}
          </>
        )}
      </g>
    </svg>
  )
}
