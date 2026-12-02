import { useId, useMemo, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Slider } from "@workspace/ui/components/ui/slider"
import {
  Box,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  Waypoints,
} from "@workspace/ui/icons"

import {
  buildLattice,
  structures,
  type Extent,
  type Structure,
} from "./core/lattice"
import { initialView, maxZoom, minZoom, turn } from "./core/scene"
import type English from "./messages/en.json"
import { siteColors, Viewport } from "./viewport"

type Messages = Omit<typeof English, "article">
const turnStep = Math.PI / 12

export default function Client({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [structure, setStructure] = useState<Structure>("face")
  const [extent, setExtent] = useState<Extent>(1)
  const [showEdges, setShowEdges] = useState(true)
  const [showNeighbors, setShowNeighbors] = useState(false)
  const [view, setView] = useState(initialView)
  const id = useId()
  const lattice = useMemo(
    () => buildLattice(structure, extent),
    [structure, extent]
  )
  const number = new Intl.NumberFormat(lang)
  const zoomLabel = new Intl.NumberFormat(lang, { style: "percent" }).format(
    view.zoom / 100
  )
  const count = [...lattice.counts.values()].reduce(
    (total, value) => total + value,
    0
  )
  const turnButtons = [
    { label: m.rotateLeft, Icon: ChevronLeft, yaw: turnStep, pitch: 0 },
    { label: m.rotateRight, Icon: ChevronRight, yaw: -turnStep, pitch: 0 },
    { label: m.rotateUp, Icon: ChevronUp, yaw: 0, pitch: -turnStep },
    { label: m.rotateDown, Icon: ChevronDown, yaw: 0, pitch: turnStep },
  ]

  function rotate(yaw: number, pitch: number) {
    setView((current) => turn(current, yaw, pitch))
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex flex-wrap items-end gap-3 border-b p-3 sm:px-5">
        <div className="min-w-0 flex-1 basis-60 sm:max-w-md">
          <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
            {m.structure}
          </label>
          <div className="relative">
            <select
              id={id}
              value={structure}
              onChange={(event) =>
                setStructure(event.currentTarget.value as Structure)
              }
              className="h-10 w-full appearance-none rounded-md border border-input bg-background ps-3 pe-8 text-sm overflow-ellipsis shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {structures.map((item) => (
                <option key={item} value={item}>
                  {m.structures[item]}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute inset-e-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Button
            type="button"
            variant={extent === 1 ? "secondary" : "outline"}
            aria-pressed={extent === 1}
            onClick={() => setExtent(1)}
          >
            {m.singleCell}
          </Button>
          <Button
            type="button"
            variant={extent === 2 ? "secondary" : "outline"}
            aria-pressed={extent === 2}
            onClick={() => setExtent(2)}
          >
            {m.repeatCells}
          </Button>
        </div>
      </div>

      <div className="grid min-w-0 gap-3 p-3 sm:gap-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0 overflow-hidden rounded-lg border">
          <div className="bg-muted/25">
            <Viewport
              lattice={lattice}
              view={view}
              showEdges={showEdges}
              showNeighbors={showNeighbors}
              label={m.viewport}
              onTurn={rotate}
            />
            <p className="px-3 pb-2.5 text-center text-xs text-muted-foreground">
              {m.hint}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t p-2.5 sm:p-3">
            <div dir="ltr" className="flex gap-1.5">
              {turnButtons.map(({ label, Icon, yaw, pitch }) => (
                <Button
                  key={label}
                  type="button"
                  size="icon"
                  variant="outline"
                  aria-label={label}
                  title={label}
                  onClick={() => rotate(yaw, pitch)}
                >
                  <Icon aria-hidden="true" />
                </Button>
              ))}
              <Button
                type="button"
                size="icon"
                variant="ghost"
                aria-label={m.reset}
                title={m.reset}
                onClick={() => setView(initialView)}
              >
                <RotateCcw aria-hidden="true" />
              </Button>
            </div>
            <div className="flex min-w-0 flex-1 basis-36 items-center gap-2 text-xs">
              <span className="shrink-0 whitespace-nowrap">{m.zoom}</span>
              <Slider
                dir="ltr"
                value={[view.zoom]}
                min={minZoom}
                max={maxZoom}
                step={5}
                aria-label={m.zoom}
                aria-valuetext={zoomLabel}
                onValueChange={([zoom]) =>
                  setView((current) => ({ ...current, zoom: zoom! }))
                }
                className="py-2.5"
              />
              <bdi className="min-w-8 text-end tabular-nums">{zoomLabel}</bdi>
            </div>
          </div>
        </div>

        <div className="grid min-w-0 gap-3 self-start">
          <div className="grid grid-cols-2 gap-2 text-sm lg:grid-cols-1">
            <dl className="rounded-md bg-muted/40 px-3 py-2">
              <dt className="text-xs text-muted-foreground">{m.count}</dt>
              <dd className="font-semibold tabular-nums">
                {number.format(count)}
              </dd>
            </dl>
            <dl className="rounded-md bg-muted/40 px-3 py-2">
              <dt className="text-xs text-muted-foreground">
                {m.coordination}
              </dt>
              <dd className="font-semibold tabular-nums">
                {number.format(lattice.coordination)}
              </dd>
            </dl>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm lg:flex-col">
            {[...lattice.counts].map(([site, amount]) => (
              <li key={site} className="flex items-center gap-2">
                <span
                  className="size-3 shrink-0 rounded-full"
                  style={{ backgroundColor: siteColors[site].color }}
                  aria-hidden="true"
                />
                <span>{m.sites[site]}</span>
                {(site === "sodium" || site === "chloride") && (
                  <bdi
                    dir="ltr"
                    className="font-mono text-xs text-muted-foreground"
                  >
                    {number.format(amount)} {site === "sodium" ? "Na⁺" : "Cl⁻"}
                  </bdi>
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={showEdges ? "secondary" : "outline"}
              aria-pressed={showEdges}
              onClick={() => setShowEdges((visible) => !visible)}
            >
              <Box aria-hidden="true" />
              {m.cellEdges}
            </Button>
            <Button
              type="button"
              size="sm"
              variant={showNeighbors ? "secondary" : "outline"}
              aria-pressed={showNeighbors}
              onClick={() => setShowNeighbors((visible) => !visible)}
            >
              <Waypoints aria-hidden="true" />
              {m.neighbors}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
