import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  generate,
  previewLimit,
  separatorKeys,
  type Inputs,
  type Separator,
} from "./numbers"
import type english from "./messages/en.json"

export type Messages = typeof english
const defaults = { start: "1", end: "10", step: "1", prefix: "", suffix: "" }
const action = "h-auto min-h-10 min-w-0 whitespace-normal"
export default function NumberListGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [inputs, setInputs] = useState<Inputs>(defaults)
  const [separator, setSeparator] = useState<Separator>("line")
  const { errors, error, result } = generate(inputs, separator, lang)
  const truncated = result && result.count > previewLimit
  function field(key: keyof Inputs) {
    const numeric = key !== "prefix" && key !== "suffix"
    const issue = numeric ? errors[key] : undefined
    return (
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1.5">
        <label htmlFor={id + key} className="self-end text-sm font-medium">
          {m[key]}
        </label>
        <Input
          id={id + key}
          className="h-11 md:text-base"
          dir={numeric ? "ltr" : "auto"}
          autoComplete="off"
          inputMode={key === "step" ? "numeric" : "text"}
          placeholder={
            key === "prefix" ? "INV-" : key === "suffix" ? ".txt" : undefined
          }
          value={inputs[key]}
          onChange={(e) => setInputs({ ...inputs, [key]: e.target.value })}
          aria-invalid={!!issue}
          aria-describedby={
            issue ? id + issue : numeric ? id + "Hint" : undefined
          }
        />
      </div>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-5 rounded-xl border p-4 [overflow-wrap:anywhere] sm:p-5 md:grid-cols-2"
    >
      <div className="grid min-w-0 content-start gap-3">
        <div className="grid grid-cols-3 gap-x-2">
          {field("start")}
          {field("end")}
          {field("step")}
        </div>
        {Array.from(new Set(Object.values(errors)), (issue) => (
          <p
            key={issue}
            role="alert"
            id={id + issue}
            className="text-sm text-destructive"
          >
            {m[issue]}
          </p>
        ))}
        <p id={id + "Hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <div className="grid grid-cols-2 gap-x-2">
          {field("prefix")}
          {field("suffix")}
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium" htmlFor={id + "sep"}>
            {m.separator}
          </label>
          <select
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-sm"
            id={id + "sep"}
            value={separator}
            onChange={(e) => setSeparator(e.target.value as Separator)}
          >
            {separatorKeys.map((key) => (
              <option key={key} value={key}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
        <Button
          variant="ghost"
          className={action + " justify-self-start"}
          onClick={() => {
            setInputs(defaults)
            setSeparator("line")
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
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
          className="field-sizing-fixed h-56 resize-y font-mono text-base/5 md:h-60 md:text-base/5"
          id={id + "out"}
          dir="ltr"
          aria-describedby={truncated ? id + "preview" : undefined}
          readOnly
          spellCheck={false}
          value={result?.preview ?? ""}
        />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
        {truncated && (
          <p id={id + "preview"} className="text-sm text-muted-foreground">
            {m.preview}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <ToolCopyButton
            key={JSON.stringify([inputs, separator])}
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
                "number-list.txt"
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
