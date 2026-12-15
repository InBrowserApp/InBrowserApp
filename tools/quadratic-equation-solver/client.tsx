import { useCallback, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { coefficient, solve } from "./core/solve"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = ["1", "-5", "6"]
const terms = ["a", "b", "c"]

export default function QuadraticEquationSolver({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const fields = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState(example)
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    fields.current = node
    if (node)
      setInput(
        Array.from(node.querySelectorAll("input"), (field) => field.value)
      )
  }, [])
  const empty = input.every((value) => !value.trim())
  const values = input.map((value) => coefficient(value, lang))
  const [a, b, c] = values
  const invalid = a === "invalid" || b === "invalid" || c === "invalid"
  const zero = a !== "invalid" && a?.isZero()
  const error = invalid ? m.invalid : zero ? m.zero : null
  const result = !invalid && !zero && a && b && c ? solve(a, b, c, lang) : null
  const copy = result?.roots.map((r) => r.value).join("\n") ?? ""
  function change(index: number, value: string) {
    setInput(input.map((old, i) => (i === index ? value : old)))
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.coefficients}</span>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="min-h-9"
            onClick={() => {
              setInput(empty ? example : ["", "", ""])
              fields.current?.querySelector("input")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <bdi dir="ltr" className="text-xl font-semibold">
          ax² + bx + c = 0
        </bdi>
        <div dir="ltr" ref={hydrate} className="grid grid-cols-3 gap-2">
          {terms.map((term, i) => {
            const value = input[i]!
            return (
              <div key={term} className="grid min-w-0 gap-2">
                <Label htmlFor={id + term}>{term}</Label>
                <div className="relative">
                  <Input
                    id={id + term}
                    value={value}
                    autoComplete="off"
                    inputMode="decimal"
                    className="h-11 px-2 pr-9 tabular-nums md:text-base"
                    onChange={(e) => change(i, e.currentTarget.value)}
                    aria-invalid={
                      values[i] === "invalid" ||
                      (i === 0 && !!zero) ||
                      undefined
                    }
                    aria-describedby={id + "hint"}
                  />
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    className="absolute top-1/2 right-0 -translate-y-1/2 text-base"
                    aria-label={m.sign.replace("{term}", term)}
                    onClick={() => {
                      const text = value
                        .replace(/\p{Bidi_Control}/gu, "")
                        .trim()
                      change(
                        i,
                        /^[-−]/.test(text)
                          ? text.slice(1)
                          : "-" + text.replace(/^\+/, "")
                      )
                      fields.current?.querySelectorAll("input")[i]?.focus()
                    }}
                  >
                    ±
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
        <p
          id={id + "hint"}
          aria-live="polite"
          className={
            error ? "text-sm text-destructive" : "text-sm text-muted-foreground"
          }
        >
          {error ?? m.hint}
        </p>
      </div>
      <div className="grid min-w-0 content-start gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-medium">{m.roots}</span>
          <ToolCopyButton
            key={copy}
            size="icon-sm"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid gap-2">
          {result ? (
            <>
              <bdi dir="ltr" className="text-muted-foreground">
                {result.equation}
              </bdi>
              {result.roots.map((r, i) => (
                <bdi
                  dir="ltr"
                  key={i}
                  className="text-2xl font-semibold tabular-nums"
                >
                  x{result.kind === "double" ? "" : i === 0 ? "₁" : "₂"}{" "}
                  {r.approximate ? "≈" : "="} {r.value}
                </bdi>
              ))}
              <span className="text-sm">{m[result.kind]}</span>
            </>
          ) : (
            "—"
          )}
        </div>
      </div>
      {result && (
        <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5 md:col-span-2 md:grid-cols-2">
          {(["discriminant", "formula"] as const).map((key) => (
            <div key={key} className="grid min-w-0 content-start gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                {m[key]}
              </span>
              <bdi dir="ltr" className="tabular-nums">
                {result[key]}
              </bdi>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
