import { useId } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Scissors, Trash2 } from "@workspace/ui/icons"
import {
  insertAt,
  makeTier,
  type TextGrid,
  type Tier,
  type TierKind,
} from "./core/tiers"
import TierTable from "./tier-table"

import type english from "./messages/en.json"

export default function TierEditor({
  grid,
  active,
  cursor,
  onSelect,
  onEdit,
  formatTime,
  messages: m,
}: {
  grid: TextGrid
  active: number
  cursor: number
  onSelect: (index: number) => void
  onEdit: (tiers: Tier[], selected?: number) => void
  formatTime: (time: number) => string
  messages: typeof english
}) {
  const tierId = useId()
  const tierNameId = useId()
  const tier = grid.tiers[active]
  const inserted = tier && insertAt(tier, cursor)

  function editTier(next: Tier) {
    onEdit(
      grid.tiers.map((current, index) => (index === active ? next : current))
    )
  }

  function addTier(kind: TierKind) {
    const label = kind === "interval" ? m.intervalTier : m.pointTier
    const name = grid.tiers.some((current) => current.name === label)
      ? `${label} ${grid.tiers.length + 1}`
      : label
    onEdit([...grid.tiers, makeTier(grid, kind, name)], grid.tiers.length)
  }

  function removeTier() {
    onEdit(
      grid.tiers.filter((_, index) => index !== active),
      Math.max(0, Math.min(active, grid.tiers.length - 2))
    )
  }

  return (
    <div className="grid min-w-0 gap-3 border-t pt-4 sm:grid-cols-2">
      {tier && (
        <>
          <div className="grid min-w-0 content-start gap-1.5">
            <label htmlFor={tierId} className="text-sm font-medium">
              {m.tier}
            </label>
            <select
              id={tierId}
              value={active}
              onChange={(event) => onSelect(Number(event.currentTarget.value))}
              className="h-10 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {grid.tiers.map((current, index) => (
                <option key={index} value={index}>
                  {current.name ||
                    (current.kind === "interval"
                      ? m.intervalTier
                      : m.pointTier)}
                </option>
              ))}
            </select>
          </div>
          <div className="grid min-w-0 content-start gap-1.5">
            <label htmlFor={tierNameId} className="text-sm font-medium">
              {m.tierName}
            </label>
            <div className="flex items-center gap-1.5">
              <Input
                id={tierNameId}
                dir="auto"
                className="h-10"
                value={tier.name}
                onChange={(event) =>
                  editTier({ ...tier, name: event.currentTarget.value })
                }
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-10 text-muted-foreground"
                title={m.removeTier}
                aria-label={m.removeTier}
                onClick={removeTier}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          </div>
        </>
      )}
      <div className="flex flex-wrap gap-2 sm:col-span-2">
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => addTier("interval")}
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          {m.addIntervalTier}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => addTier("point")}
        >
          <Plus aria-hidden="true" data-icon="inline-start" />
          {m.addPointTier}
        </Button>
        {tier && (
          <Button
            type="button"
            variant="secondary"
            className="h-auto min-h-10 whitespace-normal sm:ms-auto"
            disabled={inserted === tier}
            onClick={() => inserted && editTier(inserted)}
          >
            {tier.kind === "interval" ? (
              <Scissors aria-hidden="true" data-icon="inline-start" />
            ) : (
              <Plus aria-hidden="true" data-icon="inline-start" />
            )}
            {tier.kind === "interval" ? m.split : m.addPoint}
          </Button>
        )}
      </div>
      <div className="min-w-0 sm:col-span-2">
        {tier ? (
          <TierTable
            tier={tier}
            onEdit={editTier}
            formatTime={formatTime}
            messages={m}
          />
        ) : (
          <p className="text-sm text-muted-foreground">{m.noTier}</p>
        )}
      </div>
    </div>
  )
}
