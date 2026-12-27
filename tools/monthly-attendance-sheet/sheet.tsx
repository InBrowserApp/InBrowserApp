import { memo } from "react"
import { perPage, type sessions } from "./core/attendance"
import type { Messages } from "./client"

export function Sheet({
  heading,
  grid,
  rows,
  index,
  pages,
  m,
}: {
  heading: string
  grid: ReturnType<typeof sessions>
  rows: string[]
  index: number
  pages: number
  m: Messages
}) {
  const start = index * perPage
  return (
    <div className="attendance-page">
      <div className="attendance-title" dir="auto">
        {heading}
      </div>
      <div className="attendance-month">
        <span>{grid.title}</span>
        <bdi dir="ltr">
          {index + 1} / {pages}
        </bdi>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">{m.name}</th>
            {grid.dates.map(({ day, weekday }) => (
              <th key={day} scope="col">
                <span>{weekday}</span>
                {day}
              </th>
            ))}
            <th scope="col">{m.total}</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: perPage }, (_, i) => (
            <Row
              key={i}
              name={rows[start + i] ?? ""}
              number={start + i + 1}
              grid={grid}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Editing one name should not redraw every date cell across all print pages.
const Row = memo(function Row({
  name,
  number,
  grid,
}: {
  name: string
  number: number
  grid: ReturnType<typeof sessions>
}) {
  return (
    <tr>
      <td>{number}</td>
      <th dir="auto" scope="row" data-long={Array.from(name).length > 16}>
        {name}
      </th>
      {grid.dates.map(({ day }) => (
        <td key={day} />
      ))}
      <td />
    </tr>
  )
})
