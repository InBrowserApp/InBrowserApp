import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import {
  ChevronDown,
  Circle,
  Download,
  LoaderCircle,
  Square,
  Text,
} from "@workspace/ui/icons"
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
    <Card className="min-w-0 gap-3 py-4 max-sm:gap-2 max-sm:py-3">
      <CardHeader className="max-sm:px-3">
        <CardTitle>{m.addField}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 max-sm:px-3">
        <div className="grid min-w-0 grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2 lg:grid-cols-2">
          {fieldTools.map(([kind, Icon]) => (
            <Button
              key={kind}
              type="button"
              variant={active === kind ? "secondary" : "outline"}
              aria-pressed={active === kind}
              disabled={disabled}
              className="h-auto min-h-11 min-w-0 touch-manipulation whitespace-normal max-sm:flex-col max-sm:gap-0.5 max-sm:px-1.5 max-sm:text-xs max-sm:leading-tight"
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

export type SaveState = "saving" | "saved" | "error"

export function FormDownload({
  hasFields,
  problem,
  save,
  download,
  messages: m,
}: {
  hasFields: boolean
  problem: "invalidName" | "invalidChoices" | undefined
  save: SaveState | undefined
  download: () => void
  messages: Messages
}) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          disabled={!hasFields || Boolean(problem) || save === "saving"}
          onClick={download}
          className="min-h-11 whitespace-normal"
        >
          {save === "saving" ? (
            <LoaderCircle className="animate-spin" aria-hidden="true" />
          ) : (
            <Download aria-hidden="true" />
          )}
          {m.download}
        </Button>
        {problem && (
          <p role="status" className="text-sm text-destructive">
            {m[problem]}
          </p>
        )}
        {(save === "saving" || save === "saved") && (
          <p role="status" className="text-sm text-muted-foreground">
            {save === "saving" ? m.saving : m.saved}
          </p>
        )}
      </div>
      {save === "error" && (
        <Alert variant="destructive">
          <AlertDescription>{m.saveError}</AlertDescription>
        </Alert>
      )}
    </>
  )
}
