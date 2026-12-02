import { useEffect, useRef, useState } from "react"
import abcjs from "abcjs"
import { writeAbc, type Score } from "./core/score"
import type English from "./messages/en.json"

export function Staff({
  score,
  selected,
  active,
  select,
  messages,
}: {
  score: Score
  selected: number | null
  active: number | null
  select: (index: number) => void
  messages: typeof English
}) {
  const container = useRef<HTMLDivElement>(null)
  const staff = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(640)
  const [error, setError] = useState(false)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(220, Math.round(entry!.contentRect.width)))
    })
    observer.observe(container.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const target = staff.current!
    const { source, eventOffsets } = writeAbc(score, width < 530 ? 1 : 2)
    function eventIndex(offset = -1) {
      // abcjs can include the space following a bar line in the note span.
      return eventOffsets.get(source[offset] === " " ? offset + 1 : offset)
    }
    try {
      const [engraving] = abcjs.renderAbc(target, source, {
        staffwidth: width - 20,
        paddingleft: 10,
        paddingright: 10,
        paddingtop: 12,
        paddingbottom: 10,
        add_classes: true,
        selectionColor: "currentColor",
        ariaLabel: messages.score,
        clickListener(note) {
          const index = eventIndex(note.startChar)
          if (index !== undefined) select(index)
        },
      })
      for (const { svgEl, absEl } of engraving.getSelectableArray()) {
        const index = eventIndex(absEl.abcelem.startChar)
        if (index !== undefined) svgEl.dataset.event = String(index)
      }
      setError(false)
    } catch {
      target.replaceChildren()
      setError(true)
    }
  }, [score, width, messages.score, select])

  useEffect(() => {
    staff
      .current!.querySelectorAll<SVGElement>("[data-event]")
      .forEach((event) => {
        const index = Number(event.dataset.event)
        event.toggleAttribute("data-selected", index === selected)
        event.toggleAttribute("data-active", index === active)
      })
  }, [active, selected, score, width])

  return (
    <div
      ref={container}
      dir="ltr"
      className="min-h-28 overflow-x-auto rounded-lg border bg-white text-black"
    >
      {error && (
        <p role="alert" dir="auto" className="p-3 text-sm text-red-700">
          {messages.previewError}
        </p>
      )}
      <div
        ref={staff}
        className="[&_[data-active]_path]:fill-blue-700 [&_[data-event]]:cursor-pointer [&_[data-selected]_path]:fill-blue-700 [&_svg]:block"
      />
    </div>
  )
}
