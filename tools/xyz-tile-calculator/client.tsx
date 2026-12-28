import { useId, useState, useRef } from "react"
import { normalizePair } from "@workspace/ui/lib/coordinate-pair"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, maxZoom, sample } from "./core/tile"
import type en from "./messages/en.json"
export type Messages = typeof en
const action = "h-auto min-h-10 min-w-0 max-w-full whitespace-normal"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
export default function XyzTileCalculator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [mode, setMode] = useState<"point" | "tile">("point")
  const [values, setValues] = useState(sample)
  const [zoom, setZoom] = useState(18)
  const point = mode === "point"
  const value = values[mode]
  const update = (text: string) =>
    setValues({ ...values, [mode]: normalizePair(text) })
  const answer = calculate(value, point ? zoom : undefined)
  const error = typeof answer === "string" ? m[answer] : null
  const result = answer && typeof answer !== "string" ? answer : null
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <section className={panel}>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["point", "tile"] as const).map((k) => (
            <Button
              key={k}
              variant={mode === k ? "default" : "ghost"}
              className={action}
              aria-pressed={mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <div className="grid min-w-0 gap-1.5">
          <label className="text-sm font-medium" htmlFor={id}>
            {point ? m.pair : m.path}
          </label>
          <Input
            dir="ltr"
            ref={input}
            className="h-11 md:text-base"
            id={id}
            autoComplete="off"
            spellCheck={false}
            value={value}
            placeholder={sample[mode]}
            onChange={(e) => update(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={id + "hint"}
          />
          <div
            id={id + "hint"}
            className="grid gap-1 text-sm text-muted-foreground"
          >
            {error && (
              <p role="alert" className="text-destructive">
                {error}
              </p>
            )}
            <p>{point ? m.pairHint : m.pathHint}</p>
          </div>
        </div>
        {point && (
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            {m.zoom}
            <select
              dir="ltr"
              className="h-11 rounded-md border bg-background px-3"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            >
              {Array.from({ length: maxZoom + 1 }, (_, i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </label>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              update(sample[mode])
              if (point) setZoom(18)
              queueMicrotask(() => input.current?.select())
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              update("")
              input.current?.focus()
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
      </section>
      <section hidden={!!error} className={panel}>
        <p
          role="status"
          className={result ? "sr-only" : "text-sm text-muted-foreground"}
        >
          {result ? m.xyz + " " + result.xyz : answer === null ? m.empty : null}
        </p>
        {result && (
          <>
            {result.clipped && (
              <p role="status" className="text-sm">
                {m.clipped}
              </p>
            )}
            <dl className="divide-y">
              {(["xyz", "tms", "quadkey", "center", "bounds"] as const).map(
                (key) => (
                  <div
                    key={key}
                    className="grid min-w-0 gap-1 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="flex flex-wrap items-center justify-between gap-2 font-medium">
                      {m[key]}
                      {result[key] && (
                        <ToolCopyButton
                          key={result[key]}
                          className={action}
                          value={result[key]}
                          ariaLabel={m.copy + " · " + m[key]}
                          copyLabel={m.copy}
                          copiedLabel={m.copied}
                          failedLabel={m.failed}
                        />
                      )}
                    </dt>
                    <dd className="min-w-0 text-sm">
                      {result[key] ? (
                        <bdi dir="ltr" className="font-mono">
                          {result[key]}
                        </bdi>
                      ) : (
                        m.root
                      )}
                    </dd>
                  </div>
                )
              )}
            </dl>
          </>
        )}
      </section>
    </div>
  )
}
