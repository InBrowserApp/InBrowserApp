import { createPortal } from "react-dom"

import type English from "./messages/en.json"
import type { Storyboard } from "./storyboard"

type Messages = Omit<typeof English, "article">
type Panel = Storyboard["panels"][number]

export function PrintBoard({
  title,
  panels,
  numbers,
  messages: m,
  dir,
}: {
  title: string
  panels: Panel[]
  numbers: Intl.NumberFormat
  messages: Messages
  dir: "ltr" | "rtl"
}) {
  return createPortal(
    <div className="storyboard-print" dir={dir}>
      <h1 dir="auto">{title.trim() || m.untitled}</h1>
      <ol>
        {panels.map((panel, index) => {
          const number = numbers.format(index + 1)
          return (
            <li key={panel.id}>
              <strong>{m.panel.replace("{number}", number)}</strong>
              <div className="storyboard-frame">
                {panel.image && (
                  <img
                    src={panel.image}
                    alt={m.imageAlt.replace("{number}", number)}
                  />
                )}
              </div>
              {panel.notes && <p dir="auto">{panel.notes}</p>}
            </li>
          )
        })}
      </ol>
    </div>,
    document.body
  )
}
