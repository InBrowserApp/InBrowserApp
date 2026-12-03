import { useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent, CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ArrowLeftRight, MapPin } from "@workspace/ui/icons"
import { decimal, transformCoordinates } from "./coordinates"
import type { System } from "./coordinates"
import type { Messages } from "./messages"

const beijing = { latitude: "39.909230", longitude: "116.397428" }
const axes = [
  { key: "latitude", limit: 90 },
  { key: "longitude", limit: 180 },
] as const
const format = (value: number) => value.toFixed(7)

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [from, setFrom] = useState<System>("WGS84")
  const [input, setInput] = useState({ latitude: "", longitude: "" })
  const to = from === "WGS84" ? "GCJ-02" : "WGS84"
  const [latitude, longitude] = axes.map(({ key, limit }) =>
    decimal(input[key], lang, limit)
  )
  const valid = latitude !== undefined && longitude !== undefined
  const output = valid
    ? transformCoordinates([latitude, longitude], from)
    : undefined
  const hasInput = Boolean(input.latitude.trim() && input.longitude.trim())
  const error = hasInput
    ? !valid
      ? m.invalid
      : !output
        ? m.outside
        : undefined
    : undefined
  const result = output?.map(format)

  function swap() {
    setFrom(to)
    if (result) setInput({ latitude: result[0]!, longitude: result[1]! })
  }

  function loadExample() {
    if (from === "WGS84") {
      setInput(beijing)
    } else {
      const [latitude, longitude] = transformCoordinates(
        [Number(beijing.latitude), Number(beijing.longitude)],
        "WGS84"
      )!
      setInput({ latitude: format(latitude), longitude: format(longitude) })
    }
  }

  return (
    <div data-tool="wgs84-gcj02-converter" className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={swap}>
          <ArrowLeftRight aria-hidden="true" />
          {m.swap}
        </Button>
        <Button variant="ghost" onClick={loadExample}>
          <MapPin aria-hidden="true" />
          {m.example}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="gap-4">
          <CardHeader>
            <p className="text-xs text-muted-foreground">{m.from}</p>
            <h2 dir="ltr" className="text-lg font-semibold rtl:text-right">
              {from}
            </h2>
          </CardHeader>
          <CardContent className="space-y-3">
            {axes.map(({ key }, index) => (
              <label className="block space-y-1 text-sm font-medium" key={key}>
                <span>{m[key]}</span>
                <Input
                  dir="ltr"
                  spellCheck={false}
                  autoComplete="off"
                  inputMode="decimal"
                  placeholder={beijing[key]}
                  value={input[key]}
                  aria-invalid={
                    Boolean(input[key].trim()) &&
                    [latitude, longitude][index] === undefined
                  }
                  onChange={(event) =>
                    setInput({ ...input, [key]: event.target.value })
                  }
                  onPaste={(event) => {
                    const pair =
                      /^\s*([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)\s*$/.exec(
                        event.clipboardData.getData("text")
                      )
                    if (!pair) return
                    event.preventDefault()
                    setInput({ latitude: pair[1]!, longitude: pair[2]! })
                  }}
                />
              </label>
            ))}
            <p className="text-sm text-muted-foreground">{m.inputHelp}</p>
            {error && (
              <p className="text-sm text-destructive" role="status">
                {error}
              </p>
            )}
          </CardContent>
        </Card>
        <Card className="gap-4">
          <CardHeader>
            <p className="text-xs text-muted-foreground">{m.to}</p>
            <h2 dir="ltr" className="text-lg font-semibold rtl:text-right">
              {to}
            </h2>
          </CardHeader>
          <CardContent className="space-y-3">
            <dl className="space-y-3 tabular-nums" aria-live="polite">
              {axes.map(({ key }, index) => (
                <div className="space-y-1" key={key}>
                  <dt className="text-sm font-medium">{m[key]}</dt>
                  <dd
                    className="flex h-8 items-center rounded-lg border bg-muted/35 px-2.5 font-mono text-sm"
                    dir="ltr"
                  >
                    {result?.[index] ?? "—"}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-2">
              <ToolCopyButton
                value={result?.join(", ") ?? ""}
                copyLabel={m.copy}
                copiedLabel={m.copied}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
