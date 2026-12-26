import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, defaults, example, type Field } from "./fabric"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const select =
  "h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 dark:scheme-dark"

export default function CrossStitchFabricCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(example)
  const [options, change] = useState(defaults)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { result, errors } = calculate(input, options, lang)
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="row-span-3 grid min-w-0 grid-rows-subgrid">
        <Label className="self-end leading-snug" htmlFor={id + key}>
          {m[key]}
        </Label>
        <div className="flex gap-2">
          <Input
            id={id + key}
            dir="ltr"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            inputMode={
              key === "width" || key === "height" ? "numeric" : "decimal"
            }
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error ? id + key + "error" : undefined}
          />
          {key === "margin" && (
            <select
              className={select + " w-24 shrink-0"}
              dir="ltr"
              aria-label={m.unit}
              value={options.unit}
              onChange={(e) =>
                change({
                  ...options,
                  unit: e.target.value === "cm" ? "cm" : "in",
                })
              }
            >
              <option>in</option>
              <option>cm</option>
            </select>
          )}
        </div>
        {error && (
          <p
            className="text-sm text-destructive"
            role="alert"
            id={id + key + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const sizes = result
    ? ([
        [m.cut, result.cut],
        [m.design, result.design],
      ] as const)
    : []
  const copy = [
    m.order,
    ...sizes.map(
      ([label, values]) =>
        label +
        ": " +
        values
          .map((v) =>
            lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v
          )
          .join(" / ")
    ),
  ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
          {field("width")}
          {field("height")}
        </div>
        <div className="grid gap-1.5">
          {field("count")}
          <Label htmlFor={id + "over"}>{m.over}</Label>
          <select
            id={id + "over"}
            aria-describedby={id + "hint"}
            className={select}
            value={options.over}
            onChange={(e) =>
              change({ ...options, over: e.target.value === "2" ? "2" : "1" })
            }
          >
            <option value="1">{m.one}</option>
            <option value="2">{m.two}</option>
          </select>
          <p className="text-sm text-muted-foreground" id={id + "hint"}>
            {m.hint}
          </p>
        </div>
        <div className="grid gap-1.5">{field("margin")}</div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(example)
              change(defaults)
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(input).some(Boolean)}
            onClick={() =>
              set({ width: "", height: "", margin: "", count: "" })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-3 tabular-nums">
            {result ? (
              <>
                <p className="text-sm text-muted-foreground">{m.order}</p>
                {sizes.map(([label, values], i) => (
                  <div
                    key={label}
                    className={i ? "grid gap-1 border-t pt-3" : "grid gap-1"}
                  >
                    <h2 className="font-medium">{label}</h2>
                    <strong className={i ? "text-xl" : "text-2xl"}>
                      <bdi dir="ltr">{values[0]}</bdi>
                    </strong>
                    <span className="text-sm text-muted-foreground">
                      <bdi dir="ltr">{values[1]}</bdi>
                    </span>
                  </div>
                ))}
                <svg
                  viewBox="-1 -1 162 162"
                  aria-hidden="true"
                  className="h-36 w-full"
                >
                  <defs>
                    <pattern
                      id={id + "cross"}
                      width="8"
                      height="8"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M1 1L7 7M7 1L1 7"
                        className="stroke-teal-700 dark:stroke-teal-300"
                        strokeWidth="1.5"
                      />
                    </pattern>
                  </defs>
                  <g
                    transform={`translate(${80 * (1 - result.w)} ${80 * (1 - result.h)})`}
                  >
                    <rect
                      width={160 * result.w}
                      height={160 * result.h}
                      className="fill-amber-50 stroke-amber-700 dark:fill-amber-950 dark:stroke-amber-300"
                    />
                    <rect
                      x={160 * result.inset}
                      y={160 * result.inset}
                      width={160 * (result.w - 2 * result.inset)}
                      height={160 * (result.h - 2 * result.inset)}
                      fill={`url(#${id}cross)`}
                      className="stroke-teal-700 dark:stroke-teal-300"
                    />
                  </g>
                </svg>
                <p className="text-sm text-muted-foreground">{m.note}</p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {result && (
            <ToolCopyButton
              key={copy}
              className={action + " justify-self-start"}
              variant="default"
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </section>
      )}
    </div>
  )
}
