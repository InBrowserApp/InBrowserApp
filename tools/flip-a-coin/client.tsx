import { useEffect, useState, type CSSProperties } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Moon, Sun, SunMoon, RotateCcw } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./coin.css"

export type Messages = typeof english
type Side = "heads" | "tails"
const icons = { heads: Sun, tails: Moon }
const initial = { heads: 0, tails: 0, recent: [] as Side[] }

export default function FlipACoin({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [stats, setStats] = useState(initial)
  const [error, setError] = useState(false)
  const total = stats.heads + stats.tails
  const last = stats.recent[0]
  const Face = last ? icons[last] : SunMoon
  const Back = last === "heads" ? Moon : Sun
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  function toss(amount: number) {
    const bytes = new Uint8Array(amount)
    try {
      crypto.getRandomValues(bytes)
    } catch {
      setError(true)
      return
    }
    const flips = Array.from(bytes, (n): Side => (n < 128 ? "heads" : "tails"))
    const heads = flips.filter((side) => side === "heads").length
    flips.reverse()
    setStats((prev) => ({
      heads: prev.heads + heads,
      tails: prev.tails + amount - heads,
      recent: [...flips, ...prev.recent].slice(0, 10),
    }))
    setError(false)
  }
  return (
    <div className="mx-auto grid w-full max-w-4xl min-w-0 items-center gap-6 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 justify-items-center gap-4">
        <button
          type="button"
          aria-label={m.flip}
          disabled={!ready}
          className="cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={() => toss(1)}
        >
          <span
            key={total}
            className="coin-flip-disc"
            aria-hidden="true"
            data-toss={total || undefined}
            style={
              {
                "--start-angle":
                  last === stats.recent[1] ? "-720deg" : "-900deg",
              } as CSSProperties
            }
          >
            <span className="coin-flip-face">
              <Face className="size-20" strokeWidth={1.6} />
            </span>
            <span className="coin-flip-face">
              <Back className="size-20" strokeWidth={1.6} />
            </span>
          </span>
        </button>
        <div role="status" className="grid min-h-14 content-center text-center">
          {last && (
            <p className="text-sm text-muted-foreground">
              {m.last} · {total.toLocaleString(lang)}
            </p>
          )}
          <p className="text-2xl font-semibold">{last ? m[last] : m.ready}</p>
        </div>
        <div className="grid w-full max-w-sm min-w-0 grid-cols-2 gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal">
          <Button
            className="col-span-2 text-base"
            disabled={!ready}
            onClick={() => toss(1)}
          >
            {m.flip}
          </Button>
          <Button variant="outline" disabled={!ready} onClick={() => toss(10)}>
            {m.ten}
          </Button>
          <Button variant="outline" disabled={!ready} onClick={() => toss(100)}>
            {m.hundred}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {m.error}
          </p>
        )}
      </div>
      <section className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">
            {m.total} · {total.toLocaleString(lang)}
          </h2>
          <Button
            size="sm"
            className="min-h-10"
            disabled={!total && !error}
            variant="ghost"
            onClick={() => {
              setStats(initial)
              setError(false)
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid gap-4">
          {(["heads", "tails"] as const).map((side) => {
            const Icon = icons[side]
            const count = stats[side]
            return (
              <div key={side} className="grid gap-2">
                <dl className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="flex min-w-0 items-center gap-2">
                    <Icon className="size-5 shrink-0" />
                    {m[side]}
                  </dt>
                  <dd className="font-medium tabular-nums">
                    {count.toLocaleString(lang)}
                    {total > 0 && " · " + percent.format(count / total)}
                  </dd>
                </dl>
                <div
                  className="h-2 overflow-hidden rounded-full bg-muted"
                  aria-hidden="true"
                >
                  <div
                    className="h-full rounded-full bg-foreground"
                    style={{
                      width: total ? (count / total) * 100 + "%" : "0%",
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
        <div className="grid min-w-0 gap-3 border-t pt-4">
          <h3 className="text-sm font-medium">{m.recent}</h3>
          {total ? (
            <ol className="grid grid-cols-5 gap-2">
              {stats.recent.map((side, i) => {
                const Icon = icons[side]
                return (
                  <li
                    key={total - i}
                    title={m[side]}
                    className="grid h-10 place-items-center rounded-md bg-muted first:ring-1 first:ring-foreground"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="sr-only">{m[side]}</span>
                  </li>
                )
              })}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
