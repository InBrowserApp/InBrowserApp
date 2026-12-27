import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { OfflineMap } from "@workspace/ui/components/tool/offline-map"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { convert, route, type Mode } from "./polyline"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "min-h-11 h-auto max-w-full whitespace-normal"
const editor = "field-sizing-fixed h-36 resize-y font-mono md:text-base"
const sample = "38.5, -120.2\n40.7, -120.95\n43.252, -126.453"

export default function PolylineConverter({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const source = useRef<HTMLTextAreaElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<Mode>("decode")
  const [precision, setPrecision] = useState(5)
  const [inputs, setInputs] = useState({ decode: "", encode: "" })
  const encode = mode === "encode"
  const value = inputs[mode]
  const result = convert(value, mode, precision)
  const output = result?.output ?? ""
  const error = result?.error
  function update(text: string) {
    // Only edits invalidate the other draft. Toggling alone must not round the source.
    setInputs({ encode: "", decode: "", [mode]: text })
  }
  return (
    <fieldset
      data-polyline-editor=""
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex max-w-full gap-1 rounded-lg bg-muted p-1">
          {(["decode", "encode"] as const).map((k) => (
            <Button
              key={k}
              className={action + " min-w-0"}
              aria-pressed={k === mode}
              variant={mode === k ? "default" : "ghost"}
              onClick={() => {
                if (k !== mode) {
                  if (output && !inputs[k])
                    setInputs({ ...inputs, [k]: output })
                  setMode(k)
                }
              }}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {m.precision}
          <select
            value={precision}
            onChange={(e) => {
              setPrecision(Number(e.target.value))
              if (value) update(value)
            }}
            className="h-11 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
          >
            <option value={5}>5</option>
            <option value={6}>6</option>
          </select>
        </label>
      </div>
      <div className="grid min-w-0 items-start gap-4 md:grid-cols-2">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id}>
              {encode ? m.coords : m.code}
            </label>
            <Button
              className={action}
              variant="outline"
              onClick={() => {
                const next = value
                  ? ""
                  : encode
                    ? sample
                    : convert(sample, "encode", precision)!.output!
                flushSync(() => update(next))
                source.current?.focus()
                if (next) source.current?.select()
              }}
            >
              {value ? m.clear : m.example}
            </Button>
          </div>
          <Textarea
            className={editor}
            dir="ltr"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            ref={source}
            id={id}
            value={value}
            onChange={(e) => update(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={id + "hint"}
          />
          <div id={id + "hint"} className="text-sm text-muted-foreground">
            {error ? (
              <p role="alert" className="text-destructive">
                {error === "line"
                  ? m.line.replace("{n}", result.line.toLocaleString(lang))
                  : m[error]}
              </p>
            ) : encode ? (
              m.rows
            ) : (
              m.paste
            )}
          </div>
        </div>
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="font-medium" htmlFor={id + "out"}>
              {encode ? m.code : m.coords}
            </label>
            <ToolCopyButton
              key={output}
              value={output}
              className={action}
              variant="default"
              size="default"
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          </div>
          <Textarea
            dir="ltr"
            className={editor + " bg-muted/30"}
            id={id + "out"}
            value={output}
            readOnly
            spellCheck={false}
          />
          <p role="status" className="text-sm text-muted-foreground">
            {m.points}{" "}
            <bdi className="font-medium text-foreground">
              {(result?.points?.length ?? 0).toLocaleString(lang)}
            </bdi>
          </p>
        </div>
      </div>
      {result?.points && (
        <OfflineMap
          wrapLand
          minZoom={-1}
          messages={m}
          features={route(result.points)}
        />
      )}
    </fieldset>
  )
}
