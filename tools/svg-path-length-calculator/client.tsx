import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { fit, validate } from "./core/path"
import type en from "./messages/en.json"

export type Messages = typeof en
const example = "M 0 80 C 50 -60 100 220 160 80 S 270 20 320 80"
const panel = "grid min-w-0 grid-cols-1 gap-4 rounded-xl border p-4 sm:p-5"
function number(n: number) {
  return String(Number(n.toPrecision(7)))
}
function measure(path: SVGPathElement, position: number) {
  const length = path.getTotalLength()
  if (!length) return null
  const box = path.getBBox()
  if (!box.width && !box.height) return null
  const distance = (length * position) / 100
  const point = path.getPointAtLength(distance)
  return { length, box, distance, point, ...fit(box) }
}
export default function SvgPathLengthCalculator({
  messages: m,
}: {
  messages: Messages
  lang: string
}) {
  const [data, setData] = useState(example)
  const [position, setPosition] = useState(50)
  const input = useRef<HTMLTextAreaElement>(null)
  const path = useRef<SVGPathElement>(null)
  const id = useId()
  const issue = useMemo(() => validate(data), [data])
  const [result, setResult] = useState<ReturnType<typeof measure>>()
  useEffect(() => {
    setResult(path.current ? measure(path.current, position) : undefined)
  }, [data, position])
  const error = issue && issue !== "empty"
  const coordinates = result
    ? number(result.point.x) + ", " + number(result.point.y)
    : ""
  function copy(value: string, label: string) {
    return (
      <ToolCopyButton
        key={value}
        value={value}
        ariaLabel={label}
        copyLabel={label}
        copiedLabel={m.copied}
        failedLabel={m.failed}
        size="icon-sm"
        className="size-11 shrink-0 sm:size-9"
      />
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <div className={panel}>
        <div className="grid gap-2">
          <label htmlFor={id} className="font-semibold">
            {m.data}
          </label>
          <Textarea
            ref={input}
            id={id}
            dir="ltr"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            value={data}
            className="h-28 resize-y font-mono"
            aria-invalid={!!error}
            aria-describedby={id + "hint"}
            onChange={(e) => setData(e.target.value)}
          />
          <div id={id + "hint"} className="text-sm text-muted-foreground">
            {error && (
              <p role="alert" className="text-destructive">
                {m[issue]}
              </p>
            )}
            <p>{m.hint}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setData(example)
              setPosition(50)
              requestAnimationFrame(() => input.current?.select())
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            disabled={!data}
            onClick={() => {
              setData("")
              input.current?.focus()
            }}
          >
            {m.clear}
          </Button>
        </div>
        <div role="status" className="grid gap-4">
          {result && !issue && (
            <>
              <div className="flex items-center justify-between gap-2 border-t pt-4">
                <div className="grid gap-1">
                  <h2 className="text-sm font-medium">{m.length}</h2>
                  <strong className="text-2xl font-semibold tabular-nums">
                    <bdi>{number(result.length)}</bdi>
                  </strong>
                  <span className="text-sm text-muted-foreground">
                    {m.units}
                  </span>
                </div>
                {copy(number(result.length), m.copyLength)}
              </div>
              <div className="grid gap-2 border-t pt-3">
                <h2 className="text-sm font-medium">{m.bounds}</h2>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                  {(["x", "y", "width", "height"] as const).map((key) => (
                    <div key={key} className="flex flex-wrap gap-x-2">
                      <dt className="text-muted-foreground">
                        {key === "width" || key === "height" ? m[key] : key}
                      </dt>
                      <dd className="font-medium tabular-nums">
                        <bdi dir="ltr">{number(result.box[key])}</bdi>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          )}
        </div>
      </div>
      <div className={panel}>
        <h2 className="font-semibold">{m.preview}</h2>
        <div className="relative grid h-52 place-items-center overflow-hidden rounded-lg border bg-muted/25 sm:h-64">
          {!issue && (
            <svg
              aria-label={m.preview}
              role="img"
              className="absolute inset-0 size-full text-teal-700 dark:text-teal-400"
              viewBox={result?.viewBox}
            >
              <path
                visibility={result ? "visible" : "hidden"}
                ref={path}
                d={data}
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {result && (
                <circle
                  cx={result.point.x}
                  cy={result.point.y}
                  r={result.radius}
                  className="fill-orange-600 stroke-background dark:fill-orange-400"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>
          )}
          {(result === null || issue) && (
            <p className="px-4 text-center text-sm text-muted-foreground">
              {issue ? m.empty : m.zero}
            </p>
          )}
        </div>
        {result && !issue && (
          <>
            <div className="grid gap-1">
              <label
                htmlFor={id + "slider"}
                className="flex items-center justify-between gap-2 text-sm font-medium"
              >
                {m.position}
                <bdi dir="ltr">{position}%</bdi>
              </label>
              <input
                id={id + "slider"}
                type="range"
                min="0"
                max="100"
                value={position}
                aria-valuetext={position + "%"}
                onChange={(e) => setPosition(e.target.valueAsNumber)}
                className="h-9 w-full cursor-pointer accent-teal-700 dark:accent-teal-400"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 tabular-nums">
              <dl>
                <dt className="text-sm text-muted-foreground">{m.distance}</dt>
                <dd className="font-medium">
                  <bdi>{number(result.distance)}</bdi>
                </dd>
              </dl>
              <div className="flex items-center gap-2">
                <dl>
                  <dt className="text-sm text-muted-foreground">{m.point}</dt>
                  <dd className="font-medium">
                    <bdi dir="ltr">{coordinates}</bdi>
                  </dd>
                </dl>
                {copy(coordinates, m.copyPoint)}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
