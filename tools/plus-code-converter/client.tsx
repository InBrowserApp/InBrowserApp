import { useId, useState, useEffect } from "react"
import { normalizePair } from "@workspace/ui/lib/coordinate-pair"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { convert } from "./core/convert"
import { lengths } from "./core/olc"
import type en from "./messages/en.json"
export type Messages = typeof en
const action = "min-h-11 h-auto min-w-0 whitespace-normal"
const example = { encode: "47.0000625, 8.0000625", decode: "8FVC2222+22" }
export default function PlusCodeConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [mode, setMode] = useState<"encode" | "decode">("encode")
  const [inputs, setInputs] = useState({ encode: "", decode: "" })
  const [length, setLength] = useState(10)
  const [reference, setReference] = useState("")
  const encode = mode === "encode"
  const value = inputs[mode]
  const update = (next: string) => setInputs({ ...inputs, [mode]: next })
  const output = convert(value, encode ? length : undefined, reference)
  const error =
    output === "invalidPoint" || output === "invalidCode" ? m[output] : null
  const result = output && typeof output !== "string" ? output : null
  const short =
    output === "needReference" || output === "invalidReference" || result?.short
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["encode", "decode"] as const).map((key) => (
            <Button
              className={action}
              variant={key === mode ? "default" : "ghost"}
              aria-pressed={key === mode}
              key={key}
              onClick={() => setMode(key)}
            >
              {m[key]}
            </Button>
          ))}
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id}>{encode ? m.point : m.code}</Label>
          <Input
            id={id}
            dir="ltr"
            className="h-11 md:text-base"
            value={value}
            onChange={(e) =>
              update(encode ? normalizePair(e.target.value) : e.target.value)
            }
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            placeholder={example[mode]}
            aria-invalid={!!error}
            aria-describedby={id + "help"}
          />
          <div
            className="grid gap-1 text-sm"
            id={id + "help"}
            aria-live="polite"
          >
            {error && <p className="text-destructive">{error}</p>}
            <p className="text-muted-foreground">
              {encode ? m.hint : m.alphabet}
            </p>
          </div>
        </div>
        {short && (
          <div className="grid min-w-0 gap-1.5">
            <Label htmlFor={id + "ref"}>{m.reference}</Label>
            <Input
              id={id + "ref"}
              dir="ltr"
              autoComplete="off"
              placeholder="47, 8"
              className="h-11 md:text-base"
              value={reference}
              onChange={(e) => setReference(normalizePair(e.target.value))}
              aria-invalid={output === "invalidReference"}
              aria-describedby={id + "near"}
            />
            <div id={id + "near"} className="text-sm text-muted-foreground">
              {output === "invalidReference" && (
                <p role="alert" className="text-destructive">
                  {m.invalidPoint}
                </p>
              )}
              {m.nearby}
            </div>
          </div>
        )}
        {encode && (
          <div className="grid gap-1.5">
            <Label htmlFor={id + "length"}>{m.length}</Label>
            <select
              id={id + "length"}
              className="h-11 min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring/50"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
            >
              {lengths.map((n) => (
                <option key={n} value={n}>
                  {n.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </div>
        )}
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => {
            update(value ? "" : example[mode])
            if (!encode) setReference("")
            else if (!value) setLength(10)
          }}
        >
          {value ? m.clear : m.example}
        </Button>
      </fieldset>
      <div
        className="grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 sm:p-5"
        aria-live="polite"
      >
        {result ? (
          <dl className="grid min-w-0 gap-3 tabular-nums">
            {(["code", "center", "southwest", "northeast"] as const).map(
              (key) => (
                <div
                  key={key}
                  className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-2 border-b pb-3"
                >
                  <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                  <dd className="col-start-1 min-w-0">
                    <bdi
                      dir="ltr"
                      className={
                        key === "code"
                          ? "font-mono text-xl font-semibold"
                          : "font-medium"
                      }
                    >
                      {result[key]}
                    </bdi>
                  </dd>
                  <dd className="col-start-2 row-span-2 row-start-1">
                    <ToolCopyButton
                      key={result[key]}
                      value={result[key]}
                      size="icon-sm"
                      className="size-11 sm:size-9"
                      ariaLabel={m.copy + " · " + m[key]}
                      copyLabel={m.copy}
                      copiedLabel={m.copied}
                      failedLabel={m.failed}
                    />
                  </dd>
                </div>
              )
            )}
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </div>
    </div>
  )
}
