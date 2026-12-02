import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { ChevronDown, Circle, Square, Text } from "@workspace/ui/icons"
import type { FieldKind, Messages } from "./types"

const fieldTools = [
  ["text", Text],
  ["checkbox", Square],
  ["dropdown", ChevronDown],
  ["radio", Circle],
] as const

export function FieldPalette({
  active,
  disabled,
  select,
  messages: m,
}: {
  active: FieldKind | undefined
  disabled: boolean
  select: (kind: FieldKind) => void
  messages: Messages
}) {
  return (
    <Card className="min-w-0 gap-3 py-4">
      <CardHeader>
        <CardTitle>{m.addField}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid min-w-0 grid-cols-2 gap-2">
          {fieldTools.map(([kind, Icon]) => (
            <Button
              key={kind}
              type="button"
              variant={active === kind ? "secondary" : "outline"}
              aria-pressed={active === kind}
              disabled={disabled}
              className="h-auto min-h-11 min-w-0 whitespace-normal"
              onClick={() => select(kind)}
            >
              <Icon aria-hidden="true" />
              <span className="min-w-0 wrap-anywhere">{m[kind]}</span>
            </Button>
          ))}
        </div>
        {active && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.placeHint}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
