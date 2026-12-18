import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RefreshCcw } from "@workspace/ui/icons"
import { draw, initial, preview, suggestions } from "./core/handle"
import type english from "./messages/en.json"
export type Messages = typeof english

const label = "grid min-w-0 content-end gap-1.5 text-sm font-medium"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function UsernameGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [settings, set] = useState(initial)
  const [words, shuffle] = useState<ReturnType<typeof draw>>()
  useEffect(() => shuffle(draw()), [])
  const result = suggestions(settings, words ?? preview)
  const error =
    typeof result === "number"
      ? m.long.replace("{max}", String(result))
      : result === "invalid"
        ? m.invalid
        : null
  const names = Array.isArray(result) ? result : []
  const copy = {
    disabled: !words,
    copiedLabel: m.copied,
    failedLabel: m.failed,
  }
  return (
    <div
      className="grid min-w-0 gap-5 [overflow-wrap:anywhere]"
      data-suppress-language-suggestion={!!settings.keyword || undefined}
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 gap-3 min-[480px]:grid-cols-2 md:grid-cols-[2fr_1fr_1.35fr]">
          <label className={label + " min-[480px]:max-md:col-span-2"}>
            {m.keyword}
            <Input
              type="search"
              disabled={!words}
              dir="auto"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              autoCorrect="off"
              className="h-11"
              value={settings.keyword}
              placeholder={m.placeholder}
              aria-invalid={!!error}
              aria-describedby={error ? id : undefined}
              onChange={(e) =>
                set({ ...settings, keyword: e.currentTarget.value })
              }
            />
          </label>
          <label className={label}>
            {m.limit}
            <select
              className={select}
              disabled={!words}
              value={settings.limit}
              onChange={(e) =>
                set({ ...settings, limit: Number(e.currentTarget.value) })
              }
            >
              {[12, 15, 20, 30].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className={label}>
            {m.separator}
            <select
              className={select}
              disabled={!words}
              value={settings.separator}
              onChange={(e) =>
                set({ ...settings, separator: e.currentTarget.value })
              }
            >
              <option value="">{m.none}</option>
              <option value="_">{m.underscore}</option>
              <option value=".">{m.dot}</option>
              <option value="-">{m.hyphen}</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
            <input
              className="size-4 shrink-0 accent-primary"
              type="checkbox"
              disabled={!words}
              checked={settings.digits}
              onChange={(e) =>
                set({ ...settings, digits: e.currentTarget.checked })
              }
            />
            {m.digits}
          </label>
          <Button
            className="h-auto min-h-11 whitespace-normal max-sm:w-full"
            disabled={!words || !!error}
            onClick={() => shuffle(draw())}
          >
            <RefreshCcw aria-hidden="true" />
            {m.refresh}
          </Button>
        </div>
        {error && (
          <p id={id} role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      {!error && (
        <div className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">{m.ideas}</h2>
            <ToolCopyButton
              {...copy}
              key={names.join()}
              value={names.join("\n")}
              copyLabel={m.all}
              className="h-auto min-h-11 whitespace-normal"
            />
          </div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {names.map((name) => (
              <li
                key={name}
                className="flex min-w-0 items-center justify-between gap-2 rounded-lg border bg-card py-1 ps-4 pe-1"
              >
                <bdi
                  dir="ltr"
                  className="min-w-0 font-mono text-base select-all"
                >
                  {name}
                </bdi>
                <ToolCopyButton
                  {...copy}
                  value={name}
                  size="icon-sm"
                  variant="ghost"
                  className="size-11 shrink-0"
                  ariaLabel={m.copyOne.replace("{name}", name)}
                  copyLabel={m.copy}
                />
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">{m.notice}</p>
        </div>
      )}
    </div>
  )
}
