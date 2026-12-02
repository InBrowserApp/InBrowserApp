import { Button } from "@workspace/ui/components/ui/button"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { Merge, Trash2 } from "@workspace/ui/icons"
import { removeAt, type Tier } from "./core/tiers"

import type english from "./messages/en.json"

export default function TierTable({
  tier,
  onEdit,
  formatTime,
  messages: m,
}: {
  tier: Tier
  onEdit: (tier: Tier) => void
  formatTime: (time: number) => string
  messages: typeof english
}) {
  const interval = tier.kind === "interval"
  if (!tier.entries.length) {
    return interval ? null : (
      <p className="text-sm text-muted-foreground">{m.noPoints}</p>
    )
  }

  return (
    <div className="max-w-full overflow-x-auto rounded-lg border">
      <table className="w-full text-start text-sm">
        <thead className="bg-muted/50 text-xs text-muted-foreground sm:text-sm">
          <tr>
            <th
              scope="col"
              className="w-px px-2 py-2 text-start font-medium whitespace-nowrap sm:px-3"
            >
              {interval ? m.start : m.time}
            </th>
            {interval && (
              <th
                scope="col"
                className="w-px px-2 py-2 text-start font-medium whitespace-nowrap sm:px-3"
              >
                {m.end}
              </th>
            )}
            <th
              scope="col"
              className="px-1 py-2 text-start font-medium sm:px-3"
            >
              {m.label}
            </th>
            <td />
          </tr>
        </thead>
        <tbody>
          {tier.entries.map((entry, index) => {
            const time = formatTime(entry.start)
            const actionLabel = interval
              ? m.mergeAt.replace("{time}", formatTime(entry.end))
              : m.removeAt.replace("{time}", time)
            return (
              <tr key={entry.start} className="border-t">
                <td className="px-2 text-xs whitespace-nowrap text-muted-foreground tabular-nums sm:px-3 sm:text-sm">
                  <bdi>{time}</bdi>
                </td>
                {interval && (
                  <td className="px-2 text-xs whitespace-nowrap text-muted-foreground tabular-nums sm:px-3 sm:text-sm">
                    <bdi>{formatTime(entry.end)}</bdi>
                  </td>
                )}
                <td className="px-1 py-1 sm:px-3">
                  <Textarea
                    aria-label={m.labelAt.replace("{time}", time)}
                    dir="auto"
                    rows={1}
                    className="max-h-40 min-h-10 min-w-20 resize-y"
                    value={entry.label}
                    onChange={(event) => {
                      const entries = [...tier.entries]
                      entries[index] = {
                        ...entry,
                        label: event.currentTarget.value,
                      }
                      onEdit({ ...tier, entries })
                    }}
                  />
                </td>
                <td className="w-px pe-1 sm:pe-2">
                  {(!interval || index < tier.entries.length - 1) && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-10 text-muted-foreground"
                      aria-label={actionLabel}
                      title={actionLabel}
                      onClick={() => onEdit(removeAt(tier, index))}
                    >
                      {interval ? (
                        <Merge aria-hidden="true" />
                      ) : (
                        <Trash2 aria-hidden="true" />
                      )}
                    </Button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
