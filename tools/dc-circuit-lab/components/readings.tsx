import type { Messages } from "../client"
import type { Network } from "../core/circuit"

const prefixes = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
] as const

function Readings({
  network,
  messages,
  locale,
}: {
  network: Network
  messages: Messages
  locale: string
}) {
  const standard = new Intl.NumberFormat(locale, {
    maximumSignificantDigits: 5,
  })
  const scientific = new Intl.NumberFormat(locale, {
    maximumSignificantDigits: 5,
    notation: "scientific",
  })

  function measure(value: number, unit: string) {
    const [scale, prefix] =
      value === 0
        ? [1, ""]
        : (prefixes.find(([scale]) => Math.abs(value) >= scale) ?? [1e-9, "n"])
    const magnitude = value / scale
    const format =
      magnitude !== 0 &&
      (Math.abs(magnitude) < 0.001 || Math.abs(magnitude) >= 10000)
        ? scientific
        : standard
    return (
      <bdi>
        {format.format(magnitude || 0)} {prefix}
        {unit}
      </bdi>
    )
  }

  const summary = [
    [messages.equivalent, measure(network.resistance, "Ω")],
    [messages.totalCurrent, measure(network.current, "A")],
    [messages.totalPower, measure(network.power, "W")],
  ] as const

  return (
    <>
      <dl
        aria-live="polite"
        className="grid grid-cols-3 divide-x divide-border border-t"
      >
        {summary.map(([label, result]) => (
          <div
            key={label}
            className="flex min-w-0 flex-col gap-1 px-2 py-3 text-center sm:px-4"
          >
            <dt className="text-xs leading-snug wrap-anywhere hyphens-auto text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-auto font-mono text-sm font-semibold break-words sm:text-base">
              {result}
            </dd>
          </div>
        ))}
      </dl>
      <table className="w-full table-fixed border-t text-start text-xs sm:text-sm">
        <caption className="sr-only">{messages.details}</caption>
        <colgroup>
          <col className="w-[24%]" />
          <col className="w-[32%]" />
          <col span={2} />
        </colgroup>
        <thead className="bg-muted/45 text-muted-foreground">
          <tr>
            {[
              messages.resistor,
              messages.voltageDrop,
              messages.current,
              messages.power,
            ].map((label) => (
              <th
                key={label}
                scope="col"
                className="px-1.5 py-2 text-start font-medium wrap-anywhere hyphens-auto sm:px-4"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="font-mono">
          {network.readings.map(({ voltage, current, power }, index) => (
            <tr key={index} className="border-t">
              <th
                scope="row"
                className="px-1.5 py-2 text-start font-medium sm:px-4"
              >
                R{index + 1}
              </th>
              <td className="px-1.5 py-2 wrap-anywhere sm:px-4">
                {measure(voltage, "V")}
              </td>
              <td className="px-1.5 py-2 wrap-anywhere sm:px-4">
                {measure(current, "A")}
              </td>
              <td className="px-1.5 py-2 wrap-anywhere sm:px-4">
                {measure(power, "W")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export { Readings }
