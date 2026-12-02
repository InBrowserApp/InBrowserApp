import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer } from "@workspace/ui/icons"
import { planLayout } from "./layout"
import { CutList, LayoutPreview, useLayoutFormat } from "./results"
import { LayoutSettings } from "./settings"
import { EXAMPLE, loadDraft, saveDraft } from "./measurements"
import { printLayout } from "./print"
import type { Messages } from "./messages"

export default function TileLayoutPlanner({
  messages: m,
  lang,
  title,
}: {
  messages: Messages
  lang: string
  title: string
}) {
  const [draft, setDraft] = useState(EXAMPLE)
  const [ready, setReady] = useState(false)
  const [popupBlocked, setPopupBlocked] = useState(false)
  const preview = useRef<HTMLElement>(null)
  const cutList = useRef<HTMLElement>(null)
  const format = useLayoutFormat(lang, draft.unit, m)
  const layout = useMemo(() => planLayout(draft), [draft])

  useEffect(() => {
    setDraft(loadDraft())
    setReady(true)
  }, [])
  useEffect(() => {
    if (ready && typeof layout !== "string") saveDraft(draft)
  }, [ready, layout, draft])

  function onPrint() {
    if (typeof layout === "string" || !preview.current || !cutList.current)
      return
    setPopupBlocked(
      !printLayout({
        title,
        language: lang,
        details: [
          `${m.tile} ${format.size(layout.tileWidth, layout.tileHeight)}`,
          `${m.grout} ${format.distance(layout.grout)}`,
          m[draft.pattern],
          m[draft.alignment],
        ],
        preview: preview.current,
        cutList: cutList.current,
      })
    )
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          disabled={typeof layout === "string"}
          onClick={onPrint}
        >
          <Printer aria-hidden="true" /> {m.print}
        </Button>
        {popupBlocked && (
          <p role="alert" className="text-sm text-destructive">
            {m.printUnavailable}
          </p>
        )}
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,19rem)] lg:items-start">
        <LayoutPreview
          layout={layout}
          messages={m}
          format={format}
          elementRef={preview}
        />
        <LayoutSettings draft={draft} onChange={setDraft} messages={m} />
        {typeof layout !== "string" && (
          <CutList
            layout={layout}
            messages={m}
            format={format}
            elementRef={cutList}
          />
        )}
      </div>
    </div>
  )
}
