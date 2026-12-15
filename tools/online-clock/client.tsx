import { useEffect, useId, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Switch } from "@workspace/ui/components/ui/switch"
import { Maximize2, Minimize2 } from "@workspace/ui/icons"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"

import type english from "./messages/en.json"

export type Messages = typeof english

function twoDigits(n: number) {
  return String(n).padStart(2, "0")
}

function useLocalTime(seconds: boolean) {
  const [now, setNow] = useState<Date>()
  useEffect(() => {
    const interval = seconds ? 1000 : 60000
    let timeout: number
    function refresh() {
      window.clearTimeout(timeout)
      if (document.hidden) return
      const time = new Date()
      setNow(time)
      timeout = window.setTimeout(
        refresh,
        interval - (time.getTime() % interval)
      )
    }
    refresh()
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [seconds])
  return now
}

export default function OnlineClock({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [options, setOptions] = useState({
    hours: true,
    seconds: true,
    date: true,
  })
  const { hours, seconds, date } = options
  const now = useLocalTime(seconds)
  const fullscreen = useFullscreenDialog()
  const hour = now?.getHours() ?? 0
  const digits = now
    ? [
        hours ? twoDigits(hour) : hour % 12 || 12,
        twoDigits(now.getMinutes()),
        ...(seconds ? [twoDigits(now.getSeconds())] : []),
      ].join(":")
    : "—"
  const width = seconds ? (hours ? 20 : 17) : hours ? 30 : 24
  const clock = (
    <div className="[container-type:inline-size] w-full text-center">
      <time
        dir="ltr"
        dateTime={now?.toISOString()}
        className="block leading-none font-semibold tracking-tight whitespace-nowrap tabular-nums"
        style={{ fontSize: `min(${width}cqw, 38dvh)` }}
      >
        {digits}
        {!hours && (
          <span className="ms-[0.35em] text-[0.34em] tracking-normal">
            {hour < 12 ? "AM" : "PM"}
          </span>
        )}
      </time>
      {date && (
        <div className="mt-[min(3cqw,4dvh)] min-h-[1.5em] text-[clamp(1rem,4cqw,7dvh)] text-muted-foreground">
          {now?.toLocaleDateString(lang, { dateStyle: "full" })}
        </div>
      )}
    </div>
  )
  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex min-h-[clamp(12rem,40vw,26rem)] items-center rounded-xl border bg-muted/30 px-3 py-5 sm:px-10">
        {clock}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <div className="flex flex-wrap gap-x-6">
          {(["hours", "seconds", "date"] as const).map((key) => (
            <Label
              key={key}
              htmlFor={id + key}
              className="min-h-11 cursor-pointer"
            >
              <Switch
                dir="ltr"
                id={id + key}
                checked={options[key]}
                onCheckedChange={(checked) =>
                  setOptions({ ...options, [key]: checked })
                }
              />
              {m[key]}
            </Label>
          ))}
        </div>
        <Button
          type="button"
          className="h-11 w-full whitespace-normal sm:w-auto"
          onClick={(e) => fullscreen.open(e.currentTarget)}
        >
          <Maximize2 data-icon="inline-start" />
          {m.open}
        </Button>
      </div>
      <dialog
        ref={fullscreen.dialog}
        aria-label={m.clock}
        onCancel={fullscreen.cancel}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={fullscreen.surface}
          className="relative flex size-full items-center bg-background px-[3vw] text-foreground"
        >
          {clock}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute end-2 top-2 size-11"
            aria-label={m.close}
            onClick={fullscreen.close}
          >
            <Minimize2 />
          </Button>
        </div>
      </dialog>
    </div>
  )
}
