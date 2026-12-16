import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "@workspace/ui/icons"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import {
  advance,
  formatTime,
  remaining,
  start,
  type Game,
  type Side,
} from "./core/clock"
import type english from "./messages/en.json"

export type Messages = typeof english
const presets = [
  [1, 0],
  [3, 2],
  [5, 0],
  [10, 0],
  [15, 10],
] as const

const digits = "０１２３４５６７８９٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙"
function normalize(text: string) {
  return text
    .trim()
    .replace(/[０-９٠-٩۰-۹०-९๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
}

export default function OnlineChessClock({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  const [minutes, setMinutes] = useState("5")
  const [increment, setIncrement] = useState("0")
  const [game, setGame] = useState<Game | null>(null)
  const [now, setNow] = useState(0)
  const full = useFullscreenDialog()
  const valid =
    /^\d{1,3}$/.test(minutes) &&
    +minutes >= 1 &&
    +minutes <= 180 &&
    /^\d{1,2}$/.test(increment) &&
    +increment <= 60
  const running = game !== null && game.since !== null
  const expired = game !== null && !game[game.active]

  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (!running) return
    function tick() {
      const time = performance.now()
      setNow(time)
      setGame((current) => current && advance(current, "tick", time))
    }
    const timer = window.setInterval(tick, 100)
    document.addEventListener("visibilitychange", tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [running])

  function act(action: Side | "pause" | "resume") {
    const time = performance.now()
    setNow(time)
    setGame((current) =>
      current
        ? advance(current, action, time)
        : start(+minutes, +increment, time)
    )
  }

  function clock(side: Side) {
    const active = game?.active === side
    const enabled = running && active
    const time = game
      ? active
        ? remaining(game, now)
        : game[side]
      : +minutes * 60000
    const label = active
      ? expired
        ? m.expired
        : running
          ? m.active
          : m.paused
      : m[side]
    const value = valid ? formatTime(time) : "–:––"
    return (
      <button
        key={side}
        type="button"
        disabled={!enabled}
        aria-label={[m[side], value, enabled ? m.move : active ? label : null]
          .filter(Boolean)
          .join(" · ")}
        onClick={() => act(side)}
        className={`[container-type:size] flex min-h-28 touch-manipulation flex-col items-center justify-center gap-1 rounded-xl border p-2 focus-visible:outline-2 focus-visible:outline-offset-2 ${side === "black" ? "rotate-180" : ""} ${enabled ? "cursor-pointer bg-emerald-700 text-white active:bg-emerald-800" : active && expired ? "bg-destructive text-white" : "bg-muted text-foreground"}`}
      >
        <span className="text-sm font-medium">{label}</span>
        <bdi
          dir="ltr"
          className="text-[min(24cqi,65cqh)] leading-none font-semibold tracking-tight whitespace-nowrap tabular-nums"
        >
          {value}
        </bdi>
      </button>
    )
  }

  function board(expanded: boolean) {
    return (
      <div
        className={`grid min-w-0 grid-rows-[1fr_auto_1fr] gap-2 ${expanded ? "h-full" : "h-[clamp(22rem,58dvh,34rem)]"}`}
      >
        {clock("black")}
        <div className="flex flex-wrap items-center justify-center gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal">
          {!expired && (
            <Button
              disabled={!valid || !ready}
              onClick={() => act(running ? "pause" : "resume")}
            >
              {running ? <Pause /> : <Play />}
              {running ? m.pause : game ? m.resume : m.start}
            </Button>
          )}
          {game && !running && (
            <Button variant="outline" onClick={() => setGame(null)}>
              <RotateCcw />
              {m.reset}
            </Button>
          )}
          {expanded ? (
            <Button variant="outline" onClick={full.close} aria-label={m.close}>
              <Minimize2 />
            </Button>
          ) : (
            <Button
              variant="outline"
              disabled={!ready || !valid}
              onClick={(e) => full.open(e.currentTarget)}
            >
              <Maximize2 />
              {m.open}
            </Button>
          )}
        </div>
        {clock("white")}
        <span className="sr-only" role="status">
          {game &&
            m[game.active] +
              " · " +
              (expired ? m.expired : running ? m.active : m.paused)}
        </span>
      </div>
    )
  }

  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere] md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      {board(false)}
      <div className="grid min-w-0 content-start gap-4">
        <fieldset
          disabled={!ready || !!game}
          className="grid min-w-0 gap-4 rounded-xl border bg-card p-4"
        >
          <div dir="ltr" className="flex flex-wrap gap-2">
            {presets.map(([base, bonus]) => (
              <Button
                key={base}
                variant="outline"
                aria-pressed={
                  +minutes === base && +increment === bonus && valid
                }
                className="h-11 flex-auto aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                onClick={() => {
                  setMinutes(String(base))
                  setIncrement(String(bonus))
                }}
              >
                {base}+{bonus}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 items-end gap-3">
            <label className="grid gap-2 text-sm">
              {m.minutes}
              <Input
                dir="ltr"
                className="h-11"
                inputMode="numeric"
                value={minutes}
                onChange={(e) => setMinutes(normalize(e.currentTarget.value))}
              />
            </label>
            <label className="grid gap-2 text-sm">
              {m.increment}
              <Input
                dir="ltr"
                className="h-11"
                inputMode="numeric"
                value={increment}
                onChange={(e) => setIncrement(normalize(e.currentTarget.value))}
              />
            </label>
          </div>
          {!valid && (
            <p role="alert" className="text-sm text-destructive">
              {m.invalid}
            </p>
          )}
        </fieldset>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </div>
      <dialog
        ref={full.dialog}
        onCancel={full.cancel}
        aria-label={m.board}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={full.surface}
          className="size-full overflow-auto bg-background p-2 text-foreground"
        >
          {board(true)}
        </div>
      </dialog>
    </div>
  )
}
