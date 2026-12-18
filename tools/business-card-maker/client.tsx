import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./card.css"

export type Messages = typeof english
const fields = ["name", "role", "company", "phone", "email", "web"] as const
type Field = (typeof fields)[number]
const empty = { name: "", role: "", company: "", phone: "", email: "", web: "" }
const visible = /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u
const colors = {
  blue: "#183f70",
  green: "#08675e",
  red: "#882343",
  black: "#171717",
}
const sizes = {
  a4: { width: 85, height: 55 },
  letter: { width: 88.9, height: 50.8 },
}
type Paper = keyof typeof sizes

export default function BusinessCardMaker({
  messages: m,
}: {
  messages: Messages
}) {
  const [details, setDetails] = useState(empty)
  const [layout, setLayout] = useState("classic")
  const [accent, setAccent] = useState(colors.blue)
  const [paper, setPaper] = useState<Paper>("a4")
  const [ready, setReady] = useState(false)
  const [overflow, setOverflow] = useState<string[]>([])
  const firstCard = useRef<HTMLDivElement>(null)
  const id = useId()
  const { width, height } = sizes[paper]
  const example = !fields.some((field) => visible.test(details[field]))
  const hasName = visible.test(details.name)
  // Keep large pastes editable without laying them out in every print copy.
  const oversized = fields.filter((field) => details[field].length > 512)
  const errors = [...oversized, ...overflow]
  const values = example
    ? {
        name: m.sampleName,
        role: m.sampleRole,
        company: m.sampleCompany,
        phone: "+1 202 555 0142",
        email: "sam@example.com",
        web: "example.com",
      }
    : details
  useEffect(() => setReady(true), [])
  // Measure at print size, independent of the responsive preview.
  useLayoutEffect(() => {
    if (!firstCard.current) return
    const lines = firstCard.current.querySelectorAll<HTMLElement>("[data-line]")
    setOverflow(
      Array.from(lines)
        .filter(
          (line) =>
            line.firstElementChild!.getBoundingClientRect().width >
            line.getBoundingClientRect().width
        )
        .map((line) => line.dataset.line!)
    )
  }, [ready, details, paper, layout])
  const valid = ready && hasName && !errors.length

  function line(field: Field) {
    if (oversized.includes(field)) return null
    const text = values[field].trim()
    return (
      visible.test(text) && (
        <div key={field} data-line={field}>
          <bdi dir={field === "phone" ? "ltr" : "auto"}>{text}</bdi>
        </div>
      )
    )
  }
  const card = (
    <div
      className="biz-card"
      style={{ aspectRatio: width + "/" + height, color: accent }}
      data-layout={layout}
    >
      <div>
        {line("name")}
        {line("role")}
        {line("company")}
      </div>
      <div>
        {line("phone")}
        {line("email")}
        {line("web")}
      </div>
    </div>
  )
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-6 [overflow-wrap:anywhere] md:grid-cols-2"
    >
      <div className="grid min-w-0 gap-3 [&_label]:grid [&_label]:min-w-0 [&_label]:content-end [&_label]:gap-1.5 [&_label]:text-sm [&_label]:font-medium [&_select]:h-11 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-2 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark">
        {fields.map((field) => {
          const error = errors.includes(field)
          return (
            <div key={field}>
              <label>
                {m[field]}
                <Input
                  className="h-11 w-full text-base font-normal md:text-base"
                  dir={field === "phone" ? "ltr" : "auto"}
                  inputMode={
                    field === "phone"
                      ? "tel"
                      : field === "email"
                        ? "email"
                        : undefined
                  }
                  autoComplete="off"
                  value={details[field]}
                  onChange={(e) =>
                    setDetails({ ...details, [field]: e.target.value })
                  }
                  aria-invalid={error}
                  aria-describedby={error ? id + field : undefined}
                />
              </label>
              {error && (
                <p
                  role="alert"
                  id={id + field}
                  className="mt-1 text-sm text-destructive"
                >
                  {m.long}
                </p>
              )}
            </div>
          )
        })}
        <div className="grid gap-3 sm:grid-cols-2">
          <label>
            {m.layout}
            <select value={layout} onChange={(e) => setLayout(e.target.value)}>
              <option value="classic">{m.classic}</option>
              <option value="center">{m.center}</option>
            </select>
          </label>
          <label>
            {m.accent}
            <select value={accent} onChange={(e) => setAccent(e.target.value)}>
              {Object.entries(colors).map(([key, value]) => (
                <option key={key} value={value}>
                  {m[key as keyof typeof colors]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          {m.paper}
          <select
            value={paper}
            onChange={(e) => setPaper(e.target.value as Paper)}
          >
            <option value="a4">{m.a4}</option>
            <option value="letter">{m.letter}</option>
          </select>
        </label>
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 md:sticky md:top-20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-semibold">{m.preview}</h2>
          {example && (
            <span className="text-sm text-muted-foreground">{m.sample}</span>
          )}
        </div>
        <div className="overflow-hidden rounded-sm shadow-sm">{card}</div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="h-auto min-h-11 whitespace-normal"
            disabled={!valid}
            onClick={() => window.print()}
          >
            <Printer data-icon="inline-start" />
            {m.print}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11"
            disabled={!fields.some((field) => details[field])}
            onClick={() => setDetails(empty)}
          >
            {m.clear}
          </Button>
        </div>
        {!hasName && (
          <p className="text-sm text-muted-foreground">{m.missing}</p>
        )}
      </section>
      {ready &&
        createPortal(
          <div
            className="biz-print"
            data-paper={paper}
            data-valid={valid}
            aria-hidden="true"
          >
            <div
              className="biz-grid"
              style={{ width: 2 * width + "mm", height: 5 * height + "mm" }}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} ref={i === 0 ? firstCard : undefined}>
                  {card}
                </div>
              ))}
              <svg
                className="biz-marks"
                stroke="#333"
                strokeWidth=".15"
                viewBox={`0 0 ${2 * width} ${5 * height}`}
              >
                {[0, 1, 2].map((i) => (
                  <path
                    key={i}
                    d={`M${width * i} -4v3 M${width * i} ${height * 5 + 1}v3`}
                  />
                ))}
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <path
                    key={i}
                    d={`M-4 ${height * i}h3 M${width * 2 + 1} ${height * i}h3`}
                  />
                ))}
              </svg>
            </div>
          </div>,
          document.body
        )}
    </fieldset>
  )
}
