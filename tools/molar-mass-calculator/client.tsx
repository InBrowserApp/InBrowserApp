import { useId, useMemo, useState } from "react"
import { parseNumber } from "@workspace/localized-number"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"

import { calculateMolarMass, convertAmount } from "./core/molar-mass"
import type { Messages } from "./types"

const example = "Ca(OH)2"
const fields = ["mass", "amount"] as const

export default function MolarMassCalculator({
  lang,
  messages,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [formula, setFormula] = useState(example)
  const [quantity, setQuantity] = useState<{
    from: (typeof fields)[number]
    raw: string
  }>({
    from: "amount",
    raw: "1",
  })
  const result = useMemo(() => calculateMolarMass(formula), [formula])
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 10 })
  const inputNumber = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 3,
  })
  const parsed = parseNumber(quantity.raw, lang)
  const converted =
    result.status === "ready" && parsed.kind === "valid"
      ? convertAmount(parsed.value, result.total, quantity.from)
      : null

  const invalidQuantity = parsed.kind !== "empty" && converted === null

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-6 lg:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-2">
            <label htmlFor={`${id}-formula`} className="text-base font-medium">
              {messages.formula}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setFormula(example)}
            >
              {messages.example}
            </Button>
          </div>
          <Input
            id={`${id}-formula`}
            dir="ltr"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder="H2O"
            value={formula}
            aria-describedby={
              result.status === "ready" ? undefined : `${id}-formula-status`
            }
            onChange={(event) => setFormula(event.target.value)}
            className="min-h-10 font-mono"
          />
        </div>

        <section
          className="grid min-w-0 content-start gap-2"
          aria-labelledby={`${id}-result`}
        >
          <h2
            id={`${id}-result`}
            className="flex min-h-9 items-center text-base font-medium"
          >
            {messages.result}
          </h2>
          <div className="flex min-h-10 flex-wrap items-center gap-2 rounded-lg border bg-muted/35 px-3 py-2 wrap-anywhere">
            {result.status === "ready" ? (
              <p className="font-mono text-lg font-medium">
                <bdi>{number.format(result.total)} g/mol</bdi>
              </p>
            ) : (
              <p
                id={`${id}-formula-status`}
                role="status"
                className="text-sm text-muted-foreground"
              >
                {messages[result.status]}
                {result.status === "unavailable" && (
                  <>
                    {" "}
                    <bdi>{result.missing.join(", ")}</bdi>
                  </>
                )}
              </p>
            )}
          </div>
        </section>

        {result.status === "ready" && (
          <>
            <section
              className="grid min-w-0 content-start gap-3"
              aria-labelledby={`${id}-convert`}
            >
              <h2 id={`${id}-convert`} className="text-base font-medium">
                {messages.conversion}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {fields.map((field) => (
                  <label
                    key={field}
                    className="grid min-w-0 gap-2 text-sm wrap-anywhere"
                  >
                    {messages[field]}
                    <Input
                      inputMode="decimal"
                      className="min-h-10 font-mono"
                      dir="ltr"
                      aria-invalid={
                        (quantity.from === field && invalidQuantity) ||
                        undefined
                      }
                      aria-describedby={
                        quantity.from === field && invalidQuantity
                          ? `${id}-quantity-status`
                          : undefined
                      }
                      value={
                        quantity.from === field
                          ? quantity.raw
                          : converted === null
                            ? ""
                            : inputNumber.format(converted)
                      }
                      onChange={(event) =>
                        setQuantity({ from: field, raw: event.target.value })
                      }
                    />
                  </label>
                ))}
              </div>
              {invalidQuantity && (
                <p
                  id={`${id}-quantity-status`}
                  role="status"
                  className="text-sm text-muted-foreground"
                >
                  {messages.quantityInvalid}
                </p>
              )}
            </section>
            <section
              className="grid min-w-0 content-start gap-3"
              aria-labelledby={`${id}-composition`}
            >
              <h2 id={`${id}-composition`} className="text-base font-medium">
                {messages.composition}
              </h2>
              <table
                className="w-full table-fixed text-sm"
                aria-labelledby={`${id}-composition`}
              >
                <colgroup>
                  <col className="w-1/4" />
                  <col className="w-1/3" />
                  <col />
                </colgroup>
                <thead>
                  <tr>
                    {[messages.element, messages.atoms, messages.percent].map(
                      (label) => (
                        <th
                          key={label}
                          scope="col"
                          className="border-b p-2 text-start font-medium wrap-anywhere"
                        >
                          {label}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {result.elements.map(({ element, atoms, massFraction }) => (
                    <tr key={element}>
                      <th
                        scope="row"
                        className="border-b p-2 text-start font-mono font-normal"
                      >
                        {element}
                      </th>
                      <td className="border-b p-2 font-mono wrap-anywhere">
                        <bdi>{atoms.toLocaleString(lang)}</bdi>
                      </td>
                      <td className="border-b p-2 font-mono wrap-anywhere">
                        <bdi>{percent.format(massFraction)}</bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </>
        )}
      </CardContent>
    </Card>
  )
}
