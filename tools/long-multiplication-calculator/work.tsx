import { useState } from "react"
import type { Messages } from "./client"
import type { multiply } from "./core/multiply"
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-3 rounded-xl border bg-card p-4 sm:p-5"
export function Work({
  result,
  m,
}: {
  result: ReturnType<typeof multiply>
  m: Messages
}) {
  const { first, second, rows, whole, places, answer } = result
  const [active, select] = useState(0)
  const shiftLabel = (n: number) => m.shift.replace("{places}", String(n))
  const index = second.digits.length - active - 1
  const row = rows[active]!
  const width =
    Math.max(whole.length, first.digits.length, second.digits.length) + 3
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2">
      <section className={panel}>
        <h2 className="font-semibold">{m.work}</h2>
        <p className="text-sm text-muted-foreground">
          {places > 0 && m.whole + " "}
          {m.select}
        </p>
        <div dir="ltr" className="[container-type:inline-size] overflow-x-auto">
          <div
            className="mx-auto w-full max-w-[22rem] p-1 text-right font-mono"
            style={{
              fontSize: `clamp(0.875rem, ${145 / width}cqw, 1.5rem)`,
              minWidth: width + "ch",
            }}
          >
            <div className="px-[0.5ch]">{first.digits}</div>
            <div className="mb-1 flex justify-between border-b border-foreground px-[0.5ch] pb-1">
              <span>×</span>
              <span>
                {second.digits.slice(0, index)}
                <span className="rounded bg-primary text-primary-foreground">
                  {row.digit}
                </span>
                {second.digits.slice(index + 1)}
              </span>
            </div>
            {rows.map((r, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={active === i}
                aria-label={`${first.digits} × ${r.digit ? r.digit + r.zeros : 0} = ${r.value}${i ? ", " + shiftLabel(i) : ""}`}
                onClick={() => select(i)}
                className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-md px-[0.5ch] hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-primary/10 aria-pressed:inset-ring-1 aria-pressed:inset-ring-primary"
              >
                <span>{i > 0 && i === rows.length - 1 && "+"}</span>
                <span>
                  {r.subtotal}
                  {r.subtotal !== "0" && (
                    <span className="text-muted-foreground">{r.zeros}</span>
                  )}
                </span>
              </button>
            ))}
            <div className="mt-1 border-t border-foreground px-[0.5ch] pt-1 font-bold">
              {whole}
            </div>
          </div>
        </div>
        {places > 0 && (
          <div className="grid gap-1 rounded-lg bg-muted/50 p-3 text-sm">
            {m.scale}
            <bdi dir="ltr" className="font-mono">
              {first.places} + {second.places} = {places}
            </bdi>
            <bdi dir="ltr" className="font-mono">
              {whole} ÷ 10<sup>{places}</sup> = {answer}
            </bdi>
          </div>
        )}
      </section>
      <section className={panel} aria-live="polite">
        <h2 className="font-semibold">{m.steps}</h2>
        <p dir="ltr" className="font-mono text-lg font-semibold">
          {first.digits} × {row.digit} = {row.subtotal}
        </p>
        <ol className="divide-y">
          {row.steps.map((step, i) => (
            <li
              key={i}
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3"
            >
              <bdi dir="ltr" className="font-mono">
                {step.x} × {row.digit}
                {step.incoming > 0 && " + " + step.incoming} = {step.total}
              </bdi>
              <span className="text-sm text-muted-foreground">
                {(step.carry ? m.carry : m.write)
                  .replace("{digit}", String(step.write))
                  .replace("{carry}", String(step.carry))}
              </span>
            </li>
          ))}
        </ol>
        {active > 0 && (
          <div className="grid gap-1 rounded-lg bg-muted/50 p-3 text-sm">
            {shiftLabel(active)}
            <bdi dir="ltr" className="font-mono">
              {row.subtotal} × 1{row.zeros} = {row.value}
            </bdi>
          </div>
        )}
      </section>
    </div>
  )
}
