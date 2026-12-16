import { useCallback, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { parseCount, selections } from "./core/count"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function PermutationCombinationCalculator({
  messages: m,
}: Readonly<{ messages: Messages }>) {
  const id = useId()
  const [values, setValues] = useState({ n: "10", r: "3" })
  const [repeat, setRepeat] = useState(false)
  const hydrate = useCallback((node: HTMLInputElement | null) => {
    if (node) {
      const { name, value } = node
      setValues((prev) =>
        prev[name as keyof typeof prev] === value
          ? prev
          : { ...prev, [name]: value }
      )
    }
  }, [])
  const n = parseCount(values.n)
  const r = parseCount(values.r)
  const invalid = Number.isNaN(n) || Number.isNaN(r)
  const complete = n !== null && r !== null && !invalid
  const empty = complete && n === 0 && r > 0
  const tooMany = complete && !repeat && r > n && !empty
  const error = invalid
    ? m.invalid
    : empty
      ? m.empty
      : tooMany
        ? m.tooMany
        : null
  const counts = complete && !error ? selections(n, r, repeat) : null
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 gap-3 rounded-xl border p-4 sm:p-5 md:col-span-2">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:gap-5">
          {(["n", "r"] as const).map((key) => (
            <div key={key} className="grid min-w-0 content-end gap-2">
              <Label htmlFor={id + key} className="leading-snug">
                {m[key]}
              </Label>
              <Input
                ref={hydrate}
                name={key}
                id={id + key}
                dir="ltr"
                autoComplete="off"
                inputMode="numeric"
                className="h-11 tabular-nums md:text-lg"
                value={values[key]}
                onChange={(e) =>
                  setValues({ ...values, [key]: e.currentTarget.value })
                }
                aria-invalid={
                  Number.isNaN(key === "n" ? n : r) ||
                  (key === "n" ? empty : tooMany)
                }
                aria-describedby={id + "hint"}
              />
            </div>
          ))}
          <Label className="col-span-2 min-h-11 cursor-pointer leading-snug sm:col-span-1 sm:max-w-60">
            <Checkbox
              checked={repeat}
              onCheckedChange={(checked) => setRepeat(checked === true)}
            />
            {m.repeat}
          </Label>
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
      {(["combinations", "permutations"] as const).map((key) => {
        const ordered = key === "permutations"
        const value = counts?.[key] ?? ""
        const long = value.length > 24
        const formula = ordered ? (
          repeat ? (
            <span>
              n<sup>r</sup>
            </span>
          ) : (
            "nPr = n! / (n − r)!"
          )
        ) : repeat ? (
          "C(n + r − 1, r)"
        ) : (
          "nCr = n! / (r! × (n − r)!)"
        )
        return (
          <div
            key={key}
            className="grid min-w-0 content-start gap-2 rounded-xl border bg-muted/30 p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold" id={id + key}>
                {m[key]}
              </h2>
              <ToolCopyButton
                key={value}
                size="icon-sm"
                className="size-10"
                value={value}
                copyLabel={ordered ? m.copyP : m.copyC}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {ordered ? m.ordered : m.unordered}
            </p>
            <output
              key={long ? value : "short"}
              aria-live={long ? "off" : "polite"}
              aria-labelledby={id + key}
              className={
                long
                  ? "max-h-48 overflow-auto font-mono text-base leading-6"
                  : "text-2xl font-semibold tabular-nums sm:text-3xl"
              }
            >
              <bdi dir="ltr">{value || "—"}</bdi>
            </output>
            <p className="text-sm text-muted-foreground">
              <bdi dir="ltr">{counts && r === 0 ? "r = 0 → 1" : formula}</bdi>
            </p>
          </div>
        )
      })}
    </div>
  )
}
