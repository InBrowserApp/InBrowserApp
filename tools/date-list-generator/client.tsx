import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  defaults,
  filtered,
  formats,
  generate,
  previewLimit,
  schedules,
  type Options,
} from "./dates"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-11 min-w-0 whitespace-normal"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
export default function DateListGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [inputs, setInputs] = useState<Options>({
    start: "",
    end: "",
    repeat: "day",
    format: formats[0],
    step: "1",
    names: false,
  })
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setInputs(defaults(new Date()))
    setReady(true)
  }, [])
  const data = ready ? generate(inputs, lang) : undefined
  const error = typeof data === "string" ? data : undefined
  const result = typeof data === "object" ? data : undefined
  const truncated = result && result.count > previewLimit
  const restricted = filtered(inputs.repeat)
  function dateInput(key: "start" | "end") {
    const invalid = error === "invalid" || error === "reversed"
    return (
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        {m[key]}
        <Input
          className="h-11 md:text-base dark:scheme-dark"
          dir="ltr"
          type="date"
          min="0001-01-01"
          max="9999-12-31"
          value={inputs[key]}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : undefined}
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
        />
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-5 rounded-xl border p-4 [overflow-wrap:anywhere] sm:p-5 md:grid-cols-2"
    >
      <div className="grid min-w-0 content-start gap-3">
        <div className="grid items-end gap-3 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {dateInput("start")}
          {dateInput("end")}
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <label className="grid min-w-0 flex-1 basis-36 gap-1.5 text-sm font-medium">
            {m.repeat}
            <select
              className={select}
              value={inputs.repeat}
              onChange={(e) =>
                setInputs({
                  ...inputs,
                  repeat: e.target.value as Options["repeat"],
                })
              }
            >
              {schedules.map((s) => (
                <option key={s} value={s}>
                  {m[s]}
                </option>
              ))}
            </select>
          </label>
          {!restricted && (
            <label className="grid min-w-0 grow basis-20 gap-1.5 text-sm font-medium">
              {m.step}
              <Input
                className="h-11 md:text-base"
                dir="ltr"
                inputMode="numeric"
                autoComplete="off"
                value={inputs.step}
                onChange={(e) => setInputs({ ...inputs, step: e.target.value })}
                aria-invalid={error === "badStep"}
                aria-describedby={
                  error === "badStep" ? id + "error" : undefined
                }
              />
            </label>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">
          {m.hint}
          {restricted
            ? " " + m.filtered
            : inputs.repeat === "month"
              ? " " + m.monthly
              : ""}
        </p>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.format}
          <select
            dir="ltr"
            className={select}
            value={inputs.format}
            onChange={(e) =>
              setInputs({
                ...inputs,
                format: e.target.value as Options["format"],
              })
            }
          >
            {formats.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          {" "}
          <label className="flex min-h-10 items-center gap-2 text-sm font-medium">
            <input
              className="size-4 shrink-0 accent-primary dark:scheme-dark"
              type="checkbox"
              checked={inputs.names}
              onChange={(e) =>
                setInputs({ ...inputs, names: e.target.checked })
              }
            />
            {m.names}
          </label>
          <Button
            variant="ghost"
            className={action}
            onClick={() => setInputs(defaults(new Date()))}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="font-medium" htmlFor={id + "out"}>
            {m.output}
          </label>
          <span role="status" className="text-sm text-muted-foreground">
            {result &&
              m.count.replace("{count}", result.count.toLocaleString(lang))}
          </span>
        </div>
        <Textarea
          className="field-sizing-fixed h-56 resize-y font-mono text-base/5 [tab-size:2] md:h-72 md:text-base/5"
          id={id + "out"}
          dir="ltr"
          aria-describedby={truncated ? id + "preview" : undefined}
          readOnly
          spellCheck={false}
          value={result?.preview ?? ""}
        />
        {truncated && (
          <p id={id + "preview"} className="text-sm text-muted-foreground">
            {m.preview}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <ToolCopyButton
            key={JSON.stringify(inputs)}
            size="default"
            variant="default"
            className={action}
            value={result?.text ?? ""}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            className={action}
            variant="outline"
            disabled={!result}
            onClick={() =>
              downloadBlob(
                new Blob([result!.text()], {
                  type: "text/plain;charset=utf-8",
                }),
                "date-list.txt"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
    </fieldset>
  )
}
