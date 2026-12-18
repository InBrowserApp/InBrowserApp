import { createPortal } from "react-dom"
import type { CSSProperties } from "react"
type Props = {
  front: string
  error: string | null
  paper: string
  grid: CSSProperties
  fontSize: string
  seats: string[]
  number: (n: number) => string
}
// Keep the print container mounted on errors so browser printing never includes the roster.
export function PrintChart({
  error,
  paper,
  front,
  grid,
  fontSize,
  seats,
  number,
}: Props) {
  return createPortal(
    <div className="desks-print" data-size={paper}>
      {error || (
        <>
          <h2>{front}</h2>
          <div dir="ltr" style={{ ...grid, fontSize }}>
            {seats.map((name, i) => (
              <div key={i}>
                <small>{number(i + 1)}</small>
                <bdi>{name}</bdi>
              </div>
            ))}
          </div>
        </>
      )}
    </div>,
    document.body
  )
}
