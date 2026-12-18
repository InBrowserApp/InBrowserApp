import { Fragment } from "react"
import type { Division } from "./core/division"

export function Diagram({ result }: { result: Division }) {
  const { divisor, dividend, steps, quotient, remainder } = result
  const offset = String(divisor).length + 1
  const columns = offset + String(dividend).length
  function row(value: string | number, end = columns, minusAt?: number) {
    const text = String(value)
    return (
      <div
        className="flex h-[1.55em] items-center justify-end"
        style={{ width: (end / columns) * 100 + "%" }}
      >
        {minusAt !== undefined && (
          <span
            className="absolute text-center"
            style={{
              left: (minusAt * 100) / columns + "%",
              width: 100 / columns + "%",
            }}
          >
            −
          </span>
        )}
        {Array.from(text, (digit, i) => (
          <span
            className="shrink-0 text-center"
            style={{ width: 100 / end + "%" }}
            key={i}
          >
            {digit}
          </span>
        ))}
      </div>
    )
  }
  return (
    <div className="[container-type:inline-size]" aria-hidden="true">
      <div
        className="mx-auto font-mono tabular-nums"
        dir="ltr"
        style={{
          width: columns * 24,
          maxWidth: "100%",
          fontSize: "min(1.375rem, " + 134 / columns + "cqw)",
        }}
      >
        <div className="font-semibold text-blue-700 dark:text-blue-300">
          {row(quotient)}
        </div>
        <div className="relative">
          <div className="absolute top-0 h-full" style={{ width: "100%" }}>
            {row(divisor, offset - 1)}
          </div>
          <div
            className="absolute end-0 top-0 h-full rounded-ss-md border-s-2 border-t-2 border-current"
            style={{ width: ((columns - offset + 0.25) * 100) / columns + "%" }}
          />
          {row(dividend)}
        </div>
        {steps.map(({ product, part }, i) => {
          const end = columns - steps.length + i + 1
          const start = end - String(part).length
          return (
            <Fragment key={i}>
              {i > 0 && row(part, end)}
              <div className="relative text-muted-foreground">
                {row(product, end, start - 1)}
                <span
                  className="absolute bottom-0 border-b border-current"
                  style={{
                    left: ((start - 1) * 100) / columns + "%",
                    width: ((end - start + 1) * 100) / columns + "%",
                  }}
                />
              </div>
            </Fragment>
          )
        })}
        <div className="font-semibold text-blue-700 dark:text-blue-300">
          {row(remainder)}
        </div>
      </div>
    </div>
  )
}
