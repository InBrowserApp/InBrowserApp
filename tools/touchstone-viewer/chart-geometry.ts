import { decibels, magnitudeScale } from "./core/scale"
import type { Network } from "./core/touchstone"

type XY = readonly [x: number, y: number]
type Plot = { paths: string[]; point: (index: number, trace: number) => XY }
const xMargin = 62

function plotPaths(network: Network, indices: number[], point: Plot["point"]) {
  return indices.map((trace) => {
    let path = ""
    let segmentLength = 0
    for (const index of network.points.keys()) {
      const [x, y] = point(index, trace)
      if (!Number.isFinite(y)) {
        if (segmentLength === 1) path += "h0.01"
        segmentLength = 0
        continue
      }
      path += `${segmentLength ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`
      segmentLength++
    }
    return segmentLength === 1 ? path + "h0.01" : path
  })
}

export function magnitudePlot(
  network: Network,
  indices: number[],
  width: number,
  height: number
) {
  const left = xMargin
  const right = width - 20
  const top = 42
  const bottom = height - 104
  const start = network.points[0]!.hz
  const end = network.points.at(-1)!.hz
  const ticks = magnitudeScale(network.points, indices)
  const min = ticks[0]!
  const max = ticks.at(-1)!
  const x = (hz: number) =>
    start === end
      ? (left + right) / 2
      : left + (right - left) * ((hz - start) / (end - start))
  const y = (db: number) => bottom - ((bottom - top) * (db - min)) / (max - min)
  const point: Plot["point"] = (index, trace) => {
    const sample = network.points[index]!
    return [x(sample.hz), y(decibels(sample.values[trace]!))]
  }
  return {
    left,
    right,
    top,
    bottom,
    x,
    y,
    start,
    end,
    ticks,
    point,
    paths: plotPaths(network, indices, point),
  }
}

export function smithPlot(
  network: Network,
  indices: number[],
  width: number,
  height: number
) {
  let extent = 1.06
  for (const { values } of network.points) {
    for (const trace of indices)
      extent = Math.max(extent, Math.hypot(...values[trace]!) * 1.03)
  }
  const radius = Math.min(width - 32, height - 112) / (2 * extent)
  const cx = width / 2
  const cy = (height - 22) / 2
  const point: Plot["point"] = (index, trace) => {
    const [real, imaginary] = network.points[index]!.values[trace]!
    return [cx + real * radius, cy - imaginary * radius]
  }
  return { radius, cx, cy, point, paths: plotPaths(network, indices, point) }
}
