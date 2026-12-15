import { useState, useId, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Maximize2, Minimize2 } from "@workspace/ui/icons"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import {
  fromHash,
  localFields,
  localTarget,
  remaining,
  type Target,
} from "./core/countdown"
import type english from "./messages/en.json"
export type Messages = typeof english

export default function CountdownToDate({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const fullscreen = useFullscreenDialog()
  const [target, setTarget] = useState<Target>()
  const [now, setNow] = useState(0)
  const instant = target instanceof Date ? target : undefined
  const fields = target instanceof Date ? localFields(target) : target
  const invalid = target !== undefined && !instant
  const end = instant?.getTime()
  useEffect(() => {
    function load(event?: Event) {
      if (event && !location.hash.startsWith("#until=")) return
      setNow(Date.now())
      setTarget(fromHash(location.hash))
    }
    load()
    window.addEventListener("hashchange", load)
    return () => window.removeEventListener("hashchange", load)
  }, [])
  useEffect(() => {
    if (end === undefined) return
    let timeout: number
    function tick() {
      window.clearTimeout(timeout)
      if (document.hidden) return
      const time = Date.now()
      setNow(time)
      if (time < end!) timeout = window.setTimeout(tick, 1000 - (time % 1000))
    }
    tick()
    document.addEventListener("visibilitychange", tick)
    return () => {
      window.clearTimeout(timeout)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [end])
  const values = end === undefined ? null : remaining(end, now)
  const done = end !== undefined && end <= now
  const display = (
    <div className="[container-type:inline-size] grid w-full min-w-0 gap-5 text-center">
      <div
        role="timer"
        aria-label={m.countdown}
        className="grid grid-cols-4 gap-1 tabular-nums"
      >
        {(["days", "hours", "minutes", "seconds"] as const).map((key) => {
          const value = values?.[key] ?? "—"
          return (
            <div key={key} className="grid min-w-0 content-end gap-2">
              <span
                className="leading-none font-semibold tracking-tight"
                style={{
                  fontSize: `min(${Math.min(14, 36 / value.length)}cqw,30dvh)`,
                }}
              >
                {value}
              </span>
              <span className="text-[clamp(0.8rem,2.8cqw,5dvh)] text-muted-foreground">
                {m[key]}
              </span>
            </div>
          )
        })}
      </div>
      <div role="status" className="text-[clamp(0.9rem,2.5cqw,5dvh)]">
        {done && <p className="mb-2 font-semibold">{m.complete}</p>}
        {instant && (
          <time dateTime={instant.toISOString()}>
            {instant.toLocaleString(lang, {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              timeZoneName: "shortOffset",
            })}
          </time>
        )}
      </div>
    </div>
  )
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-end gap-3">
        {(["date", "time"] as const).map((key) => (
          <div key={key} className="grid min-w-0 flex-auto gap-2">
            <Label htmlFor={id + key}>{m[key]}</Label>
            <Input
              id={id + key}
              type={key}
              className="h-11 scheme-light md:text-base dark:scheme-dark"
              disabled={!target}
              value={fields?.[key] ?? ""}
              min={key === "date" ? "0001-01-01" : undefined}
              max={key === "date" ? "9999-12-31" : undefined}
              aria-invalid={invalid}
              aria-describedby={invalid ? id + "error" : undefined}
              onChange={(e) => {
                if (location.hash.startsWith("#until=")) {
                  history.replaceState(
                    history.state,
                    "",
                    location.pathname + location.search
                  )
                }
                const next = { ...fields!, [key]: e.currentTarget.value }
                setTarget(localTarget(next.date, next.time))
              }}
            />
          </div>
        ))}
        <div className="grid gap-2">
          <span className="text-sm font-medium">{m.zone}</span>
          <bdi className="flex min-h-11 items-center">
            {target && Intl.DateTimeFormat().resolvedOptions().timeZone}
          </bdi>
        </div>
      </div>
      {invalid && (
        <p id={id + "error"} role="alert" className="text-sm text-destructive">
          {m.invalid}
        </p>
      )}
      <div className="flex min-h-48 items-center rounded-xl border bg-muted/30 px-2 py-6 sm:p-8">
        {display}
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        <ToolCopyButton
          key={end}
          value={() =>
            location.origin +
            location.pathname +
            "#until=" +
            instant!.toISOString()
          }
          disabled={!instant}
          className="min-h-11 max-w-full whitespace-normal"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <Button
          className="min-h-11 max-w-full whitespace-normal"
          disabled={!instant}
          onClick={(e) => fullscreen.open(e.currentTarget)}
        >
          <Maximize2 />
          {m.open}
        </Button>
      </div>
      <dialog
        ref={fullscreen.dialog}
        aria-label={m.countdown}
        onCancel={fullscreen.cancel}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={fullscreen.surface}
          className="relative flex size-full items-center bg-background px-[3vw] text-foreground"
        >
          {display}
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
