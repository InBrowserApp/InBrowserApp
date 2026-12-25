import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { estimate, type Plan, type Room } from "./estimate"
import type english from "./messages/en.json"
export type Messages = typeof english

function example(lang: string, metric: boolean): Plan {
  return {
    rooms: [{ id: 0, length: metric ? "5" : "15", width: metric ? "4" : "12" }],
    net: metric ? "20" : "180",
    coverage: metric ? (2.4).toLocaleString(lang) : "20",
    waste: "10",
    price: "35",
  }
}
const pair =
  "grid grid-cols-2 gap-x-3 gap-y-2 [&>div]:row-span-3 [&>div]:grid-rows-subgrid"
const action = "h-auto min-h-10 whitespace-normal"

export default function FlooringCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [unit, setUnit] = useState<"m" | "ft">("m")
  const [mode, setMode] = useState<"dimensions" | "area">("dimensions")
  const [plans, setPlans] = useState(() => ({
    m: example(lang, true),
    ft: example(lang, false),
  }))
  const plan = plans[unit]
  const { rooms } = plan
  const area = unit + "²"
  const { result, errors } = estimate(plan, mode === "dimensions", lang)
  function update(change: Partial<Plan>) {
    setPlans({ ...plans, [unit]: { ...plan, ...change } })
  }
  function focusLength(room: Room) {
    requestAnimationFrame(() =>
      document.getElementById(id + "length" + room.id)?.focus()
    )
  }
  function addRoom() {
    const room = { id: rooms[rooms.length - 1]!.id + 1, length: "", width: "" }
    update({ rooms: [...rooms, room] })
    focusLength(room)
  }
  function removeRoom(index: number) {
    const remaining = rooms.filter((_, i) => i !== index)
    update({ rooms: remaining })
    focusLength(remaining[index] ?? remaining[index - 1]!)
  }
  function field(
    key: "length" | "width" | "net" | "coverage" | "waste" | "price",
    suffix?: string,
    room?: Room
  ) {
    const name = key + (room?.id ?? "")
    const inputId = id + name
    const error = errors[name]
    const dimension = key === "length" || key === "width"
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={inputId} className="block leading-snug">
          {m[key]} {suffix && <bdi dir="ltr">({suffix})</bdi>}
        </Label>
        <Input
          id={inputId}
          className="h-11 md:text-base"
          inputMode="decimal"
          dir="ltr"
          autoComplete="off"
          value={dimension ? room?.[key] : plan[key]}
          placeholder={key === "waste" ? "0" : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? inputId + "-error" : undefined}
          onChange={(event) => {
            const value = event.target.value.replace(/\p{Bidi_Control}/gu, "")
            if (room)
              update({
                rooms: rooms.map((r) =>
                  r === room ? { ...r, [key]: value } : r
                ),
              })
            else update({ [key]: value })
          }}
        />
        {error && (
          <p
            role="alert"
            id={inputId + "-error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const rows = result
    ? (
        ["boxes", "cost", "net", "target", "purchased", "surplus"] as const
      ).flatMap((key) => {
        const value = result[key]
        if (!value) return []
        const suffix = key === "boxes" || key === "cost" ? "" : " " + area
        return [{ key, value: value + suffix }]
      })
    : []
  const copy = rows.map(({ key, value }) => m[key] + ": " + value).join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">{m.unit}</span>
          <div
            role="group"
            aria-label={m.unit}
            className="flex gap-1 rounded-lg bg-muted p-1"
            dir="ltr"
          >
            {(["m", "ft"] as const).map((u) => (
              <Button
                key={u}
                className={action}
                variant={unit === u ? "default" : "ghost"}
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
              >
                {u} / {u}²
              </Button>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{m.separate}</p>
        <div className="grid grid-cols-2 gap-2">
          {(["dimensions", "area"] as const).map((key) => {
            const active = mode === key
            return (
              <Button
                key={key}
                variant={active ? "default" : "outline"}
                className={action + " min-w-0"}
                aria-pressed={active}
                onClick={() => setMode(key)}
              >
                {m[key]}
              </Button>
            )
          })}
        </div>
        {mode === "dimensions" ? (
          <>
            {rooms.map((room, i) => (
              <fieldset
                className="grid min-w-0 gap-2"
                key={room.id}
                aria-label={m.room + " " + (i + 1)}
              >
                {rooms.length > 1 && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {m.room} {i + 1}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={m.remove + " " + (i + 1)}
                      onClick={() => removeRoom(i)}
                    >
                      <Trash2 aria-hidden />
                    </Button>
                  </div>
                )}
                <div className={pair}>
                  {field("length", unit, room)}
                  {field("width", unit, room)}
                </div>
              </fieldset>
            ))}
            <Button variant="outline" className={action} onClick={addRoom}>
              <Plus aria-hidden />
              {m.add}
            </Button>
          </>
        ) : (
          field("net", area)
        )}
        <div className={pair + " border-t pt-4"}>
          {field("coverage", area)}
          {field("waste")}
        </div>
        {field("price")}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => update(example(lang, unit === "m"))}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() =>
              update({
                rooms: [{ id: 0, length: "", width: "" }],
                net: "",
                coverage: "",
                waste: "",
                price: "",
              })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-muted/30 p-4 sm:p-5 md:sticky md:top-20">
        <div aria-live="polite">
          {result ? (
            <dl className="grid gap-4 tabular-nums">
              {rows.map(({ key, value }) => (
                <div
                  key={key}
                  className={
                    key === "boxes"
                      ? "grid gap-2"
                      : "flex flex-wrap items-center justify-between gap-2 border-t pt-4"
                  }
                >
                  <dt className="font-medium">{m[key]}</dt>
                  <dd
                    dir="ltr"
                    className={
                      key === "boxes"
                        ? "text-4xl font-semibold"
                        : "text-xl font-semibold"
                    }
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            className={action + " max-w-full justify-self-start"}
            variant="default"
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </div>
    </div>
  )
}
