import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Label } from "@workspace/ui/components/ui/label"
import { Download, Eraser, FileText, MessagesSquare } from "@workspace/ui/icons"
import { chatLink } from "./core/link"
import type english from "./messages/en.json"
export type Messages = typeof english
const example = "+1 202 555 0123"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
export default function WhatsAppLinkGenerator({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [ready, setReady] = useState(false)
  const [editing, setEditing] = useState(false)
  useEffect(() => setReady(true), [])
  const result = chatLink(phone, message)
  const error = phone.trim() !== "" && !editing && !result
  const clear = !!(phone || message)
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label htmlFor={id + "-phone"} className="leading-snug">
              {m.phone}
            </Label>
            <Button
              variant="ghost"
              size="sm"
              className={action}
              onClick={() => {
                setPhone(clear ? "" : example)
                setMessage(clear ? "" : m.sample)
                if (clear) input.current?.focus()
              }}
            >
              {clear ? <Eraser /> : <FileText />}
              {clear ? m.clear : m.example}
            </Button>
          </div>
          <Input
            id={id + "-phone"}
            ref={input}
            value={phone}
            type="tel"
            dir="ltr"
            autoComplete="off"
            placeholder={example}
            aria-invalid={error}
            aria-describedby={id + "-hint"}
            className="h-11 md:text-base"
            onChange={(e) => setPhone(e.target.value)}
            onFocus={() => setEditing(true)}
            onBlur={() => setEditing(false)}
          />
          <div id={id + "-hint"} className="text-sm text-muted-foreground">
            {error ? (
              <p role="alert" className="text-destructive">
                {m.invalid}
              </p>
            ) : (
              m.hint
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={id + "-message"} className="leading-snug">
            {m.message}
          </Label>
          <Textarea
            id={id + "-message"}
            dir="auto"
            className="field-sizing-fixed min-h-32 resize-y md:text-base"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={m.sample}
            autoComplete="off"
          />
        </div>
        <p className="text-sm text-muted-foreground">{m.privacy}</p>
      </fieldset>
      <section className={panel}>
        <h2 className="font-medium">{m.link}</h2>
        {result ? (
          <>
            <bdi
              className="font-medium tabular-nums"
              dir="ltr"
              aria-live="polite"
            >
              {result.number}
            </bdi>
            <Textarea
              aria-label={m.link}
              className="max-h-36 min-h-20 font-mono text-sm"
              dir="ltr"
              readOnly
              value={result.link}
              spellCheck={false}
            />
            <div className="flex flex-wrap gap-2">
              <ToolCopyButton
                key={result.link}
                value={result.link}
                variant="default"
                className={action}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button
                variant="outline"
                className={action}
                onClick={() =>
                  window.open(result.link, "_blank", "noopener,noreferrer")
                }
              >
                {m.open}
              </Button>
            </div>
            {/* The percent-encoded URL is ASCII. Version 40 at level M fits 2,331 bytes. */}
            {result.link.length > 2331 ? (
              <p className="text-sm text-muted-foreground">{m.tooLong}</p>
            ) : (
              <Code key={result.link} link={result.link} messages={m} />
            )}
          </>
        ) : (
          <div className="grid min-h-44 place-content-center justify-items-center gap-3 rounded-lg border border-dashed bg-muted/30 p-5 text-center text-sm text-muted-foreground">
            <MessagesSquare className="size-9" />
            {m.empty}
          </div>
        )}
      </section>
    </div>
  )
}

const pixelsPerModule = 8

function Code({ link, messages: m }: { link: string; messages: Messages }) {
  const [png, setPng] = useState<string | null>()
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const { default: QRCode } = await import("qrcode")
        setPng(
          await QRCode.toDataURL(
            [{ mode: "byte", data: new TextEncoder().encode(link) }],
            { scale: pixelsPerModule, margin: 4, errorCorrectionLevel: "M" }
          )
        )
      } catch {
        setPng(null)
      }
    }, 150)
    return () => clearTimeout(timer)
  }, [link])
  if (png === null)
    return (
      <p role="alert" className="text-sm text-destructive">
        {m.qrError}
      </p>
    )
  return (
    <div className="grid justify-items-center gap-3 border-t pt-4">
      {png ? (
        <>
          <img
            className="h-auto max-w-full rounded-md ring-1 ring-border [image-rendering:pixelated]"
            onLoad={({ currentTarget: image }) => {
              // Keep each module a whole number of CSS pixels in the preview.
              const modules = image.naturalWidth / pixelsPerModule
              image.width = modules * Math.floor(208 / modules)
            }}
            src={png}
            width={208}
            height={208}
            alt={m.qr}
          />
          <Button asChild variant="outline" className={action}>
            <a href={png} download="whatsapp-qr.png">
              <Download />
              {m.download}
            </a>
          </Button>
        </>
      ) : (
        <div className="aspect-square w-full max-w-52 rounded-md bg-muted" />
      )}
    </div>
  )
}
