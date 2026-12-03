import { TriangleAlert } from "@workspace/ui/icons"

import { boxNames, sides } from "./measurements"

import type {
  CheckedPage,
  Finding,
  PageMeasurement,
  Rectangle,
} from "./measurements"
import type Messages from "./messages/en.json"

const boxStyles = {
  MediaBox: "border-foreground/50",
  CropBox: "border-violet-600 border-dotted dark:border-violet-400",
  BleedBox: "border-orange-600 border-dashed dark:border-orange-400",
  TrimBox: "border-sky-600 dark:border-sky-400",
} satisfies Record<(typeof boxNames)[number], string>

function BoxDiagram({ boxes }: { boxes: PageMeasurement["boxes"] }) {
  const rectangles = Object.values(boxes)
  const minX = Math.min(...rectangles.map(({ x }) => x))
  const minY = Math.min(...rectangles.map(({ y }) => y))
  const width = Math.max(...rectangles.map(({ x, width }) => x + width)) - minX
  const height =
    Math.max(...rectangles.map(({ y, height }) => y + height)) - minY
  const scale = Math.min(210 / width, 200 / height)
  const percent = (value: number, total: number) => `${(100 * value) / total}%`

  return (
    <div
      aria-hidden="true"
      className="grid place-items-center rounded-lg bg-muted/50 px-4 py-5"
    >
      <div
        className="relative bg-background"
        style={{ width: width * scale, height: height * scale }}
      >
        {boxNames.map((name) => {
          const box = boxes[name]
          // Defaults often sit directly on another box's outline.
          if (!box.defined) return null
          return (
            <div
              key={name}
              className={`absolute border-2 ${boxStyles[name]}`}
              style={{
                left: percent(box.x - minX, width),
                top: percent(box.y - minY, height),
                width: percent(box.width, width),
                height: percent(box.height, height),
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export function PagePreview({
  page,
  findings,
  messages,
  dimension,
  measure,
}: {
  page: CheckedPage
  findings: Finding[]
  messages: typeof Messages
  dimension: (box: Rectangle) => string
  measure: (value: number) => string
}) {
  return (
    <div className="grid min-w-0 content-start gap-4">
      {findings.length > 0 && (
        <ul className="grid gap-1.5 rounded-lg border bg-muted/25 px-3 py-2.5 text-sm">
          {findings.map((key) => (
            <li key={key} className="flex items-start gap-2">
              <TriangleAlert
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-400"
              />
              {messages[key]}
            </li>
          ))}
        </ul>
      )}
      {page.boxes && (
        <>
          <div>
            <h3 className="mb-2 text-sm font-medium">{messages.pageBoxes}</h3>
            <BoxDiagram boxes={page.boxes} />
            <dl className="mt-2 text-sm">
              {boxNames.map((name) => {
                const box = page.boxes[name]
                return (
                  <div
                    key={name}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b py-2 last:border-0"
                  >
                    <dt className="flex flex-wrap items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`inline-block w-5 border-b-2 ${boxStyles[name]}`}
                      />
                      <bdi>{name}</bdi>
                      {!box.defined && (
                        <span className="text-xs text-muted-foreground">
                          {messages.defaultBox}
                        </span>
                      )}
                    </dt>
                    <dd>
                      <bdi>{dimension(box)}</bdi>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-medium">{messages.bleed}</h3>
            <dl className="grid grid-cols-2 divide-y overflow-hidden rounded-lg border text-sm sm:grid-cols-4 sm:divide-y-0">
              {sides.map((side) => (
                <div key={side} className="grid min-w-0 gap-1 px-3 py-2.5">
                  <dt className="wrap-anywhere text-muted-foreground">
                    {messages[side]}
                  </dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{measure(page.bleed[side])}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">
              {messages.bleedHint}
            </p>
          </div>
        </>
      )}
    </div>
  )
}
