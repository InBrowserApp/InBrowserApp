import { useEffect, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import {
  ArrowLeftRight,
  Maximize2,
  Minimize2,
  Plus,
  Minus,
  RotateCcw,
  Undo2,
} from "@workspace/ui/icons"
import type english from "./messages/en.json"

export type Messages = typeof english
const storageKey = "tools:online-scoreboard"
const initial = { names: ["", ""], scores: [0, 0], swapped: false }
type Board = typeof initial

function readBoard(text: string | null): Board {
  if (!text) return initial
  try {
    const board = JSON.parse(text)
    if (
      typeof board?.swapped === "boolean" &&
      Array.isArray(board.names) &&
      board.names.length === 2 &&
      board.names.every(
        (v: unknown) => typeof v === "string" && v.length <= 32
      ) &&
      Array.isArray(board.scores) &&
      board.scores.length === 2 &&
      board.scores.every(
        (v: unknown) =>
          typeof v === "number" && Number.isSafeInteger(v) && v >= 0
      )
    )
      return board
  } catch {
    // Ignore malformed saved data.
  }
  return initial
}

export default function OnlineScoreboard({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [state, set] = useState<Board | null>(null)
  const [previous, remember] = useState<number[] | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  const full = useFullscreenDialog()
  useEffect(() => {
    if (unavailable) return
    function restore() {
      try {
        set(readBoard(sessionStorage.getItem(storageKey)))
        remember(null)
      } catch {
        setUnavailable(true)
        set((current) => current ?? initial)
      }
    }
    restore()
    function resume(event: PageTransitionEvent) {
      if (event.persisted) restore()
    }
    window.addEventListener("pageshow", resume)
    return () => window.removeEventListener("pageshow", resume)
  }, [unavailable])
  useEffect(() => {
    if (!state || unavailable) return
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      setUnavailable(true)
    }
  }, [state, unavailable])

  const board = state ?? initial
  const order = board.swapped ? [1, 0] : [0, 1]
  const labels = [m.first, m.second]
  const names = board.names.map((name, i) => name.trim() || labels[i])
  const formatter = useMemo(
    () => new Intl.NumberFormat(lang, { useGrouping: false }),
    [lang]
  )
  const scores = board.scores.map(formatter.format)
  const result = order.map((i) => names[i] + " " + scores[i]).join(" – ")
  const width = Math.min(
    78,
    132 / Math.max(...scores.map((score) => score.length))
  )
  function change(team: number, delta: number) {
    remember(null)
    set(
      (current) =>
        current && {
          ...current,
          scores: current.scores.map((n, i) =>
            i === team
              ? Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, n + delta))
              : n
          ),
        }
    )
  }
  function display(expanded: boolean) {
    return (
      <fieldset
        disabled={!state}
        className={
          expanded ? "flex h-full min-w-0 flex-col gap-2" : "grid min-w-0 gap-3"
        }
        onKeyDownCapture={(e) => {
          if (
            e.repeat &&
            (e.key === "Enter" || e.key === " ") &&
            e.target instanceof HTMLButtonElement
          )
            e.preventDefault()
        }}
      >
        <div
          className={`grid flex-1 grid-cols-2 gap-2 sm:gap-4 ${expanded ? "portrait:[@media(min-height:38rem)]:grid-cols-1 portrait:[@media(min-height:38rem)]:grid-rows-2" : ""}`}
        >
          {order.map((i) => {
            const score = scores[i]!
            return (
              <div
                key={i}
                className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl border p-2 sm:[@media(min-height:28rem)]:p-4 ${i === 0 ? "border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-200" : "border-orange-500/40 bg-orange-500/10 text-orange-900 dark:text-orange-200"}`}
              >
                {expanded ? (
                  <bdi className="text-center text-xl font-semibold sm:text-3xl [@media(max-height:28rem)]:text-base">
                    {names[i]}
                  </bdi>
                ) : (
                  <Input
                    aria-label={m.name + " · " + labels[i]}
                    dir="auto"
                    autoComplete="off"
                    maxLength={32}
                    placeholder={labels[i]}
                    className="h-11 text-center font-semibold placeholder:text-current md:text-xl"
                    value={board.names[i]}
                    onChange={(e) =>
                      set({
                        ...board,
                        names: board.names.map((name, j) =>
                          i === j ? e.currentTarget.value.trimStart() : name
                        ),
                      })
                    }
                  />
                )}
                <button
                  type="button"
                  className={`flex w-full flex-1 touch-manipulation flex-col items-center justify-center gap-2 rounded-xl font-semibold hover:bg-background/40 focus-visible:outline-2 focus-visible:outline-current active:bg-background/70 ${expanded ? "[container-type:size] min-h-24" : "[container-type:inline-size] min-h-40 sm:min-h-56"}`}
                  aria-label={m.add + " · " + names[i] + " · " + score}
                  onClick={() => change(i, 1)}
                >
                  <bdi
                    dir="ltr"
                    className="leading-none tracking-tight tabular-nums"
                    style={{
                      fontSize: `min(${expanded ? "100cqh - 2.25rem" : "10rem"},${width}cqi)`,
                    }}
                  >
                    {score}
                  </bdi>
                  <span
                    dir="ltr"
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm text-white ${i === 0 ? "bg-blue-700" : "bg-orange-800"}`}
                  >
                    <Plus className="size-4" />1
                  </span>
                </button>
                <Button
                  className="h-11 w-full max-w-32 touch-manipulation text-foreground"
                  variant="outline"
                  dir="ltr"
                  aria-label={m.subtract + " · " + names[i]}
                  disabled={!board.scores[i]}
                  onClick={() => change(i, -1)}
                >
                  <Minus />1
                </Button>
              </div>
            )
          })}
        </div>
        <span role="status" className="sr-only">
          {result}
        </span>
        <div
          className={`items-center justify-center gap-2 ${expanded ? "flex flex-wrap" : "grid grid-cols-2 sm:flex sm:flex-wrap"} [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal`}
        >
          <Button
            variant="outline"
            onClick={() => set({ ...board, swapped: !board.swapped })}
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          <Button
            variant="ghost"
            disabled={!previous && !board.scores.some(Boolean)}
            onClick={() => {
              remember(previous ? null : board.scores)
              set({ ...board, scores: previous ?? [0, 0] })
            }}
          >
            {previous ? <Undo2 /> : <RotateCcw />}
            {previous ? m.undo : m.reset}
          </Button>
          {expanded ? (
            <Button variant="outline" aria-label={m.close} onClick={full.close}>
              <Minimize2 />
            </Button>
          ) : (
            <>
              <ToolCopyButton
                size="default"
                value={result}
                key={result}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button onClick={(e) => full.open(e.currentTarget)}>
                <Maximize2 />
                {m.open}
              </Button>
            </>
          )}
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      {display(false)}
      {unavailable && (
        <p role="alert" className="text-sm text-destructive">
          {m.noStorage}
        </p>
      )}
      <dialog
        ref={full.dialog}
        onCancel={full.cancel}
        aria-label={m.board}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={full.surface}
          className="size-full overflow-auto bg-background p-2 text-foreground sm:[@media(min-height:28rem)]:p-4"
        >
          {display(true)}
        </div>
      </dialog>
    </div>
  )
}
