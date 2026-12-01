import { absoluteFret, stringNames, type Shape } from "./core/chords"
import type englishMessages from "./messages/en.json"

const firstStringX = 44
const stringSpacing = 25
const nutY = 29
const fretSpacing = 26
const fretCount = 4
const lastStringX = firstStringX + (stringNames.length - 1) * stringSpacing
const lastFretY = nutY + fretCount * fretSpacing
const strings = stringNames.map(
  (_, index) => firstStringX + index * stringSpacing
)
const rows = Array.from(
  { length: fretCount + 1 },
  (_, index) => nutY + index * fretSpacing
)

function fretCenter(fret: number) {
  return nutY + (fret - 0.5) * fretSpacing
}

export default function ChordDiagram({
  shape,
  messages,
}: {
  shape: Shape
  messages: typeof englishMessages
}) {
  const description = shape.frets.map((fret, index) => {
    const string = String(stringNames.length - index)
    if (fret < 0) return messages.stringMuted.replace("{string}", string)
    if (fret === 0) return messages.stringOpen.replace("{string}", string)
    return messages.stringDetail
      .replace("{string}", string)
      .replace("{fret}", String(absoluteFret(shape, fret)))
      .replace("{finger}", String(shape.fingers[index]))
  })

  return (
    <svg
      role="img"
      aria-label={description.join(". ")}
      direction="ltr"
      viewBox="0 0 213 158"
      className="mx-auto block w-full max-w-56 text-foreground"
    >
      {rows.map((y) => {
        const isNut = y === nutY && shape.baseFret === 1
        return (
          <line
            key={y}
            x1={firstStringX}
            x2={lastStringX}
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeOpacity={isNut ? 1 : 0.36}
            strokeWidth={isNut ? 4 : 1}
          />
        )
      })}
      {strings.map((x) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={nutY}
          y2={lastFretY}
          stroke="currentColor"
          strokeOpacity={0.45}
        />
      ))}
      {shape.barres.map((fret) => {
        const y = fretCenter(fret)
        return (
          <line
            key={fret}
            x1={strings[shape.frets.indexOf(fret)]}
            x2={strings[shape.frets.lastIndexOf(fret)]}
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeWidth={17}
            strokeLinecap="round"
          />
        )
      })}
      {shape.frets.map((fret, index) => {
        const x = strings[index]!
        const y = fretCenter(fret)
        return (
          <g key={x}>
            {fret < 0 && (
              <path
                d={`M${x - 3.5} 9 l7 7 m0 -7 l-7 7`}
                stroke="currentColor"
                strokeWidth={1.6}
              />
            )}
            {fret === 0 && (
              <circle
                cx={x}
                cy={12}
                r={4}
                stroke="currentColor"
                fill="none"
                strokeWidth={1.6}
              />
            )}
            {fret > 0 && (
              <>
                <circle cx={x} cy={y} r={8.5} fill="currentColor" />
                <text
                  x={x}
                  y={y}
                  dy=".34em"
                  textAnchor="middle"
                  className="fill-background"
                  fontSize={11}
                  fontWeight={600}
                >
                  {shape.fingers[index]}
                </text>
              </>
            )}
            <text
              x={x}
              y={151}
              textAnchor="middle"
              className="fill-muted-foreground"
              fontSize={11}
            >
              {stringNames[index]}
            </text>
          </g>
        )
      })}
      {shape.baseFret > 1 && (
        <text
          x={24}
          y={46}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={11}
        >
          {shape.baseFret}
        </text>
      )}
    </svg>
  )
}
