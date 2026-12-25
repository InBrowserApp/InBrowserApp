import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { check } from "./core/check"
import type english from "./messages/en.json"

export type Messages = typeof english
const example = {
  range: "^1.2.3",
  versions: "1.2.3\n1.10.0\n1.11.0-beta.1\n2.0.0",
}
const panel =
  "grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
const header = "flex min-h-11 flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const colors = {
  match: "text-emerald-700 dark:text-emerald-400",
  outside: "text-muted-foreground",
  invalid: "text-destructive",
}
export default function NpmSemverRangeChecker({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const { range, versions } = input
  const empty = !range && !versions
  const { expanded, error, rows = [], highest } = check(range, versions)
  const rangeError = error && error !== "tooMany"
  const matches = rows
    .filter((r) => r.status === "match")
    .map((r) => r.text)
    .join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset className={panel} disabled={!ready}>
        <div className={header}>
          <Label htmlFor={id + "range"}>{m.range}</Label>
          <Button
            size="sm"
            variant="ghost"
            className={action}
            onClick={() => {
              setInput(empty ? example : { range: "", versions: "" })
              document.getElementById(id + "range")?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <Input
          dir="ltr"
          spellCheck={false}
          autoCapitalize="none"
          className="h-11 font-mono md:text-base"
          id={id + "range"}
          value={range}
          placeholder="^1.2.3"
          aria-invalid={!!rangeError}
          aria-describedby={rangeError ? id + "error" : undefined}
          onChange={(e) => setInput({ ...input, range: e.target.value })}
        />
        {rangeError && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <Label htmlFor={id + "versions"} className="mt-2">
          {m.versions}
        </Label>
        <Textarea
          dir="ltr"
          autoCapitalize="none"
          spellCheck={false}
          id={id + "versions"}
          value={versions}
          className="field-sizing-fixed h-40 min-w-0 resize-y font-mono leading-relaxed md:text-base"
          placeholder={"1.2.3\n1.10.0"}
          aria-invalid={error === "tooMany"}
          aria-describedby={id + "hint"}
          onChange={(e) => setInput({ ...input, versions: e.target.value })}
        />
        {error === "tooMany" ? (
          <p id={id + "hint"} role="alert" className="text-sm text-destructive">
            {m.tooMany}
          </p>
        ) : (
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        )}
      </fieldset>
      <section className={panel}>
        <div className={header}>
          <h2 className="font-medium">{m.highest}</h2>
          <ToolCopyButton
            key={matches}
            className={action}
            value={matches}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <output aria-label={m.highest} className="text-xl font-semibold">
          {highest ? (
            <bdi dir="ltr" className="font-mono">
              {highest}
            </bdi>
          ) : rows.length ? (
            m.none
          ) : (
            "—"
          )}
        </output>
        <div className="grid gap-1 text-sm">
          <span className="text-muted-foreground">{m.expanded}</span>
          <code dir="ltr">{expanded ?? "—"}</code>
        </div>
        {!!rows.length && (
          <ul
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Support keyboard scrolling in browsers that skip scroll containers.
            tabIndex={0}
            className="max-h-80 divide-y overflow-auto border-y text-sm focus-visible:outline-2 focus-visible:outline-ring"
          >
            {rows.map(({ text, status }, i) => (
              <li
                key={i}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
              >
                <code dir="ltr">{text}</code>
                <span className={colors[status]}>{m[status]}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="text-sm text-muted-foreground">{m.prerelease}</p>
      </section>
    </div>
  )
}
