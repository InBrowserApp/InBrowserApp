import { useState, useId, useEffect } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser, Plus, Trash2 } from "@workspace/ui/icons"
import { splitRent, type Room } from "./core/split"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank: Room = { name: "", area: "", people: 1 }
const start = [blank, blank]
const label = "grid min-w-0 content-start gap-1.5 text-sm font-medium"
const paired = label + " row-span-2 grid-rows-subgrid"
const field = "h-11 font-normal tabular-nums md:text-base"
const action = "h-auto min-h-11 whitespace-normal max-w-full"
const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"

function roomCell(title: string) {
  const cell = title.replace(/\t/g, " ")
  if (cell.startsWith('"')) return `"${cell.replaceAll('"', '""')}"`
  return cell.replace(
    /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u,
    "'$&"
  )
}

export default function RentSplitCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [rent, setRent] = useState("")
  const [common, setCommon] = useState("")
  const [rooms, setRooms] = useState(start)
  const { errors, shares, cents, rounded } = splitRent(
    rent,
    common,
    rooms,
    lang
  )
  const empty =
    !rent &&
    !common &&
    rooms.length === 2 &&
    rooms.every(({ name, area, people }) => !name && !area && people === 1)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: bigint) => money.format(Number(n) / 100)
  const rentTotal = cents === undefined ? "" : format(cents)
  const number = new Intl.NumberFormat(lang).format
  const occupancyOptions = Array.from({ length: 10 }, (_, i) => (
    <option key={i} value={i + 1}>
      {number(i + 1)}
    </option>
  ))
  const name = (i: number) => m.room.replace("{number}", number(i + 1))
  function perPerson(parts: bigint[]) {
    const groups = new Map<bigint, number>()
    for (const part of parts) groups.set(part, (groups.get(part) ?? 0) + 1)
    return [...groups]
      .map(([amount, count]) =>
        count === 1 ? format(amount) : format(amount) + " × " + number(count)
      )
      .join(" + ")
  }
  function isolate(s: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + s + "\u2069" : s
  }
  const results = shares?.map(({ residents, total }, i) => ({
    title: rooms[i]!.name.trim() || name(i),
    showPerPerson: residents.length > 1,
    total: format(total),
    people: perPerson(residents),
  }))
  const copy = results
    ? [
        [m.rent, isolate(rentTotal)],
        [m.name, m.total, m.each],
        ...results.map((row) => [
          roomCell(row.title),
          isolate(row.total),
          isolate(row.people),
        ]),
      ]
        .map((row) => row.join("\t"))
        .join("\n")
    : ""
  function update(i: number, patch: Partial<Room>) {
    setRooms(rooms.map((room, j) => (i === j ? { ...room, ...patch } : room)))
  }
  function focusInput(key: string) {
    requestAnimationFrame(() =>
      document.getElementById(id + "input" + key)?.focus()
    )
  }
  function amount(
    title: string,
    value: string,
    change: (value: string) => void,
    error: string | false,
    key: string
  ) {
    return (
      <div className={paired}>
        <label htmlFor={id + "input" + key}>{title}</label>
        <div className="grid gap-1.5">
          <Input
            id={id + "input" + key}
            className={field}
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            required
            value={value}
            onChange={(e) =>
              change(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
            }
            aria-invalid={!!error}
            aria-describedby={error ? id + key : undefined}
          />
          {error && (
            <span role="alert" className="text-destructive" id={id + key}>
              {error}
            </span>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[6fr_5fr]">
      <fieldset className={panel} disabled={!ready}>
        <div className="flex flex-wrap justify-between gap-2">
          <Button
            variant="ghost"
            className={action}
            disabled={!empty}
            onClick={() => {
              focusInput("rent")
              setRent("1800")
              setCommon("30")
              setRooms([
                { ...blank, area: "12" },
                { ...blank, area: "18", people: 2 },
              ])
            }}
          >
            <BookOpen />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={empty}
            onClick={() => {
              focusInput("rent")
              setRent("")
              setCommon("")
              setRooms(start)
            }}
          >
            <Eraser />
            {m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          {amount(m.rent, rent, setRent, errors.rent && m.moneyError, "rent")}
          {amount(
            m.common,
            common,
            setCommon,
            errors.common && m.commonError,
            "common"
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {rooms.map((room, i) => (
          <fieldset
            key={i}
            aria-label={name(i)}
            className="grid min-w-0 grid-cols-2 gap-3 border-t pt-4"
          >
            <div className="col-span-2 flex min-w-0 items-end gap-2">
              <label className={label + " flex-1"}>
                {m.name}
                <Input
                  className={field}
                  dir="auto"
                  maxLength={60}
                  autoComplete="off"
                  value={room.name}
                  placeholder={name(i)}
                  onChange={(e) =>
                    update(i, {
                      name: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    })
                  }
                />
              </label>
              {rooms.length > 2 && (
                <Button
                  variant="ghost"
                  className="size-11"
                  aria-label={m.remove.replace("{room}", name(i))}
                  onClick={() => {
                    setRooms(rooms.filter((_, j) => i !== j))
                    focusInput(String(Math.min(i, rooms.length - 2)))
                  }}
                >
                  <Trash2 />
                </Button>
              )}
            </div>
            {amount(
              m.area,
              room.area,
              (area) => update(i, { area }),
              !!errors.areas[i] && m.areaError,
              String(i)
            )}
            <label className={paired}>
              <span>{m.people}</span>
              <select
                className="h-11 w-full rounded-md border border-input bg-background px-3 text-base font-normal"
                value={room.people}
                onChange={(e) => update(i, { people: Number(e.target.value) })}
              >
                {occupancyOptions}
              </select>
            </label>
          </fieldset>
        ))}
        <Button
          className={action}
          variant="outline"
          disabled={rooms.length >= 20}
          onClick={() => {
            setRooms([...rooms, blank])
            focusInput(String(rooms.length))
          }}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <section className={panel + " bg-muted/30 tabular-nums"}>
        <h2 className="font-semibold">{m.breakdown}</h2>
        <div role="status" className="grid min-w-0 gap-3">
          {results ? (
            results.map((row, i) => (
              <div key={i} className="grid gap-1 border-t pt-3">
                <h3 className="font-medium">
                  <bdi>{row.title}</bdi>
                </h3>
                <div className="flex flex-wrap justify-between gap-2">
                  {m.total}
                  <bdi dir="ltr">{row.total}</bdi>
                </div>
                {row.showPerPerson && (
                  <div className="flex flex-wrap justify-between gap-2 text-sm text-muted-foreground">
                    {m.each}
                    <bdi dir="ltr">{row.people}</bdi>
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
          {results && (
            <div className="flex flex-wrap justify-between gap-2 border-t pt-3 font-semibold">
              {m.rent}
              <bdi dir="ltr">{rentTotal}</bdi>
            </div>
          )}
        </div>
        {rounded && (
          <p className="text-sm text-muted-foreground">{m.rounding}</p>
        )}
        <ToolCopyButton
          className={action + " justify-self-start"}
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      </section>
    </div>
  )
}
