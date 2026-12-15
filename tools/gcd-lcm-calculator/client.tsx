import { useCallback, useId, useRef, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, ChevronDown, Eraser } from "@workspace/ui/icons"
import { calculate } from "./core/calculate"
import type english from "./messages/en.json"

export type Messages = typeof english

const example = "12, 18, 24"

export default function GcdLcmCalculator({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const area = useRef<HTMLTextAreaElement>(null)
  const [input, setInput] = useState("")
  const [expanded, setExpanded] = useState(false)
  const readInput = useCallback((node: HTMLTextAreaElement | null) => {
    area.current = node
    // Include text pasted before the island loaded.
    if (node) setInput(node.value)
  }, [])
  const empty = !input.trim()
  const calculation = calculate(input)
  const result = calculation.kind === "valid" ? calculation : null
  const error =
    calculation.kind === "invalid"
      ? m.invalid.replace("{index}", String(calculation.index))
      : calculation.kind === "tooLong"
        ? m.tooLong
        : null

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor={id} className="text-base leading-snug">
            {m.numbers}
          </Label>
          <Button
            type="button"
            variant={empty ? "outline" : "ghost"}
            size="sm"
            className="h-auto min-h-9 max-w-full whitespace-normal"
            onClick={() => {
              setInput(empty ? example : "")
              setExpanded(false)
              area.current?.focus()
            }}
          >
            {empty ? (
              <BookOpen data-icon="inline-start" />
            ) : (
              <Eraser data-icon="inline-start" />
            )}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Textarea
          ref={readInput}
          id={id}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          placeholder={example}
          rows={3}
          className="field-sizing-fixed grow resize-y overflow-auto font-mono leading-7 md:text-base"
          value={input}
          onChange={(event) => setInput(event.currentTarget.value)}
          aria-invalid={!!error || undefined}
          aria-describedby={id + "-hint"}
        />
        <p
          id={id + "-hint"}
          aria-live="polite"
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {error || m.hint}
        </p>
      </div>
      <div className="grid min-w-0 content-center gap-4 divide-y rounded-xl border bg-muted/40 p-4 [overflow-wrap:anywhere] tabular-nums sm:p-5">
        {(["gcd", "lcm"] as const).map((key) => {
          const value = result?.[key].toString() ?? ""
          const long = value.length > 12
          return (
            <div className="grid gap-2 first:pb-4" key={key}>
              <span className="font-medium">{m[key]}</span>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div
                  role="status"
                  // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Long answers need keyboard scrolling.
                  tabIndex={long ? 0 : undefined}
                  className={
                    long
                      ? "max-h-48 min-w-0 overflow-y-auto text-xl/9 font-semibold focus-visible:outline-ring"
                      : "text-3xl font-semibold"
                  }
                >
                  <span className="sr-only">{m[key]} </span>
                  <bdi dir="ltr">{value || "—"}</bdi>
                </div>
                <ToolCopyButton
                  key={value}
                  value={value}
                  copyLabel={key === "gcd" ? m.copyGcd : m.copyLcm}
                  copiedLabel={m.copied}
                  failedLabel={m.copyFailed}
                  className="h-auto min-h-9 max-w-full whitespace-normal"
                />
              </div>
            </div>
          )
        })}
      </div>
      {result && (
        <div className="min-w-0 rounded-xl border px-4 sm:px-5 md:col-span-2">
          <button
            type="button"
            aria-expanded={expanded}
            className="flex w-full items-center justify-between gap-2 rounded-sm py-3 text-start font-medium focus-visible:outline-ring"
            onClick={() => setExpanded(!expanded)}
          >
            {m.steps}
            <ChevronDown
              className={expanded ? "size-4 rotate-180" : "size-4"}
              aria-hidden
            />
          </button>
          {expanded && (
            <ol
              dir="ltr"
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The steps scroll independently of the page.
              tabIndex={0}
              aria-label={m.steps}
              className="max-h-96 divide-y overflow-y-auto border-t font-mono text-sm leading-6 [overflow-wrap:anywhere] focus-visible:outline-ring"
            >
              {result.steps.map(
                (
                  { next, previousGcd, previousLcm, gcd, divisor, lcm },
                  index
                ) => (
                  <li
                    key={index}
                    className="py-3 [contain-intrinsic-size:auto_5rem] [content-visibility:auto]"
                  >
                    <p>
                      <bdi>{m.gcdSymbol}</bdi>({previousGcd}, {next}) = {gcd}
                    </p>
                    {previousGcd !== previousLcm && lcm !== 0n && (
                      <p>
                        <bdi>{m.gcdSymbol}</bdi>({previousLcm}, {next}) ={" "}
                        {divisor}
                      </p>
                    )}
                    <p>
                      <bdi>{m.lcmSymbol}</bdi>({previousLcm}, {next}) ={" "}
                      <span className="inline-block max-w-full">
                        {lcm !== 0n &&
                          `${previousLcm} ÷ ${divisor} × ${next} = `}
                        {lcm}
                      </span>
                    </p>
                  </li>
                )
              )}
            </ol>
          )}
        </div>
      )}
    </div>
  )
}
