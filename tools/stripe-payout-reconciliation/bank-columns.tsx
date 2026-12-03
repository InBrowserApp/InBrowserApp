import type { DateOrder } from "./amount-date"
import type { BankMapping } from "./inputs"
import type { Messages } from "./messages"

const selectStyle =
  "h-9 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring md:text-sm"
const fields = [
  ["date", "date"],
  ["amount", "amount"],
  ["currency", "currency"],
  ["reference", "reference"],
] as const

export function BankColumns({
  columns,
  mapping,
  onChange,
  messages,
}: {
  columns: string[]
  mapping: BankMapping
  onChange: (mapping: BankMapping) => void
  messages: Messages
}) {
  return (
    <fieldset className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-3">
      <legend className="mb-2 text-sm font-semibold">
        {messages.bankMapping}
      </legend>
      {fields.map(([key, label]) => (
        <label
          key={key}
          className="grid min-w-0 content-end gap-1.5 text-sm font-medium"
        >
          {messages[label]}
          <select
            className={selectStyle}
            value={mapping[key]}
            onChange={(event) =>
              onChange({ ...mapping, [key]: Number(event.currentTarget.value) })
            }
          >
            <option value={-1}>
              {key === "date" || key === "amount"
                ? messages.noColumn
                : messages.unused}
            </option>
            {columns.map((column, index) => (
              <option key={index} value={index}>
                {column || index + 1}
              </option>
            ))}
          </select>
        </label>
      ))}
      <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
        {messages.dateFormat}
        <select
          dir="ltr"
          className={selectStyle}
          value={mapping.dateFormat}
          onChange={(event) =>
            onChange({
              ...mapping,
              dateFormat: event.currentTarget.value as DateOrder,
            })
          }
        >
          <option value="iso">YYYY-MM-DD</option>
          <option value="mdy">MM/DD/YYYY</option>
          <option value="dmy">DD/MM/YYYY</option>
        </select>
      </label>
      {mapping.currency < 0 && (
        <label className="grid min-w-0 content-end gap-1.5 text-sm font-medium">
          {messages.statementCurrency}
          <input
            dir="ltr"
            maxLength={3}
            className={selectStyle}
            placeholder="USD"
            value={mapping.statementCurrency}
            onChange={(event) =>
              onChange({
                ...mapping,
                statementCurrency: event.currentTarget.value.toUpperCase(),
              })
            }
          />
        </label>
      )}
    </fieldset>
  )
}
