import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { courses, elapsed, predict } from "./core/race"
import type english from "./messages/en.json"

export type Messages = typeof english
const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base focus-visible:ring-2 focus-visible:ring-ring md:text-sm dark:scheme-dark"

export default function RaceTimePredictor({
  messages: m,
}: {
  messages: Messages
}) {
  const id = useId()
  const [distance, setDistance] = useState(5)
  const [fields, setFields] = useState({
    hours: "",
    minutes: "25",
    seconds: "",
  })
  const [perMile, setPerMile] = useState(false)
  const seconds = elapsed(fields)
  const invalid =
    !seconds && Object.values(fields).some((value) => value.trim())
  const rows = seconds ? predict(seconds, distance, perMile) : []
  const unit = perMile ? m.perMi : m.perKm
  const copy = rows.length
    ? [
        [m.race, m.time, m.pace + " (" + unit + ")"],
        ...rows.map((row) => [
          m[row.race] + (row.actual ? " (" + m.actual + ")" : ""),
          row.time,
          row.paceTime,
        ]),
      ]
        .map((row) => row.join("\t"))
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[2fr_3fr]">
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid min-w-0 gap-2">
          <Label className="text-base" htmlFor={id + "race"}>
            {m.distance}
          </Label>
          <select
            id={id + "race"}
            className={selectClass}
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
          >
            {courses.map(([key, km]) => (
              <option key={key} value={km}>
                {m[key]}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="min-w-0">
          <legend className="mb-2 font-medium">{m.time}</legend>
          <div className="grid grid-cols-3 gap-2">
            {(["hours", "minutes", "seconds"] as const).map((key) => (
              <div
                key={key}
                className="grid min-w-0 grid-rows-[1fr_auto] gap-1.5"
              >
                <Label
                  className="text-sm leading-snug text-muted-foreground"
                  htmlFor={id + key}
                >
                  {m[key]}
                </Label>
                <Input
                  id={id + key}
                  dir="ltr"
                  className="h-11 tabular-nums"
                  inputMode="numeric"
                  placeholder="0"
                  value={fields[key]}
                  aria-invalid={invalid || undefined}
                  aria-describedby={invalid ? id + "error" : undefined}
                  onChange={(e) =>
                    setFields({ ...fields, [key]: e.target.value })
                  }
                />
              </div>
            ))}
          </div>
          {invalid && (
            <p
              role="alert"
              className="mt-2 text-sm text-destructive"
              id={id + "error"}
            >
              {m.invalid}
            </p>
          )}
        </fieldset>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        {rows.length ? (
          <>
            <label className="flex flex-wrap items-center gap-2 text-sm">
              {m.pace}
              <select
                className={selectClass + " max-w-fit"}
                value={perMile ? "mi" : "km"}
                onChange={(e) => setPerMile(e.target.value === "mi")}
              >
                <option value="km">{m.perKm}</option>
                <option value="mi">{m.perMi}</option>
              </select>
            </label>
            <table
              aria-label={m.results}
              className="w-full text-start text-sm tabular-nums"
            >
              <thead className="text-muted-foreground">
                <tr>
                  {[m.race, m.time, unit].map((label) => (
                    <th
                      scope="col"
                      key={label}
                      className="px-1 pb-2 text-end font-medium first:text-start"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.race}
                    className={row.actual ? "border-t bg-muted" : "border-t"}
                  >
                    <th
                      scope="row"
                      className="px-1 py-3 text-start font-medium"
                    >
                      {m[row.race]}
                      {row.actual && (
                        <span className="block text-xs text-muted-foreground">
                          {m.actual}
                        </span>
                      )}
                    </th>
                    <td className="min-w-[9ch] px-1 text-end font-medium">
                      <bdi dir="ltr">{row.time}</bdi>
                    </td>
                    <td className="min-w-[7ch] px-1 text-end">
                      <bdi dir="ltr">{row.pace}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          !invalid && <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
