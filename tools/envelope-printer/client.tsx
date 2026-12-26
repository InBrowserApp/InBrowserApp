import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { BookOpen, Eraser, Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const sizes = {
  DL: [220, 110],
  C5: [229, 162],
  C6: [162, 114],
  "US #10": [241.3, 104.775],
} as const
type Size = keyof typeof sizes
const fields = ["to", "from"] as const
const blank = { to: "", from: "" }
const example = {
  to: "Jamie Example\n42 Sample Street\nSpringfield, IL 62701",
  from: "Alex Example\n12 Demo Lane\nMadison, WI 53703",
}
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-11 max-w-full whitespace-normal"

function overflows(node: HTMLElement) {
  return (
    node.scrollWidth > node.clientWidth || node.scrollHeight > node.clientHeight
  )
}

export default function EnvelopePrinter({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [addresses, setAddresses] = useState(blank)
  const [size, setSize] = useState<Size>("DL")
  const [font, setFont] = useState(12)
  const [width, height] = sizes[size]
  const first = useRef<HTMLTextAreaElement>(null)
  const delivery = useRef<HTMLDivElement>(null)
  const sender = useRef<HTMLDivElement>(null)
  const [deliveryOverflow, setDeliveryOverflow] = useState(false)
  const [senderOverflow, setSenderOverflow] = useState(false)
  const overflow = { to: deliveryOverflow, from: senderOverflow }
  const empty = !addresses.to && !addresses.from
  const valid = ready && !!addresses.to.trim() && !overflow.to && !overflow.from
  // Measure the unscaled print layout. A narrow preview should never change what fits.
  useLayoutEffect(() => {
    const to = delivery.current
    const from = sender.current
    if (!to || !from) return
    const measure = () => {
      setDeliveryOverflow(overflows(to))
      setSenderOverflow(overflows(from))
    }
    measure()
    document.fonts?.addEventListener("loadingdone", measure)
    return () => document.fonts?.removeEventListener("loadingdone", measure)
  }, [addresses, size, font, ready])
  function sizeLabel(k: Size) {
    const dimensions =
      k === "US #10"
        ? "9½ × 4⅛ in"
        : sizes[k].map((v) => v.toLocaleString(lang)).join(" × ") + " mm"
    return `${k} · ${dimensions}`
  }
  function face(printing: boolean) {
    return (
      <div
        className="envelope-face"
        dir="ltr"
        style={{
          aspectRatio: width + "/" + height,
          width: printing ? width + "mm" : "100%",
        }}
      >
        {fields.map((k) => {
          const pt = k === "to" ? font : 10
          return (
            <div
              key={k}
              ref={printing ? (k === "to" ? delivery : sender) : undefined}
              data-field={k}
              data-overflow={overflow[k]}
              dir="auto"
              style={{
                fontSize: printing
                  ? pt + "pt"
                  : ((pt * 25.4) / 72 / width) * 100 + "cqw",
              }}
            >
              {addresses[k].trim()}
            </div>
          )
        })}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <fieldset className={panel} disabled={!ready}>
        <div className={row}>
          <h2 className="font-medium">{m.addresses}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              setAddresses(empty ? example : blank)
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        {fields.map((k) => {
          const error = overflow[k]
          return (
            <div key={k} className="grid min-w-0 gap-2">
              <Label htmlFor={id + k} className="leading-snug">
                {m[k]}
              </Label>
              <Textarea
                id={id + k}
                dir="auto"
                required={k === "to"}
                ref={k === "to" ? first : undefined}
                className="max-h-64 min-h-28 resize-y md:text-base"
                autoComplete="off"
                spellCheck={false}
                placeholder={k === "to" ? m.placeholder : undefined}
                aria-invalid={error}
                aria-describedby={error ? id + k + "-error" : undefined}
                value={addresses[k]}
                onChange={(e) =>
                  setAddresses({ ...addresses, [k]: e.target.value })
                }
              />
              {error && (
                <p
                  role="alert"
                  id={id + k + "-error"}
                  className="text-sm text-destructive"
                >
                  {m.overflow}
                </p>
              )}
            </div>
          )
        })}
        <div className="grid gap-2">
          <Label htmlFor={id + "size"}>{m.size}</Label>
          <select
            id={id + "size"}
            dir="ltr"
            className="h-11 w-full rounded-lg border border-input bg-background px-2 focus-visible:ring-2 focus-visible:ring-ring"
            value={size}
            onChange={(e) => setSize(e.target.value as Size)}
          >
            {(Object.keys(sizes) as Size[]).map((k) => (
              <option key={k} value={k}>
                {sizeLabel(k)}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2" role="group" aria-label={m.font}>
          <span className="text-sm font-medium">{m.font}</span>
          <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
            {[10, 12, 14].map((pt) => (
              <Button
                key={pt}
                variant={pt === font ? "default" : "ghost"}
                aria-pressed={pt === font}
                onClick={() => setFont(pt)}
                dir="ltr"
                className="h-10 flex-auto px-2"
              >
                {pt.toLocaleString(lang)} pt
              </Button>
            ))}
          </div>
        </div>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-medium">{m.preview}</h2>
          <Button
            className={action}
            disabled={!valid}
            onClick={() => window.print()}
          >
            <Printer />
            {m.print}
          </Button>
        </div>
        <div
          className="envelope-preview rounded-xl bg-muted p-3 sm:p-5"
          data-empty={empty}
          aria-hidden="true"
        >
          {face(false)}
        </div>
        <p
          className="justify-self-center text-sm text-muted-foreground tabular-nums"
          dir="ltr"
        >
          {sizeLabel(size)}
        </p>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
      {ready &&
        createPortal(
          <div className="envelope-print" data-valid={valid} aria-hidden="true">
            <style>
              {`@page addressed-envelope { size: ${width}mm ${height}mm; margin: 0; }`}
            </style>
            {face(true)}
          </div>,
          document.body
        )}
    </div>
  )
}
