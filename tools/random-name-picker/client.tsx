import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button, buttonVariants } from "@workspace/ui/components/ui/button"
import { FieldLabel } from "@workspace/ui/components/ui/field"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  BookOpen,
  Eraser,
  RotateCw,
  Trophy,
  Undo2,
  Minus,
} from "@workspace/ui/icons"
import { entries, pickIndex } from "./core/draw"
import Wheel from "./wheel"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages
const example = "Alex\nMina\nSara\nKai\nNoah\nLeo\nPriya\nSam"

export default function RandomNamePicker({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const selection = useRef<HTMLDivElement>(null)
  const wheel = useRef<HTMLSpanElement>(null)
  const [text, setText] = useState("")
  const [draw, setDraw] = useState<{ index: number; spinning: boolean } | null>(
    null
  )
  const [previous, setPrevious] = useState("")
  const names = entries(text)
  const spinning = draw?.spinning
  const winner = draw && !spinning ? names[draw.index] : null
  const angle = draw ? (-360 * draw.index) / names.length : 0

  useEffect(() => {
    if (draw && !draw.spinning)
      selection.current!.scrollIntoView({ block: "nearest" })
  }, [draw])

  function edit(value: string) {
    setText(value)
    setDraw(null)
    setPrevious("")
  }
  function spin() {
    const index = pickIndex(names.length)
    setPrevious("")
    const finish = () => setDraw({ index, spinning: false })
    if (
      names.length === 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finish()
      return
    }
    const end = 360 * 5 - (360 * index) / names.length
    let animation: Animation
    try {
      animation = wheel.current!.animate(
        [
          { transform: "rotate(" + angle + "deg)" },
          { transform: "rotate(" + end + "deg)" },
        ],
        { duration: 2600, easing: "cubic-bezier(0.16,0.75,0.16,1)" }
      )
    } catch {
      // The draw is complete even if the browser cannot start the animation.
      finish()
      return
    }
    setDraw({ index, spinning: true })
    animation.onfinish = finish
    animation.oncancel = finish
  }

  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10 md:p-6">
        <div className="grid min-w-0 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FieldLabel htmlFor={id}>{m.names}</FieldLabel>
            {names.length ? (
              <Button
                size="sm"
                variant="ghost"
                disabled={spinning}
                onClick={() => edit("")}
              >
                <Eraser data-icon="inline-start" />
                {m.clear}
              </Button>
            ) : (
              <Button size="sm" variant="outline" onClick={() => edit(example)}>
                <BookOpen data-icon="inline-start" />
                {m.example}
              </Button>
            )}
          </div>
          <Textarea
            value={text}
            id={id}
            dir="auto"
            placeholder={m.empty}
            readOnly={spinning}
            autoComplete="off"
            spellCheck={false}
            aria-describedby={id + "-hint"}
            onChange={(e) => edit(e.target.value)}
            className="field-sizing-fixed h-32 resize-y leading-relaxed md:h-60 md:text-base"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium tabular-nums">
              {m.count.replace("{count}", names.length.toLocaleString(lang))}
            </span>
            {previous && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => edit(previous)}
              >
                <Undo2 data-icon="inline-start" />
                {m.undo}
              </Button>
            )}
          </div>
          <p id={id + "-hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-3">
          <button
            type="button"
            disabled={spinning || !names.length}
            className="group grid min-w-0 cursor-pointer gap-4 rounded-xl px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default"
            onClick={spin}
          >
            <span aria-hidden="true" className="block w-full">
              <Wheel wheelRef={wheel} names={names} angle={angle} />
            </span>
            <span
              className={buttonVariants({
                className:
                  "mx-auto h-auto min-h-10 max-w-full min-w-40 whitespace-normal group-enabled:group-hover:bg-primary/90 group-disabled:opacity-50",
              })}
            >
              <RotateCw data-icon="inline-start" />
              {spinning ? m.spinning : winner ? m.again : m.spin}
            </span>
          </button>
          <div
            ref={selection}
            aria-live="polite"
            className="min-w-0 scroll-mb-3 text-center"
          >
            {winner && draw && (
              <div className="grid gap-2 rounded-xl border bg-muted/50 px-3 py-3">
                <span className="flex items-center justify-center gap-2 text-sm font-medium">
                  <Trophy
                    className="size-4 text-amber-600"
                    aria-hidden="true"
                  />
                  {m.selected}
                </span>
                <bdi className="text-2xl font-semibold [overflow-wrap:anywhere]">
                  {winner}
                </bdi>
                <div className="flex flex-wrap justify-center gap-2">
                  <ToolCopyButton
                    key={winner}
                    value={winner}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    size="icon-sm"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-auto min-h-7 max-w-full whitespace-normal"
                    onClick={() => {
                      setPrevious(text)
                      setText(
                        names.filter((_, i) => i !== draw.index).join("\n")
                      )
                      setDraw(null)
                    }}
                  >
                    <Minus data-icon="inline-start" />
                    {m.remove}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
