import { Check, TriangleAlert } from "@workspace/ui/icons"
import type { Furniture, Issue } from "./model"
import type { Messages } from "./types"

function issueLabel(
  issue: Issue,
  messages: Messages,
  name: (item: Furniture) => string
) {
  if (issue.kind === "overlap") {
    const names = { first: name(issue.item), second: name(issue.other) }
    return messages.overlap.replace(
      /\{(first|second)\}/g,
      (_, key: keyof typeof names) => names[key]
    )
  }
  if (issue.kind === "walkwayOutside") {
    return messages.outside.replace("{name}", () => messages.walkway)
  }
  if (issue.kind === "doorHitsWall") {
    return messages.doorBlocked.replace("{name}", () => messages.wall)
  }
  if (issue.kind === "doorOverWalkway") {
    return messages.walkwayBlocked.replace("{name}", () => messages.door)
  }
  return messages[issue.kind].replace("{name}", () => name(issue.item))
}

export function LayoutChecks({
  issues,
  name,
  messages: m,
}: {
  issues: Issue[]
  name: (item: Furniture) => string
  messages: Messages
}) {
  return (
    <div className="min-w-0 p-4" role="status">
      <h3 className="mb-2 text-sm font-semibold">{m.checks}</h3>
      {issues.length ? (
        <ul className="grid gap-1.5 text-sm">
          {issues.map((issue) => {
            const key =
              "item" in issue ? `${issue.kind}-${issue.item.id}` : issue.kind
            return (
              <li
                key={
                  issue.kind === "overlap" ? `${key}-${issue.other.id}` : key
                }
                className="flex items-start gap-2 wrap-anywhere"
              >
                <TriangleAlert
                  className="mt-0.5 size-4 shrink-0 text-destructive"
                  aria-hidden="true"
                />
                {issueLabel(issue, m, name)}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="flex items-start gap-2 text-sm text-muted-foreground">
          <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {m.clear}
        </p>
      )}
    </div>
  )
}
