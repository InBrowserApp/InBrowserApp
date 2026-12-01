import { useRef, type PointerEvent } from "react"
import { pianoKeys } from "./core/keyboard"

type Props = {
  octave: number
  active: ReadonlySet<number>
  label: string
  enabled: boolean
  press: (id: string, note: number) => void
  release: (id: string) => void
  activate: () => void
}

export function PianoKeyboard({
  octave,
  active,
  label,
  enabled,
  press,
  release,
  activate,
}: Props) {
  const pointers = useRef(new Map<number, number>())
  const keys = pianoKeys(octave)

  function move(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId)
    if (previous === undefined) return
    const element = document.elementFromPoint(event.clientX, event.clientY)
    const key = element?.closest<HTMLElement>("[data-note]")
    const note =
      key && event.currentTarget.contains(key) ? Number(key.dataset.note) : -1
    if (previous === note) return
    const id = `pointer:${event.pointerId}`
    release(id)
    pointers.current.set(event.pointerId, note)
    if (note >= 0) press(id, note)
  }

  function end(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId)
    release(`pointer:${event.pointerId}`)
  }

  return (
    <div
      role="group"
      aria-label={label}
      dir="ltr"
      className="relative isolate flex h-35 touch-none overflow-hidden rounded-lg border border-zinc-400 bg-zinc-800 p-0.5 shadow-sm select-none sm:h-49"
      onPointerMove={move}
      onPointerUp={(event) => {
        // A touchscreen may grant audio activation on release.
        if (
          pointers.current.has(event.pointerId) &&
          event.pointerType === "touch"
        )
          activate()
        end(event)
      }}
      onPointerCancel={end}
      onLostPointerCapture={end}
    >
      {keys.map((key) => (
        <button
          key={key.note}
          type="button"
          disabled={!enabled}
          data-note={key.note}
          data-active={active.has(key.note)}
          aria-label={`${key.name} (${key.letter})`}
          className={
            key.black
              ? "absolute top-0 z-10 flex h-[60%] -translate-x-1/2 items-end justify-center rounded-b-md border border-zinc-950 bg-zinc-800 pb-1.5 text-xs font-semibold text-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-inset data-[active=true]:bg-sky-700 sm:pb-2.5"
              : "relative flex min-w-0 flex-1 flex-col items-center justify-end rounded-b-md border border-zinc-400 bg-white pb-2 text-zinc-800 outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-inset data-[active=true]:bg-sky-200 sm:pb-3"
          }
          style={
            key.black
              ? { left: `${key.position * 12.5}%`, width: "max(24px, 7.6%)" }
              : undefined
          }
          onPointerDown={(event) => {
            if (event.button !== 0) return
            const keyboard = event.currentTarget.parentElement!
            keyboard.setPointerCapture(event.pointerId)
            pointers.current.set(event.pointerId, key.note)
            press(`pointer:${event.pointerId}`, key.note)
            event.preventDefault()
          }}
          onClick={(event) => {
            if (event.detail) return
            const id = `button:${key.note}`
            press(id, key.note)
            window.setTimeout(() => release(id), 160)
          }}
        >
          {!key.black && (
            <span className="text-[10px] leading-none font-medium text-zinc-500 sm:text-xs">
              {key.name}
            </span>
          )}
          <span
            className={
              key.black
                ? "text-[10px] sm:text-xs"
                : "mt-1 text-xs font-semibold sm:text-base"
            }
          >
            {key.letter}
          </span>
        </button>
      ))}
    </div>
  )
}
