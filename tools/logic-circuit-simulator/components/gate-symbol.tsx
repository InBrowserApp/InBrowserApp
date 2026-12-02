import type { Part } from "../core/circuit"

const and = "M4 4h9a8 8 0 0 1 0 16H4z"
const or = "M4 4h4c5 0 10 3 13 8-3 5-8 8-13 8H4c3-5 3-11 0-16Z"
const xor = "M1 4c3 5 3 11 0 16 " + or
const triangle = "M4 4v16l15-8z"

const paths: Record<Exclude<Part, "input" | "output">, [string, number?]> = {
  and: [and],
  or: [or],
  xor: [xor],
  not: [triangle, 21],
  nand: [and, 23],
  nor: [or, 23],
  xnor: [xor, 23],
}

function GateSymbol({ part }: { part: keyof typeof paths }) {
  const [path, bubble] = paths[part]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 26 24"
      className="size-7"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
    >
      <path d={path} />
      {bubble && <circle cx={bubble} cy={12} r={2} />}
    </svg>
  )
}

export { GateSymbol }
