import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { encode, decode } from "./core/binary"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function TextToBinaryConverter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLTextAreaElement>(null)
  const [data, setData] = useState(() => encode(""))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { text, binary, bits, error } = data
  const empty = !text && !binary
  const format = new Intl.NumberFormat(lang)
  const compact = error ? "" : binary.replace(/[ \t\r\n]/g, "")
  const grouped = compact.replace(/(.{8})(?=.)/g, "$1 ")
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 gap-4 [overflow-wrap:anywhere]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          type="button"
          variant="outline"
          className="h-10"
          onClick={() => {
            setData(encode(empty ? "Hi 👋" : ""))
            first.current!.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        {(["text", "binary"] as const).map((k) => {
          const plain = k === "text"
          const issue = data[k] ? error : undefined
          return (
            <div
              key={k}
              className="grid min-w-0 content-start gap-3 rounded-xl border bg-card p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor={id + k}>{m[k]}</Label>
                <ToolCopyButton
                  key={data[k]}
                  value={data[k]}
                  copyLabel={plain ? m.copyText : m.copyBinary}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                  className="h-auto min-h-9 max-w-full whitespace-normal"
                />
              </div>
              <Textarea
                id={id + k}
                ref={plain ? first : undefined}
                value={data[k]}
                placeholder={
                  error ? undefined : plain ? m.textHint : m.binaryHint
                }
                dir={plain ? "auto" : "ltr"}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                className={
                  "field-sizing-fixed h-36 min-w-0 resize-y leading-relaxed md:h-64 " +
                  (plain ? "" : "font-mono wrap-anywhere")
                }
                aria-invalid={!!issue}
                aria-describedby={issue ? id + "error" : undefined}
                onChange={(e) =>
                  setData(
                    plain
                      ? encode(e.currentTarget.value)
                      : decode(e.currentTarget.value)
                  )
                }
              />
              {issue && (
                <p
                  role="alert"
                  id={id + "error"}
                  className="text-sm text-destructive"
                >
                  {m[issue]}
                </p>
              )}
              {plain ? (
                <div
                  className="flex min-h-9 flex-wrap items-center gap-x-5 text-sm text-muted-foreground"
                  aria-live="polite"
                >
                  <span>
                    {m.bytes}{" "}
                    <bdi className="font-medium text-foreground tabular-nums">
                      {format.format(Math.floor(bits / 8))}
                    </bdi>
                  </span>
                  <span>
                    {m.bits}{" "}
                    <bdi className="font-medium text-foreground tabular-nums">
                      {format.format(bits)}
                    </bdi>
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      [m.group, grouped],
                      [m.compact, compact],
                    ] as const
                  ).map(([label, value]) => (
                    <Button
                      key={label}
                      type="button"
                      variant="outline"
                      disabled={!!error || binary === value}
                      className="h-auto min-h-9 max-w-full whitespace-normal"
                      onClick={() => setData({ ...data, binary: value })}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
