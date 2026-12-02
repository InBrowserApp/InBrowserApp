import type { Topology } from "../core/circuit"

type Position = [x: number, y: number]
type ResistorPosition = [x: number, y: number, vertical?: true]
type Drawing = {
  wires: string
  resistors: ResistorPosition[]
  nodes: Position[]
}

const drawings: Record<Topology, Drawing> = {
  series: {
    wires: "M42 48H90 M162 48H198 M270 48H306 M378 48H400V160H42",
    resistors: [
      [126, 48],
      [234, 48],
      [342, 48],
    ],
    nodes: [],
  },
  parallel: {
    wires:
      "M42 48H382 M42 160H382 M162 48V68 M162 140V160 M272 48V68 M272 140V160 M382 48V68 M382 140V160",
    resistors: [
      [162, 104, true],
      [272, 104, true],
      [382, 104, true],
    ],
    nodes: [
      [162, 48],
      [162, 160],
      [272, 48],
      [272, 160],
    ],
  },
  mixed: {
    wires:
      "M42 48H102 M174 48H382 M42 160H382 M272 48V68 M272 140V160 M382 48V68 M382 140V160",
    resistors: [
      [138, 48],
      [272, 104, true],
      [382, 104, true],
    ],
    nodes: [
      [272, 48],
      [272, 160],
    ],
  },
}

function Schematic({ topology, label }: { topology: Topology; label: string }) {
  const { wires, resistors, nodes } = drawings[topology]
  return (
    <svg
      aria-label={label}
      role="img"
      viewBox="0 0 440 187"
      className="mx-auto block w-full max-w-xl [direction:ltr]"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-muted-foreground"
      >
        <path d={wires} />
        <path
          d="M42 48v46 M42 114v46 M27 94h30 M33 114h18"
          className="stroke-sky-700 dark:stroke-sky-400"
        />
      </g>
      <g className="fill-current text-muted-foreground">
        {nodes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={4} />
        ))}
      </g>
      <g
        className="fill-current font-mono text-[16px] font-semibold text-foreground"
        textAnchor="middle"
      >
        <text x={77} y={88} className="fill-sky-700 dark:fill-sky-400">
          +
        </text>
        <text x={77} y={111} className="fill-sky-700 dark:fill-sky-400">
          V
        </text>
        <text x={77} y={132} className="fill-sky-700 dark:fill-sky-400">
          −
        </text>
      </g>
      {resistors.map(([x, y, vertical], index) => (
        <g key={index} transform={`translate(${x} ${y})`}>
          <path
            d="M-36 0h6l5-8 10 16 10-16 10 16 10-16 10 16 5-8h6"
            transform={vertical ? "rotate(90)" : undefined}
            className="fill-none stroke-foreground"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x={vertical ? 29 : 0}
            y={vertical ? 5 : -16}
            className="fill-current font-mono text-[16px] font-semibold text-foreground"
            textAnchor="middle"
          >
            R{index + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}

export { Schematic }
