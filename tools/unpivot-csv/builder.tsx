import { useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { unpivot } from "./core/unpivot"
import type { Messages } from "./client"
import { panel } from "./style"
import { Results } from "./results"

export function Builder({
  m,
  lang,
  names,
  records,
  paused,
}: {
  m: Messages
  lang: string
  names: string[]
  records: string[][]
  paused: boolean
}) {
  const [keep, setKeep] = useState<number[]>([0])
  const [attribute, setAttribute] = useState(m.attribute)
  const [value, setValue] = useState(m.value)
  const [skip, setSkip] = useState(false)
  const { table, error } = unpivot(records, keep, attribute, value, skip)
  return (
    <>
      <section className={panel}>
        <fieldset className="grid min-w-0 gap-2">
          <legend className="mb-1 font-medium">{m.keep}</legend>
          <p className="text-sm text-muted-foreground">{m.hint}</p>
          <div className="flex max-h-44 min-w-0 flex-wrap gap-2 overflow-auto p-1">
            {names.map((name, i) => (
              <label
                key={i}
                className="flex min-h-10 min-w-0 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1 text-sm has-checked:border-primary has-checked:bg-muted"
              >
                <input
                  type="checkbox"
                  checked={keep.includes(i)}
                  onChange={(e) =>
                    setKeep(
                      e.target.checked
                        ? [...keep, i]
                        : keep.filter((k) => k !== i)
                    )
                  }
                  className="size-4 shrink-0 accent-primary"
                />
                <bdi className="whitespace-pre-wrap">{name}</bdi>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
            {m.attributeName}
            <Input
              dir="auto"
              className="h-11 md:text-base"
              value={attribute}
              onChange={(e) => setAttribute(e.target.value)}
            />
          </label>
          <label className="grid min-w-0 content-end gap-2 text-sm font-medium">
            {m.valueName}
            <Input
              dir="auto"
              className="h-11 md:text-base"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </label>
        </div>
        <label className="flex min-h-10 cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={skip}
            onChange={(e) => setSkip(e.target.checked)}
          />
          {m.skip}
        </label>
        {!paused && error && (
          <p role="alert" className="text-sm text-destructive">
            {m[error]}
          </p>
        )}
      </section>
      {table && !paused && (
        <Results
          m={m}
          table={table}
          summary={m.rows + " · " + (table.length - 1).toLocaleString(lang)}
        />
      )}
    </>
  )
}
