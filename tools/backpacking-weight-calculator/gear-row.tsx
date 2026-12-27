import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Trash2 } from "@workspace/ui/icons"
import { categories, units, type Item, type Messages } from "./gear"
const control = "h-11 min-w-0 font-normal md:text-base"
const select =
  control +
  " rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 dark:scheme-dark"
export const grid =
  "grid min-w-0 gap-2 lg:grid-cols-[1.5fr_0.7fr_1.4fr_1.4fr_0.85fr_2.75rem]"

export function GearRow({
  row,
  prefix,
  index,
  messages: m,
  total,
  error,
  edit,
  remove,
}: {
  row: Item
  prefix: string
  index: string
  messages: Messages
  total: string
  error: "weightError" | "quantityError" | undefined
  edit: (patch: Partial<Item>) => void
  remove: (() => void) | undefined
}) {
  const label = m.item + " " + index
  const missing =
    error === "weightError"
      ? !row.weight.trim()
      : error === "quantityError" && !row.quantity.trim()
  function amount(k: "quantity" | "weight") {
    const problem = error === k + "Error"
    return (
      <Input
        className={
          problem && missing
            ? control + " border-dashed border-foreground/50 bg-muted/50"
            : control
        }
        dir="ltr"
        inputMode={k === "quantity" ? "numeric" : "decimal"}
        aria-label={k === "quantity" ? m.quantity : m.each}
        aria-required={problem && missing}
        aria-invalid={problem && !missing}
        aria-describedby={problem && !missing ? prefix + "error" : undefined}
        value={row[k]}
        onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => edit({ [k]: e.target.value })}
      />
    )
  }
  return (
    <fieldset
      className={
        grid +
        " grid-cols-[1fr_1.25fr_1fr] items-end border-t py-3 lg:items-center lg:py-2"
      }
    >
      <legend className="sr-only">{label}</legend>
      <div className="col-span-full row-start-1 min-w-0 pe-[3.25rem] lg:col-span-1 lg:pe-0">
        <Input
          id={prefix}
          aria-label={m.item}
          dir="auto"
          value={row.name}
          placeholder={label}
          className={control}
          onChange={(e) => edit({ name: e.target.value })}
        />
      </div>
      <div className="row-span-2 grid min-w-0 grid-rows-subgrid gap-1 lg:row-span-1">
        <span aria-hidden="true" className="self-end lg:hidden">
          {m.quantity}
        </span>
        {amount("quantity")}
      </div>
      <div className="col-span-2 row-span-2 grid min-w-0 grid-rows-subgrid gap-1 lg:col-span-1 lg:row-span-1">
        <span aria-hidden="true" className="self-end lg:hidden">
          {m.each}
        </span>
        <div className="flex min-w-0 gap-1">
          {amount("weight")}
          <select
            dir="ltr"
            className={select + " w-16 shrink-0"}
            aria-label={m.unit}
            value={row.unit}
            onChange={(e) => edit({ unit: e.target.value as Item["unit"] })}
          >
            {units.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>
      <select
        aria-label={m.type}
        className={select + " col-span-2 lg:col-span-1"}
        value={row.type}
        onChange={(e) => edit({ type: e.target.value as Item["type"] })}
      >
        {categories.map((k) => (
          <option key={k} value={k}>
            {m[k]}
          </option>
        ))}
      </select>
      <bdi dir="ltr" className="self-center text-end font-medium tabular-nums">
        {total ? total + " " + row.unit : "—"}
      </bdi>
      <Button
        variant="ghost"
        size="icon"
        className="col-start-3 row-start-1 w-11 justify-self-end lg:col-start-6"
        aria-label={m.remove + " " + index}
        disabled={!remove}
        onClick={remove}
      >
        <Trash2 />
      </Button>
      {error && !missing && (
        <p
          role="alert"
          id={prefix + "error"}
          className="col-span-full text-destructive"
        >
          {m[error]}
        </p>
      )}
    </fieldset>
  )
}
