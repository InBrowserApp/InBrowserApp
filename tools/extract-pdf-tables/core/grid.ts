import type { Area, Grid } from "../types"

function rules(image: ImageData, area: Area, vertical: boolean) {
  const { data, width, height } = image
  const extent = vertical ? width : height
  const length = vertical ? height : width
  const from = ((vertical ? area.x : area.y) * extent) / 100
  const to = from + ((vertical ? area.width : area.height) * extent) / 100
  const alongStart = ((vertical ? area.y : area.x) * length) / 100
  const alongEnd =
    alongStart + ((vertical ? area.height : area.width) * length) / 100
  const first = Math.floor(from)
  const last = Math.min(extent, Math.ceil(to))
  const start = Math.floor(alongStart)
  const end = Math.min(length, Math.ceil(alongEnd))
  const step = Math.max(1, Math.floor((end - start) / 160))
  const positions: number[] = []
  let run = first
  for (let axis = first; axis <= last; axis++) {
    let dark = 0
    let scanned = 0
    if (axis < last) {
      for (let point = start; point < end; point += step) {
        const index =
          (vertical ? point * width + axis : axis * width + point) * 4
        if (
          data[index + 3]! > 200 &&
          data[index]! + data[index + 1]! + data[index + 2]! < 650
        )
          dark++
        scanned++
      }
    }
    if (scanned > 0 && dark / scanned >= 0.86) continue
    if (axis > run && axis - run <= Math.max(3, (last - first) * 0.018)) {
      positions.push(((run + axis - 1) / 2 / extent) * 100)
    }
    run = axis + 1
  }
  return positions
}

export function readGrid(image: ImageData, area: Area): Grid {
  return { columns: rules(image, area, true), rows: rules(image, area, false) }
}
