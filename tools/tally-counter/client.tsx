import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Minus, Plus, RotateCcw, Undo2 } from "@workspace/ui/icons"
import type english from "./messages/en.json"

export type Messages = typeof english
const key = "tools:tally-counter:count"

export default function TallyCounter({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const [count, setCount] = useState<number | null>(null)
  const [previous, setPrevious] = useState(0)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    function restore() {
      try {
        const saved = Number(sessionStorage.getItem(key))
        setCount(Number.isSafeInteger(saved) && saved >= 0 ? saved : 0)
        setPrevious(0)
      } catch {
        setUnavailable(true)
        setCount(0)
      }
    }
    restore()
    function resume(event: PageTransitionEvent) {
      if (event.persisted) restore()
    }
    window.addEventListener("pageshow", resume)
    return () => window.removeEventListener("pageshow", resume)
  }, [])

  useEffect(() => {
    if (count === null || unavailable) return
    try {
      sessionStorage.setItem(key, String(count))
    } catch {
      setUnavailable(true)
    }
  }, [count, unavailable])

  function step(delta: number) {
    if (delta < 0 && !count) return
    setPrevious(0)
    setCount((current) =>
      Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, (current ?? 0) + delta))
    )
  }
  const total = (count ?? 0).toLocaleString(lang)
  return (
    <div className="mx-auto grid max-w-2xl gap-4 [overflow-wrap:anywhere]">
      <Button
        type="button"
        variant="outline"
        aria-label={m.add}
        disabled={count === null}
        className="@container h-auto min-h-60 w-full min-w-0 touch-manipulation flex-col gap-5 rounded-2xl bg-muted/40 px-3 py-6 whitespace-normal active:bg-muted sm:min-h-72"
        onClick={() => step(1)}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
            return
          if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault()
            if (!event.repeat) step(event.key === "ArrowUp" ? 1 : -1)
          } else if (
            event.repeat &&
            (event.key === "Enter" || event.key === " ")
          ) {
            event.preventDefault()
          }
        }}
      >
        <span className="text-sm text-muted-foreground">{m.count}</span>
        <bdi
          dir="ltr"
          className="max-w-full leading-none font-semibold tracking-tight tabular-nums"
          style={{ fontSize: `min(7rem, ${122 / total.length}cqi)` }}
        >
          {total}
        </bdi>
        <span className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-base text-primary-foreground">
          <Plus />
          {m.add}
        </span>
      </Button>
      <span role="status" className="sr-only">
        {m.count} {total}
      </span>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-11 max-w-full touch-manipulation whitespace-normal"
          disabled={!count}
          onClick={() => step(-1)}
          onKeyDown={(event) => {
            if (event.repeat && (event.key === "Enter" || event.key === " "))
              event.preventDefault()
          }}
        >
          <Minus />
          {m.subtract}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="h-auto min-h-11 max-w-full whitespace-normal"
          disabled={!count && !previous}
          onClick={() => {
            setPrevious(count ?? 0)
            setCount(previous)
          }}
        >
          {previous ? <Undo2 /> : <RotateCcw />}
          {previous ? m.undo : m.reset}
        </Button>
        <ToolCopyButton
          key={count}
          value={String(count ?? 0)}
          disabled={count === null}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="col-span-2 h-auto min-h-11 max-w-full whitespace-normal sm:ms-auto"
        />
      </div>
      <p className="text-center text-sm text-muted-foreground">{m.keys}</p>
      {unavailable && (
        <p role="alert" className="text-sm text-destructive">
          {m.noStorage}
        </p>
      )}
    </div>
  )
}
