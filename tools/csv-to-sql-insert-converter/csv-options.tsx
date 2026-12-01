import { useId } from "react"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type { Delimiter, Dialect, Options } from "./core/convert"
import type Messages from "./messages/en.json"

const selectClass =
  "h-8 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm"

export function CsvOptions({
  options,
  change,
  messages: m,
}: {
  options: Options
  change: (patch: Partial<Options>) => void
  messages: typeof Messages
}) {
  const id = useId()
  return (
    <>
      <div className="grid min-w-0 grid-cols-2 gap-3">
        <div className="grid content-start gap-2">
          <Label htmlFor={`${id}-table`}>{m.table}</Label>
          <Input
            id={`${id}-table`}
            value={options.table}
            onChange={(event) => change({ table: event.currentTarget.value })}
            dir="ltr"
            className="font-mono"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
          />
        </div>
        <div className="grid min-w-0 content-start gap-2">
          <Label htmlFor={`${id}-dialect`}>{m.dialect}</Label>
          <select
            id={`${id}-dialect`}
            className={selectClass}
            value={options.dialect}
            onChange={(event) =>
              change({ dialect: event.currentTarget.value as Dialect })
            }
          >
            <option value="sqlite">SQLite</option>
            <option value="postgresql">PostgreSQL</option>
          </select>
        </div>
      </div>
      <details className="min-w-0 rounded-lg border border-input text-sm">
        <summary className="cursor-pointer rounded-lg px-3 py-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          {m.options}
        </summary>
        <div className="grid gap-3 px-3 pt-1 pb-3">
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            <div className="grid content-start gap-2">
              <Label htmlFor={`${id}-schema`}>{m.schema}</Label>
              <Input
                id={`${id}-schema`}
                dir="ltr"
                className="font-mono"
                value={options.schema}
                onChange={(event) =>
                  change({ schema: event.currentTarget.value })
                }
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
              />
            </div>
            <div className="grid min-w-0 content-start gap-2">
              <Label htmlFor={`${id}-delimiter`}>{m.delimiter}</Label>
              <select
                id={`${id}-delimiter`}
                className={selectClass}
                value={options.delimiter}
                onChange={(event) =>
                  change({ delimiter: event.currentTarget.value as Delimiter })
                }
              >
                <option value="auto">{m.auto}</option>
                <option value=",">{m.comma}</option>
                <option value=";">{m.semicolon}</option>
                <option value={"\t"}>{m.tab}</option>
              </select>
            </div>
          </div>
          <Label htmlFor={`${id}-header`} className="items-start leading-snug">
            <Checkbox
              id={`${id}-header`}
              checked={options.header}
              onCheckedChange={(checked) => change({ header: !!checked })}
              className="mt-0.5 shrink-0"
            />
            {m.header}
          </Label>
          <Label htmlFor={`${id}-null`} className="items-start leading-snug">
            <Checkbox
              id={`${id}-null`}
              checked={options.emptyAsNull}
              onCheckedChange={(checked) => change({ emptyAsNull: !!checked })}
              className="mt-0.5 shrink-0"
            />
            {m.emptyAsNull}
          </Label>
        </div>
      </details>
    </>
  )
}
