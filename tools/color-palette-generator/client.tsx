import { useCallback, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Shuffle } from "@workspace/ui/icons"
import { palette, cssVariables, schemes, type Scheme } from "./core/palette"
import type english from "./messages/en.json"
export type Messages = typeof english
const initial = "#3366CC"

export default function ColorPaletteGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [text, setText] = useState(initial)
  const [scheme, setScheme] = useState<Scheme>("analogous")
  const hydrate = useCallback((node: HTMLInputElement | null) => {
    if (!node) return
    const value = node.type === "color" ? node.value.toUpperCase() : node.value
    if (value !== initial) setText(value)
  }, [])
  const result = palette(text, scheme)
  const feedback = { copiedLabel: m.copied, failedLabel: m.failed }
  return (
    <div className="grid min-w-0 gap-5 [overflow-wrap:anywhere]">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <Label htmlFor={id}>{m.base}</Label>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={hydrate}
              type="color"
              value={result?.base ?? initial}
              onChange={(e) => setText(e.currentTarget.value.toUpperCase())}
              aria-label={m.picker}
              className="h-11 w-14 cursor-pointer rounded-md border bg-background p-1"
            />
            <Input
              ref={hydrate}
              id={id}
              value={text}
              dir="ltr"
              className="h-11 w-32 min-w-28 flex-1 font-mono sm:max-w-48 md:text-base"
              placeholder="#3366CC"
              spellCheck={false}
              autoComplete="off"
              aria-invalid={!result}
              aria-describedby={result ? undefined : id + "-error"}
              onChange={(e) => setText(e.currentTarget.value)}
            />
            <Button
              type="button"
              variant="outline"
              className="h-auto min-h-10 max-w-full whitespace-normal"
              onClick={() =>
                setText(
                  "#" +
                    Math.floor(Math.random() * 0x1000000)
                      .toString(16)
                      .padStart(6, "0")
                      .toUpperCase()
                )
              }
            >
              <Shuffle />
              {m.random}
            </Button>
          </div>
          {!result && (
            <p
              id={id + "-error"}
              role="alert"
              className="text-sm text-destructive"
            >
              {m.invalid}
            </p>
          )}
        </div>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-medium">{m.scheme}</legend>
          <div className="flex flex-wrap gap-2">
            {schemes.map((key) => (
              <Button
                key={key}
                type="button"
                variant={scheme === key ? "default" : "outline"}
                aria-pressed={scheme === key}
                onClick={() => setScheme(key)}
                className="h-auto min-h-10 max-w-full min-w-0 px-2 [hyphens:auto] whitespace-normal"
              >
                {m[key]}
              </Button>
            ))}
          </div>
        </fieldset>
      </div>
      {result && (
        <>
          <div className="grid gap-2 md:auto-cols-fr md:grid-flow-col">
            {result.colors.map((color) => (
              <div
                key={color}
                className="relative flex min-w-0 items-center overflow-hidden rounded-xl border bg-card hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring md:flex-col"
              >
                <div
                  className="min-h-14 flex-1 self-stretch md:h-44 md:flex-none"
                  style={{ backgroundColor: color }}
                />
                <ToolCopyButton
                  {...feedback}
                  ariaLabel={m.copy + " " + color}
                  value={color}
                  copyLabel={color}
                  variant="ghost"
                  className="h-auto min-h-12 w-36 translate-none! cursor-pointer font-mono text-sm whitespace-normal [direction:ltr] after:absolute after:inset-0 md:w-full"
                />
              </div>
            ))}
          </div>
          {result.merged && (
            <p role="status" className="text-sm text-muted-foreground">
              {m.merged}
            </p>
          )}
          <div
            key={result.colors.join()}
            className="flex flex-wrap justify-end gap-2"
          >
            <ToolCopyButton
              {...feedback}
              copyLabel={m.copyHex}
              value={result.colors.join("\n")}
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
            <ToolCopyButton
              {...feedback}
              copyLabel={m.copyCSS}
              value={cssVariables(result.colors)}
              variant="default"
              className="h-auto min-h-10 max-w-full whitespace-normal"
            />
          </div>
        </>
      )}
    </div>
  )
}
